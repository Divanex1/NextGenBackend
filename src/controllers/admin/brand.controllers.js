let Brand = require("../../models/brand.model")
const path=require("path")
const fs=require("fs")

exports.brandStore=async (req,res)=>{
   let {name} = req.body
 
   if(!name?.trim()){
    return res.status(200).json({status: false,message:"name is Require","data":{}});
   }
   if ((req.file == undefined)) {
    return res.status(200).json({ status: false, message: "brand Images is required"})
  };
   const brandExist = await Brand.findOne({ name: name.trim() });

   if (brandExist) {
    return res.status(200).json({ status: false, message: "brand name already exists", data: {} });
  }
   let brand = await Brand.create({ ...req.body,logo:req?.file?.filename});
   return res.status(200).json({status:true,message:"Brand add SuccessFully","data":{}});
}

exports.brandView=async (req,res)=>{
  let {id}=req.params
  let brandData=await Brand.findById(id)
  return res.status(200).json({status:true,message:"Brand data Get Successfully","data":brandData});
}

exports.brandUpdate=async (req,res)=>{
  let {id}=req.params
  if(!req?.file){
    await Brand.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status: true, message: "brand data Update Successfully", data:[] });
  }
  let brandData=await Brand.findByIdAndUpdate(id,{...req.body,logo:req?.file?.filename})
  if (brandData?.logo) {
    const oldImagePath = path.join("src/uploads/brandImg", brandData.logo);
    fs.unlink(oldImagePath,(err)=> {
      if (err) {
        console.error("Failed to delete old profile image:", err.message);
      }
    });  
  }
  return res.status(200).json({status:true,message:"Brand data Update SuccessFully","data":{}});
}

exports.brandList=async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let brandListData =  await Brand.find({}).skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });

    const totalbrand = await Brand.countDocuments();
  return res.status(200).json({status: true, message: "brand list", data:{ brandListData,
    currentPage: page,
    totalPages: Math.ceil(totalbrand / limit),
    totalbrand,}});
}

exports.brandStatusChange=async (req,res)=>{
  let {id}=req.params
  let brandDetails =  await Brand.findById(id)
  let data = await Brand.findByIdAndUpdate(id,{status:!brandDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "brand status change Successfully", data:[] });
}

exports.brandDelete=async (req,res)=>{
  let {id}=req.params 
  let brandDelete=await Brand.findByIdAndDelete(id)
  if(!brandDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
 return res.status(200).json({status: true, message: "brand details delete Successfully", data:[] });
}
 