let Category = require("../../models/category.model")
const path=require("path")
const fs = require("fs")


exports.categoryStore=async (req,res)=>{
   let {name,status,sequence,description} = req.body
   if(!name?.trim()){
    return res.status(200).json({status: false,message:"name is Require","data":{}});
   }
   if(!description?.trim()){
    return res.status(200).json({status: false,message:"description is Require","data":{}});
   }
   if ((req.file == undefined)) {
    return res.status(200).json({status: false, message: "image is Require", data:[] });
    };
   const categoryExist = await Category.findOne({ name: name.trim()});
   if (categoryExist) {
    return res.status(200).json({ status: false, message: "category already exists", data: {} });
  }
  await Category.create({ ...req?.body,image:req?.file?.filename});
  return res.status(200).json({status:true,message:"category store Successfully","data":{}});
}

exports.categoryView=async (req,res)=>{
  let {id}=req.params
  let categoryData=await Category.findById(id)//.populate("category_id")
  return res.status(200).json({status:true,message:"Category data Get Successfully","data":categoryData});
}

exports.categoryUpdate=async (req,res)=>{
  let {id}=req.params
  if(!req?.file){
    await Category.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status:true,message:"Category data Update SuccessFully","data":{}});
  }
  let updaetData=await Category.findByIdAndUpdate(id,{...req.body,image:req?.file?.filename})
  fs.unlink(`src/uploads/categoryImg/${updaetData.image}`, (err) => {
    if (err) {
      console.error("Error deleting image:", err);
      return;
    }
  });
  
  return res.status(200).json({status:true,message:"Category data Update SuccessFully","data":{}});
}

exports.categoryList= async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let categoryListData = await Category.find({}).skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });

  const totalCategory = await Category.countDocuments();
  return res.status(200).json({status: true, message: "Category list", data:{ categoryListData,
    currentPage: page,
    totalPages: Math.ceil(totalCategory / limit),
    totalCategory,}});
}

exports.categoryStatusChange=async (req,res)=>{
  let {id}=req.params
  let categoryDetails =  await Category.findById(id)
  let data = await Category.findByIdAndUpdate(id,{status:!categoryDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "Category status change Successfully", data:[] });
}

exports.categoryDelete=async (req,res)=>{
  let {id}=req.params 
  let categoryDelete=await Category.findByIdAndDelete(id)
  // console.log(categoryDelete);
  if(!categoryDelete){
      return res.status(200).json({status: false, message: "Category Not found in database", data:[] });

  }
  
 return res.status(200).json({status: true, message: "Category details delete Successfully", data:[] });
}

//  mongoose.Schema.Types.ObjectId
