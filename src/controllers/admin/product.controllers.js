let Product = require("../../models/product.model")
const path = require("path")
const fs = require("fs")


exports.productStore = async (req, res) => {

  let { name, category, brand, price, part_number, short_description, compatibility, topSelling, recommended } = req.body
  // return res.send(req.body)
  if (!name?.trim()) {
    return res.status(200).json({ status: false, message: "name is Require", "data": {} });
  }
  if (!category?.trim()) {
    return res.status(200).json({ status: false, message: "category is Require", "data": {} });
  }
  if (!brand?.trim()) {
    return res.status(200).json({ status: false, message: "brand is Require", "data": {} });
  }
  if (!price?.trim()) {
    return res.status(200).json({ status: false, message: "price is Require", "data": {} });
  }
  if (!part_number?.trim()) {
    return res.status(200).json({ status: false, message: "part_number is Require", "data": {} });
  }
  if (!short_description?.trim()) {
    return res.status(200).json({ status: false, message: "short_description is Require", "data": {} });
  }
  if (!compatibility?.trim()) {
    return res.status(200).json({ status: false, message: "compatibility is Require", "data": {} });
  }

  if (!req.files.length) {
    return res.status(200).json({ status: false, message: "Product Image is Require", "data": {} });
  }
  let imgName = req.files.map((arr) => (arr?.filename))


  //  const productExist = await Product.findOne({ name: name.trim()});
  //  if (productExist) {
  //   return res.status(200).json({ status: false, message: "product already exists", data: {} });
  // }
  compatibility = JSON.parse(compatibility)
  await Product.create({ ...req?.body, image: req?.file?.filename, compatibility: compatibility, product_image: imgName });
  return res.status(200).json({ status: true, message: "product store Successfully", "data": {} });
}

exports.productView = async (req, res) => {
  let { id } = req.params
  let productData = await Product.findById(id)//.populate("product_id")
  return res.status(200).json({ status: true, message: "product data Get Successfully", "data": productData });
}

// exports.productUpdate=async (req,res)=>{
//   let {id}=req.params
//   let {compatibility}=req.body
//   if(!req?.files.length){
//     await Product.findByIdAndUpdate(id,{...req.body})
//     return res.status(200).json({status:true,message:"product data Update SuccessFully","data":{}});
//   }
//   let imgName= req.files.map((arr)=>(arr?.filename))
//   let data =await Product.findById(id)
//   let imgArr = imgName;
//   imgArr =[...imgArr,...data.product_image ]

//   compatibility=JSON.parse(compatibility)
//   let updateData=await Product.findByIdAndUpdate(id,{...req.body,compatibility: compatibility,product_image:imgArr   })
//   return res.status(200).json({status:true,message:"product data Update SuccessFully","data":{}});
// }
exports.productUpdate = async (req, res) => {
  try {
    let { id } = req.params;
    let { compatibility } = req.body;
    let data = await Product.findById(id);
    if (!data) {
      return res.status(404).json({ status: false, message: "Product not found" });
    }
    let imgArr = data.product_image || [];

    if (req?.files?.length) {
      let imgName = req.files.map((file) => file.filename);
      imgArr = [...imgArr, ...imgName];
    }
    let parsedCompatibility;
    try {
      parsedCompatibility = compatibility ? JSON.parse(compatibility) : data.compatibility;
    } catch (error) {
      return res.status(400).json({ status: false, message: "Invalid JSON format in compatibility field" });
    }

    await Product.findByIdAndUpdate(id, {
      ...req.body,
      compatibility: parsedCompatibility,
      product_image: imgArr,
    });

    return res.status(200).json({ status: true, message: "Product data updated successfully", data: {} });

  } catch (error) {
    return res.status(500).json({ status: false, message: "Internal Server Error", error: error.message });
  }
};


exports.deleteproductImg = async (req, res) => {
  let { id } = req.params
  let { imgName } = req.body
  console.log(imgName);

  const data = await Product.findById(id);
  if (!data) {
    return res.status(200).json({ status: false, message: "Product not found", data: {} });
  }
  let imgArr = data.product_image.filter((imgObj) => (imgObj != imgName))
  // let delimgArr=data.product_image.filter((imgObj)=>(imgObj == imgName))/
  await Product.findByIdAndUpdate(id, { ...req.body, product_image: imgArr })
  fs.unlink(`src/uploads/productImg/${imgName}`, (err) => {
    if (err) {
      console.error("Error deleting image:", err);
      return;
    }
  })
  return res.status(200).json({ status: true, message: "product Image delete SuccessFully", "data": {} });
}


exports.productList = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let productListData = await Product.find({}).skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalproduct = await Product.countDocuments();
  return res.status(200).json({
    status: true, message: "product list", data: {
      productListData,
      currentPage: page,
      totalPages: Math.ceil(totalproduct / limit),
      totalproduct,
    }
  });
}

exports.productStatusChange = async (req, res) => {
  let { id } = req.params
  let productDetails = await Product.findById(id)
  let data = await Product.findByIdAndUpdate(id, { status: !productDetails?.status }, { new: true })
  return res.status(200).json({ status: true, message: "product status change Successfully", data: [] });
}

exports.productDelete = async (req, res) => {
  let { id } = req.params
  let productDelete = await Product.findByIdAndDelete(id)
  if (!productDelete) {
    return res.status(200).json({ status: false, message: "product Not found in database", data: [] });
  }
  return res.status(200).json({ status: true, message: "product details delete Successfully", data: [] });
}

