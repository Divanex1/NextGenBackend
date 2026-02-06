let Product = require("../../models/product.model");
let Banner = require('../../models/banner.model');
let Category = require('../../models/category.model');
let Brand = require('../../models/brand.model');
let Blog = require('../../models/blog.model'); // Corrected the path for Blog model
const vision = require('@google-cloud/vision');



// Initialize Google Vision client
const client = new vision.ImageAnnotatorClient();

// Helper: Detect labels from image using Google Vision API
async function detectLabelsFromImage(imagePath) {
  const [result] = await client.labelDetection(imagePath);
  return result.labelAnnotations.map(label => label.description.toLowerCase());
}


exports.HomePage = async (req, res) => {
    try {
      const BASE_URL = process.env.BASE_URL;
  
      // Query Filters
      const {
        category,
        brand,
        min_price,
        max_price,
        keyword,
        page = 1,
        limit = 10
      } = req.query;
  
      const skip = (parseInt(page) - 1) * parseInt(limit);
      const productFilter = { status: true };
          // Image recognition filtering
    if (req.file) {
        const labels = await detectLabelsFromImage(req.file.path);
        productFilter.tags = { $in: labels }; // Ensure products have a 'tags' field
  
        // Optional: delete temp file
        fs.unlink(req.file.path, err => {
          if (err) console.error("Temp file deletion error:", err);
        });
      }

  
      if (category) productFilter.category = category;
      if (brand) productFilter.brand = brand;
      if (min_price || max_price) {
        productFilter.price = {};
        if (min_price) productFilter.price.$gte = Number(min_price);
        if (max_price) productFilter.price.$lte = Number(max_price);
      }
      if (keyword) {
        productFilter.$or = [
          { name: { $regex: keyword, $options: "i" } },
          { part_number: { $regex: keyword, $options: "i" } },
        ];
      }
  
      const commonPopulate = [
        { path: 'category', match: { status: true } },
        { path: 'brand', match: { status: true } }
      ];
  
      // Count for pagination meta
      const totalProducts = await Product.countDocuments(productFilter);
  
      const [filteredProducts, topSelling, recommended] = await Promise.all([
        Product.find(productFilter)
          .sort({ _id: -1 })
          .skip(skip)
          .limit(parseInt(limit))
          .populate(commonPopulate),
        Product.find({ status: true, topSelling: true }).sort({ _id: -1 }).populate(commonPopulate),
        Product.find({ status: true, recommended: true }).sort({ _id: -1 }).populate(commonPopulate)
      ]);
  
      const formatProducts = (products) => {
        return products.map(product => ({
          ...product._doc,
          product_image: product.product_image.map(img => `${BASE_URL}/uploads/productImg/${img}`),
          CategoryData: product.category,
          BrandData: product.brand
        }));
      };
  
      const formattedProducts = formatProducts(filteredProducts);
      const topSellingProducts = formatProducts(topSelling);
      const recommendedProducts = formatProducts(recommended);
  
      const [banners, categories, brands, blogs] = await Promise.all([
        Banner.find({ status: true }).sort({ _id: -1 }),
        Category.find({ status: true }).sort({ _id: -1 }),
        Brand.find({ status: true }).sort({ _id: -1 }),
        Blog.find({ status: true }).sort({ _id: -1 }),
      ]);
  
      const formattedBanner = banners.map(b => ({
        ...b._doc,
        image: b.image ? `${BASE_URL}/uploads/bannerImg/${b.image}` : null,
      }));
  
      const formattedCategory = categories.map(c => ({
        ...c._doc,
        image: c.image ? `${BASE_URL}/uploads/categoryImg/${c.image}` : null,
      }));
  
      const formattedBrand = brands.map(b => ({
        ...b._doc,
        logo: b.logo ? `${BASE_URL}/uploads/brandImg/${b.logo}` : null,
      }));
  
      const formattedBlog = blogs.map(b => ({
        ...b._doc,
        image: b.image ? `${BASE_URL}/uploads/blogImg/${b.image}` : null,
      }));
  
      res.status(200).json({
        status: true,
        data: {
          topsell: topSellingProducts,
          recom: recommendedProducts,
          product: formattedProducts,
          banner: formattedBanner,
          category: formattedCategory,
          brands: formattedBrand,
          blogs: formattedBlog,
          pagination: {
            total: totalProducts,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(totalProducts / limit)
          }
        }
      });
    } catch (err) {
      console.error("Error:", err);
      res.status(500).json({
        status: false,
        message: "Server Error",
        error: err.message
      });
    }
  };
  