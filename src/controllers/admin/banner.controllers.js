let Banner = require("../../models/banner.model")
const path=require("path")
const fs=require("fs")

exports.bannerStore=async (req,res)=>{
   let {title,link} = req.body
 
   if(!title?.trim()){
    return res.status(200).json({status: false,message:"title is Require","data":{}});
   }
   if(!link){
    return res.status(200).json({status: false,message:"Link is Require","data":{}});
   }
   if ((req.file == undefined)) {
    return res.status(200).json({ status: false, message: "Banner Images is required"})
  };
   const bannerExist = await Banner.findOne({ title: title.trim() });

   if (bannerExist) {
    return res.status(200).json({ status: false, message: "Banner tilte already exists", data: {} });
  }
   let banner = await Banner.create({ ...req.body,image:req?.file?.filename});
   return res.status(200).json({status:true,message:"Banner add SuccessFully","data":{}});
}

exports.bannerView=async (req,res)=>{
  let {id}=req.params
  let bannerData=await Banner.findById(id)
  return res.status(200).json({status:true,message:"banner data Get Successfully","data":bannerData});
}

exports.bannerUpdate=async (req,res)=>{
  let {id}=req.params
  if(!req?.file){
    await Banner.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status: true, message: "banner data Update Successfully", data:[] });
  }
  let bannerData=await Banner.findByIdAndUpdate(id,{...req.body,image:req?.file?.filename})
  if (bannerData?.image) {
    const oldImagePath = path.join("src/uploads/bannerImg", bannerData.image);
    fs.unlink(oldImagePath,(err)=> {
      if (err) {
        console.error("Failed to delete banner image:", err.message);
      }
    });  
  }
  return res.status(200).json({status:true,message:"banner data Update SuccessFully","data":{}});
}

exports.bannerList=async (req,res)=>{
  let bannerListData =  await Banner.find({}).sort({ position: -1 });
  return res.status(200).json({status: true, message: "banner list", data:bannerListData});
}

exports.bannerStatusChange=async (req,res)=>{
  let {id}=req.params
  let bannerDetails =  await Banner.findById(id)
  let data = await Banner.findByIdAndUpdate(id,{status:!bannerDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "banner status change Successfully", data:[] });
}

exports.bannerDelete=async (req,res)=>{
  let {id}=req.params 
  let bannerDelete=await Banner.findByIdAndDelete(id)
    if(!bannerDelete){
      return res.status(200).json({status: true, message: "data not found", data:[] });
    }
 return res.status(200).json({status: true, message: "banner details delete Successfully", data:[] });
}
 