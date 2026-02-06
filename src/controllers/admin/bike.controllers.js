let {Bike,Vehicle} = require("../../models/bike.model")
// let {Vehicle} = require("../../models/bike.model")

const path=require("path")
const fs=require("fs")

exports.bikeStore=async (req,res)=>{
   let {make,vehicaleType,model} = req.body
   if(!make?.trim()){
    return res.status(200).json({status: false,message:"name is Require","data":{}});
   }
   if(!vehicaleType){
    return res.status(200).json({status: false,message:"vehicale Type is Require","data":{}});
   }
   if(!model){
    return res.status(200).json({status: false,message:"model is Require","data":{}});
   }
   
   const bikeExist = await Bike.findOne({ make: make.trim() });

   if (bikeExist) {
    return res.status(200).json({ status: false, message: "bike name already exists", data: {} });
  }
   let bike = await Bike.create({ ...req.body   });
   return res.status(200).json({status:true,message:"bike add SuccessFully","data":{}});
}

exports.bikeView=async (req,res)=>{
  let {id}=req.params
  let bikeData=await Bike.findById(id)
  return res.status(200).json({status:true,message:"bike data Get Successfully","data":bikeData});
}

exports.bikeUpdate=async (req,res)=>{
  let {id}=req.params
    await Bike.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status: true, message: "bike data Update Successfully", data:{} });
}
 
exports.bikeList=async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const type = (req.query.type)  ;
  console.log(req.query);
  
  const skip = (page - 1) * limit;
  let query={}
  if(type){
    query.vehicaleType=type
  }
  console.log(query);
  
  let bikeListData =  await Bike.find(query).skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });

  const totalbike = await Bike.countDocuments(query);
  return res.status(200).json({status: true, message: "bike list", data:{ bikeListData,
    currentPage: page,
    totalPages: Math.ceil(totalbike / limit),
    totalbike,}});
}

exports.vehicleList=async (req,res)=>{
  let listData =  await Vehicle.find({}) 
  return res.status(200).json({status: true, message: "Vehicle list", data:listData});
}

exports.bikeStatusChange=async (req,res)=>{
  let {id}=req.params
  let bikeDetails =  await Bike.findById(id)
  let data = await Bike.findByIdAndUpdate(id,{status:!bikeDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "bike status change Successfully", data:[] });
}

exports.bikeDelete=async (req,res)=>{
  let {id}=req.params 
  let bikeDelete=await Bike.findByIdAndDelete(id)
  if(!bikeDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
 return res.status(200).json({status: true, message: "bike details delete Successfully", data:[] });
}
 