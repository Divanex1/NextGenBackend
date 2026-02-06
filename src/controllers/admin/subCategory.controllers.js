let Sub_category = require("../../models/subCategory.model")
const path=require("path")


exports.subCategoryStore=async (req,res)=>{
   let {category_id,name} = req.body
 
   if(!name?.trim()){
    return res.status(200).json({status: false,message:"sab category name is Require","data":{}});
   }
   if(!category_id?.trim()){
    return res.status(200).json({status: false,message:"category is Require","data":{}});
   }
   
  //  const subCategoryExist = await subCategory.findOne({ subCategory_name: subCategory_name.trim()});
  //  if (subCategoryExist) {
  //   return res.status(409).json({ status: false, message: "subCategory name already exists", data: {} });
  // }
  if ((req.file == undefined)) {
    return res.status(200).json({status: false, message: "image is Require", data:[] });
  };
  await Sub_category.create({ ...req.body,image:req?.file?.filename});

  return res.status(200).json({status:true,message:"sub category store Successfully","data":{}});
}

exports.subCategoryView=async (req,res)=>{
  let {id}=req.params
  let subCategoryData=await Sub_category.findById(id).populate("category_id")
  return res.status(200).json({status:true,message:"Sub_category data Get Successfully","data":subCategoryData});
}

exports.subCategoryUpdate=async (req,res)=>{
  let {id}=req.params
  if(!req?.file){
    await Sub_category.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status:true,message:"Sub_category data Update SuccessFully","data":{}});
  }
  let updaetData=await Sub_category.findByIdAndUpdate(id,{...req.body,image:req?.file?.filename})
  fs.unlink(`src/uploads/subCategoryImg/${updaetData.image}`, (err) => {
    if (err) {
      console.error("Error deleting image:", err);
      return;
    }
  });
  
  return res.status(200).json({status:true,message:"Sub_category data Update SuccessFully","data":{}});
}

exports.subCategoryList=async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let subCategoryListData = await Sub_category.find({}).populate("category_id").skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });
    const totalSubCategory = await Sub_category.countDocuments();
  return res.status(200).json({status: true, message: "Sub_category list", data:{ subCategoryListData,
    currentPage: page,
    totalPages: Math.ceil(totalSubCategory / limit),
    totalSubCategory}});
}

exports.subCategoryStatusChange=async (req,res)=>{
  let {id}=req.params
  let subCategoryDetails =  await Sub_category.findById(id)
  let data = await Sub_category.findByIdAndUpdate(id,{status:!subCategoryDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "Sub_category status change Successfully", data:[] });
} 

exports.subCategoryDelete=async (req,res)=>{
  let {id}=req.params 
  let subCategoryDelete=await Sub_category.findByIdAndDelete(id)
  if(!subCategoryDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
  return res.status(200).json({status: true, message: "Sub_category details delete Successfully", data:[] });
}
 
