const Product = require('../../models/product.model');
const Category = require('../../models/category.model');
const Brand = require('../../models/brand.model');
const Review = require('../../models/Review');
const User = require('../../models/user.model'); // if you want user info for review
const VendorApplication = require("../../models/vendorApplication");
const BASE_URL = process.env.BASE_URL;
const striptags = require('striptags');
const ApiResponse = require("../../utils/response");

exports.productListWithFilter = async (req, res) => {
    try {
        const {
            category,
            brand,
            vehicle,
            minPrice,
            maxPrice,
            name,
            page = 1,
            limit = 8,
            search,
        } = req.query;

        const filter = {};
        
        
        if (search) {
            filter.name = search;
        }
        

        if (category) {
            filter.category = category;
        }

        if (brand) {
                const brandArray = brand.split(',');
                filter.brand = { $in: brandArray };
            }

        if (vehicle) {
            filter.vehicle = vehicle;
        }

        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        if (name) {
            filter.name = { $regex: name, $options: 'i' }; // Case-insensitive partial match
        }

        const skip = (Number(page) - 1) * Number(limit);

        const products = await Product.find(filter)
            .populate('category')
            .populate('brand')
            .skip(skip)
            .limit(Number(limit))
            .lean();

        const total = await Product.countDocuments(filter);


          // Add full image URL to each product
          const updatedProducts = products.map(product => {
            product.product_image = product.product_image?.map(img => `${BASE_URL}/uploads/productImg/${img}`);
            return product;
        });

        res.status(200).json({
            success: true,
            data: updatedProducts,
            total,
            page: Number(page),
            totalPages: Math.ceil(total / limit),
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Server Error',
        });
    }
};


exports.productDetailWithRelatedProduct = async (req, res) => {
    try {
        const { productId } = req.params;

        if (!productId) {
            return res.status(400).json({ success: false, message: 'Product ID is required' });
        }

        // Get the product
        const product = await Product.findById(productId).lean();

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // Add full image URLs
        product.product_image = product.product_image?.map(img => `${BASE_URL}/uploads/productImg/${img}`);
        product.description = striptags(product.description);
        product.short_description = striptags(product.short_description);
        product.features = striptags(product.features);
        product.additional_details = striptags(product.additional_details);
        if(product.brand){
           product.brand_detail = await Brand.findById(product.brand);
        }

        // ----------------------------
        // Compatibility List
        // ----------------------------
        const compatibilityList = product.compatibility.map(item => ({
            make: item.make,
            model: item.model,
            year: item.year,
            chassis_number: item.chassis_number,
        }));

        // ----------------------------
        // Reviews
        // ----------------------------
        const reviews = await Review.find({ product_id: productId })
            .populate('user_id', 'name') // optional: get user name
            .sort({ createdAt: -1 })
            .lean();

        const totalReviews = reviews.length;
        const averageRating = totalReviews > 0
            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
            : 0;

        const formattedReviews = reviews.map(r => ({
            user: r.user_id?.name || r.name || 'Anonymous',
            profile_img: r.user_id?.profile_img || r.profile_img || '',
            rating: r.rating,
            comment: r.comment,
            date: r.createdAt.toISOString().split('T')[0],
            avatar: r.avatar || null,
        }));

        // ----------------------------
        // Related Products
        // ----------------------------
        const relatedProducts = await Product.find({
            category: product.category,
            _id: { $ne: product._id },
        })
            .limit(8)
            .lean();

        const formattedRelated = relatedProducts.map(p => ({
            _id: p._id,
            name: p.name,
            price: p.price,
            discount_price: p.discount_price,
            product_image: p.product_image?.length
                ? `${BASE_URL}/uploads/productImg/${p.product_image[0]}`
                : null,
        }));

        // ----------------------------
        // Final Response
        // ----------------------------
        res.status(200).json({
            success: true,
            data: {
                product,
                compatibility: compatibilityList,
                reviews: {
                    average: Number(averageRating),
                    count: totalReviews,
                    list: formattedReviews,
                },
                relatedProducts: formattedRelated,
            },
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: 'Server Error',
        });
    }
};

exports.submitVendorApplication = async (req, res) => {
  try {
        

    const {
      first_name,
      last_name,
      business_email_address,
      mobile_number,
      business_name,
      address,
      gst_number,
      brand_name,
      dealer_code,
      country,
      state,
      city,
      pinCode,
      gender,
    //   personal_details,
      business_address,
    } = req.body;

    // ✅ Basic validation
    // if (!business_email)
    //   return res.status(400).json(new ApiResponse(false, "business_email is required"));
    // if (!business_mobile_number)
    //   return res.status(400).json(new ApiResponse(false, "business_mobile_number is required"));
    if (!business_name)
      return res.status(400).json(new ApiResponse(false, "business_name is required"));
    // if (!address)
    //   return res.status(400).json(new ApiResponse(false, "address is required"));
    if (!gst_number)
      return res.status(400).json(new ApiResponse(false, "GST_number is required"));
    // if (!brand)
    //   return res.status(400).json(new ApiResponse(false, "brand is required"));
    if (!dealer_code)
      return res.status(400).json(new ApiResponse(false, "dealer_code is required"));
    if (!country)
      return res.status(400).json(new ApiResponse(false, "country is required"));
    if (!state)
      return res.status(400).json(new ApiResponse(false, "state is required"));
    if (!city)
      return res.status(400).json(new ApiResponse(false, "city is required"));
    // if (!personal_details)
    //   return res.status(400).json(new ApiResponse(false, "personal_details is required"));
    // if (!personal_details.first_name || !personal_details.last_name || !personal_details.email || !personal_details.gender) {
    //   return res.status(400).json(new ApiResponse(false, "All fields in personal_details are required"));
    // }

    // ✅ Check if vendor already exists by mobile or email
    const existingUser = await User.findOne({
      $or: [
        { mobile_number: mobile_number },
        { email: business_email_address },
      ],
    });

    if (existingUser) {
      return res.status(200).json(new ApiResponse(false, "Vendor already exists with these details", {}));
    }

    // ✅ Save Vendor Application
    const application = await VendorApplication.create(req.body);

    // ✅ Auto-create Vendor User
    await User.create({
      vender_details: req.body,
      first_name: first_name,
      last_name: last_name,
      email: business_email_address,
      gender: gender,
      mobile_number: mobile_number,
      business_email:business_email_address,
      business_name,
      address:business_address,
      gst_number,
      brand:brand_name,
      dealer_code,
      country,
      state,
      city,
      pinCode,
      user_type: "vendor",
      role: "vendor",
      otp: 1234, // 🔹 Optional
    });

    return res.status(201).json(new ApiResponse(true, "Vendor application submitted & vendor created successfully", { application }));
  } catch (error) {
    console.error("Vendor Application Error:", error);
    res.status(500).json(new ApiResponse(false, "Server error while submitting vendor application", { error: error.message }));
  }
};





// exports.submitVendorApplication = async (req, res) => {
//   try {
//     const data = req.body;

//     // You can add custom validation logic here

//     const application = new VendorApplication(data);
//     await application.save();

//     res.status(201).json({
//       success: true,
//       message: "Vendor application submitted successfully.",
//       data: application,
//     });
//   } catch (error) {
//     console.error("Vendor Application Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while submitting vendor application.",
//     });
//   }
// };