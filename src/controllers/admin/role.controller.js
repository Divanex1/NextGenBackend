let Role = require("../../models/role.model")
 

exports.roleStore=async (req,res)=>{
   let {role_name,permissions} = req.body
 
   if(!role_name?.trim()){
    return res.status(200).json({status: false,message:"role_name is Require","data":{}});
   }
 
   if(!permissions ||  permissions?.length <= 0){
    return res.status(200).json({status: false,message:"permissions is Require","data":{}});
   }
   
   const roleExist = await Role.findOne({ role_name: role_name.trim() });

   if (roleExist) {
    return res.status(200).json({ status: false, message: "role name already exists", data: {} });
  }
   let role = await Role.create({ ...req.body});
   return res.status(200).json({status:true,message:"role store Successfully","data":{}});
}

exports.roleView=async (req,res)=>{
  let {id}=req.params
  let roleData=await Role.findById(id).populate("permissions")
  return res.status(200).json({status:true,message:"role data Get Successfully","data":roleData});
}

exports.roleUpdate=async (req,res)=>{
  let {id}=req.params
    await Role.findByIdAndUpdate(id,{...req.body})
  return res.status(200).json({status:true,message:"role data Update SuccessFully","data":{}});
}

exports.roleList=async (req,res)=>{
  let page = parseInt(req.query.page) || 1
  let limit = 10
  let skip = (page - 1) * 10  
  let name =req.query.name
  let query={} 
  if(name){
    query.role_name = {$regex:name ,$options:"i"}
  }
  let roleListData =  await Role.find(query).sort({created_at: -1 }).skip(skip).limit(limit)
  // let roleListData =  await Role.find({query}).sort({created_at: -1 }).skip(skip).limit(limit)
  return res.status(200).json({status: true, message: "role list", data:roleListData});
}

exports.roleStatusChange=async (req,res)=>{
  let {id}=req.params
  let roleDetails =  await Role.findById(id)
  let data = await Role.findByIdAndUpdate(id,{status:!roleDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "role status change Successfully", data:[] });
}

exports.roleDelete=async (req,res)=>{
  let {id}=req.params 
  let roleDelete=await Role.findByIdAndDelete(id)
 return res.status(200).json({status: true, message: "role details delete Successfully", data:[] });
}
