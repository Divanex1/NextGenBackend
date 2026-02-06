let Product = require("../../models/product.model")
const path=require("path")
const fs = require("fs")

exports.productStore = async (req, res) => {
  try {
      console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
    let {
      name,
      category,
      brand,
      price,
      part_number,
      short_description,
      compatibility,
      vendor_id
    } = req.body;
    console.log('req',req.body)

    // 🔹 Validations
    if (!vendor_id) {
      return res.status(200).json({ status: false, message: "vendor_id is Require", data: {} });
    }

    if (!name?.trim()) {
      return res.status(200).json({ status: false, message: "name is Require", data: {} });
    }

    if (!category?.trim()) {
      return res.status(200).json({ status: false, message: "category is Require", data: {} });
    }

    if (!brand?.trim()) {
      return res.status(200).json({ status: false, message: "brand is Require", data: {} });
    }

    if (!price?.trim()) {
      return res.status(200).json({ status: false, message: "price is Require", data: {} });
    }

    if (!part_number?.trim()) {
      return res.status(200).json({ status: false, message: "part_number is Require", data: {} });
    }

    if (!short_description?.trim()) {
      return res.status(200).json({ status: false, message: "short_description is Require", data: {} });
    }

    if (!compatibility?.trim()) {
      return res.status(200).json({ status: false, message: "compatibility is Require", data: {} });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(200).json({ status: false, message: "Product Image is Require", data: {} });
    }

    // 🔹 Images
    const imgName = req.files.map(file => file.filename);

    // 🔹 Parse compatibility safely
    let parsedCompatibility;
    try {
      parsedCompatibility = JSON.parse(compatibility);
    } catch (err) {
      return res.status(200).json({
        status: false,
        message: "compatibility must be valid JSON",
        data: {}
      });
    }

    // 🔹 Save product
    await Product.create({
      name: name.trim(),
      category,
      brand,
      price,
      part_number,
      short_description,
      vendor_id,
      compatibility: parsedCompatibility,
      product_image: imgName
    });

    return res.status(200).json({
      status: true,
      message: "Product store successfully",
      data: {}
    });

  } catch (error) {
    console.error("Product Store Error:", error);

    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: error.message
    });
  }
};


exports.productView=async (req,res)=>{
  let {id}=req.params
  let productData=await Product.findById(id)//.populate("product_id")
  return res.status(200).json({status:true,message:"product data Get Successfully","data":productData});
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
//   imgName=[...imgArr,...data.product_image ]

//   compatibility=JSON.parse(compatibility)
//   let updateData=await Product.findByIdAndUpdate(id,{...req.body,compatibility: compatibility,product_image:imgName  })
//   return res.status(200).json({status:true,message:"product data Update SuccessFully","data":{}});
// }

exports.productUpdate = async (req, res) => {
  try {
    let { id } = req.params;
    let { compatibility } = req.body;

    // Retrieve existing product data
    let data = await Product.findById(id);
    if (!data) {
      return res.status(404).json({ status: false, message: "Product not found" });
    }

    // Initialize imgArr with existing images
    let imgArr = data.product_image || [];

    // If new images are uploaded, append them to the existing images
    if (req?.files?.length) {
      let imgName = req.files.map((file) => file.filename);
      imgArr = [...imgArr, ...imgName]; // Append new images to the old ones
    }

    // Parse compatibility if it's a valid JSON string
    let parsedCompatibility;
    try {
      parsedCompatibility = compatibility ? JSON.parse(compatibility) : data.compatibility;
    } catch (error) {
      return res.status(400).json({ status: false, message: "Invalid JSON format in compatibility field" });
    }

    // Update product data
    await Product.findByIdAndUpdate(id, {
      ...req.body,
      compatibility: parsedCompatibility,
      product_image: imgArr, // Keeps old images and adds new ones
    });

    return res.status(200).json({ status: true, message: "Product data updated successfully", data: {} });

  } catch (error) {
    return res.status(500).json({ status: false, message: "Internal Server Error", error: error.message });
  }
};


exports.deleteproductImg=async (req,res)=>{
  let {id}=req.params
 let {imgName}=req.body
 console.log(imgName);
 
  const data = await Product.findById(id);
  if (!data) {
    return res.status(200).json({ status: false, message: "Product not found", data: {} });
  }
  let imgArr=data.product_image.filter((imgObj)=>(imgObj != imgName))
  // let delimgArr=data.product_image.filter((imgObj)=>(imgObj == imgName))/
  await Product.findByIdAndUpdate(id,{...req.body,product_image:imgArr})    
  fs.unlink(`src/uploads/productImg/${imgName}`, (err) => {
          if (err) {
            console.error("Error deleting image:", err);
            return;
          }
        })
  return res.status(200).json({status:true,message:"product Image delete SuccessFully","data":{}});
} 
 

exports.productList= async (req,res)=>{
  let {vendor_id}=req.body
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  if(!vendor_id){
    return res.status(200).json({status: false, message: "vendor_id is require", data:{}});
  }

  let productListData = await Product.find({vendor_id}).skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });

  const totalproduct = await Product.countDocuments({vendor_id});
  return res.status(200).json({status: true, message: "product list", data:{ productListData,
    currentPage: page,
    totalPages: Math.ceil(totalproduct / limit),
    totalproduct,}});
}

exports.productStatusChange=async (req,res)=>{
  let {id}=req.params
  let productDetails =  await Product.findById(id)
  let data = await Product.findByIdAndUpdate(id,{status:!productDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "product status change Successfully", data:[] });
}

exports.productDelete=async (req,res)=>{
  let {id}=req.params 
  let productDelete=await Product.findByIdAndDelete(id)
  if(!productDelete){
      return res.status(200).json({status: false, message: "product Not found in database", data:[]});
  }
 return res.status(200).json({status: true, message: "product details delete Successfully", data:[] });
}
 
