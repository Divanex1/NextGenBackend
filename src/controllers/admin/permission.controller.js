let Permission = require("../../models/permission.model")
 

exports.permissionStore=async (req,res)=>{
   let {permission} = req.body
 
   if(!permission?.trim()){
    return res.status(200).json({status: false,message:"permission is Require","data":{}});
   }
   const permissionExist = await Permission.findOne({ permission: permission });
   console.log(permissionExist);
   console.log(req.body);
   
   if (permissionExist) {
    return res.status(200).json({ status: false, message: "permission already exists", data: {} });
  }
    await Permission.create({ permission:permission});
   return res.status(200).json({status:true,message:"permission store Successfully","data":{}});
}

exports.permissionView=async (req,res)=>{
  let {id}=req.params
  let permissionData=await Permission.findById(id)
  return res.status(200).json({status:true,message:"permission data Get Successfully","data":permissionData});
}

exports.permissionUpdate=async (req,res)=>{
  let {id}=req.params
    await Permission.findByIdAndUpdate(id,{...req.body})
  return res.status(200).json({status:true,message:"permission data Update SuccessFully","data":{}});
}

exports.permissionList=async (req,res)=>{
  // let page = parseInt(req.query.page) || 1
  // let limit = 10
  // let skip = (page - 1) * 10  
  // let name =req.query.name
  // let query={} 
  // if(name){
  //   query.permission_name = {$regex:name ,$options:"i"}
  // }
  // let permissionListData =  await Permission.find(query).sort({created_at: -1 }).skip(skip).limit(limit)
  let permissionListData =  await Permission.find({}).sort({created_at: -1 })
  return res.status(200).json({status: true, message: "permission list", data:permissionListData});
}

// exports.permissionStatusChange=async (req,res)=>{
//   let {id}=req.params
//   let permissionDetails =  await Permission.findById(id)
//   let data = await Permission.findByIdAndUpdate(id,{status:!permissionDetails?.status},{new:true})
//   return res.status(200).json({status: true, message: "permission status change Successfully", data:[] });
// }

exports.permissionDelete=async (req,res)=>{
  let {id}=req.params 
  let permissionDelete=await Permission.findByIdAndDelete(id)
 return res.status(200).json({status: true, message: "permission details delete Successfully", data:[] });
}


// 674ff0d8c1dc2882b6826c63
// 674ff0e3c1dc2882b6826c67
// 674ff0e9c1dc2882b6826c6b