let Address = require("../../models/address.model")
const path=require("path")
const fs=require("fs")

exports.addressStore=async (req,res)=>{
   let {first_name,last_name,mobile_number,email,full_address,state,city} = req.body
 
   if(!first_name){
    return res.status(200).json({status: false,message:"first_name is Require","data":{}});
   }
   if(!last_name){
    return res.status(200).json({status: false,message:"last_name is Require","data":{}});
   }
   if(!mobile_number){
    return res.status(200).json({status: false,message:"mobile_number is Require","data":{}});
   }
   if(!email){
    return res.status(200).json({status: false,message:"email is Require","data":{}});
   }
   if(!full_address){
    return res.status(200).json({status: false,message:"full_address is Require","data":{}});
   }
   if(!state){
    return res.status(200).json({status: false,message:"state is Require","data":{}});
   }
   if(!city){
    return res.status(200).json({status: false,message:"city is Require","data":{}});
   }
    
   const addressExist = await Address.findOne({ mobile_number: mobile_number });

   if (addressExist) {
    return res.status(200).json({ status: false, message: "address  already exists", data: {} });
  }
   let address = await Address.create({ ...req.body,user_id:req.user._id});
   return res.status(200).json({status:true,message:"address add SuccessFully","data":{}});
}

exports.addressView=async (req,res)=>{
  let {id}=req.params
  let addressData=await Address.findById(id)
  return res.status(200).json({status:true,message:"address data Get Successfully","data":addressData});
}
exports.userAddressView=async (req,res)=>{
  let id=req.user._id
  let useraddressData= await Address.find({user_id:id})
  return res.status(200).json({status:true,message:"user address list Get Successfully","data":useraddressData});
}
exports.addressView=async (req,res)=>{
  let {id}=req.params
  let addressData =await Address.findById(id)
  return res.status(200).json({status:true,message:"address data Get Successfully","data":addressData});
}

exports.addressUpdate=async (req,res)=>{
  let {id}=req.params
  await Address.findByIdAndUpdate(id,{...req.body})
  return res.status(200).json({status: true, message: "address data Update Successfully", data:[] });
}

exports.addressList=async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let addressListData =  await Address.find({})//.skip(skip).limit(limit).sort({ createdAt: -1 });

  const totaladdress = await Address.countDocuments();
  return res.status(200).json({status: true, message: "address list", data:{ addressListData,
    currentPage: page,
    totalPages: Math.ceil(totaladdress / limit),
    totaladdress,}});
}

 

exports.addressDelete=async (req,res)=>{
  let {id}=req.params 
  let addressDelete=await Address.findByIdAndDelete(id)
  if(!addressDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
 return res.status(200).json({status: true, message: "Address Details delete Successfully", data:[] });
}
 