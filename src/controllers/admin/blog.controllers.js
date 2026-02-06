let Blog = require("../../models/blog.model")
const path=require("path")
const fs=require("fs")
const BASE_URL = process.env.BASE_URL;

exports.blogStore=async (req,res)=>{
   let {title} = req.body
 
   if(!title?.trim()){
    return res.status(200).json({status: false,message:"title is Require","data":{}});
   }
   if ((req.file == undefined)) {
    return res.status(200).json({ status: false, message: "Blog Images is required"})
  };
   const blogExist = await Blog.findOne({ title: title.trim() });

   if (blogExist) {
    return res.status(200).json({ status: false, message: "Blog name already exists", data: {} });
  }
   let blog = await Blog.create({ ...req.body,image:req?.file?.filename});
   return res.status(200).json({status:true,message:"Blog add SuccessFully","data":{}});
}

exports.blogView=async (req,res)=>{
  let {id}=req.params
  let blogData=await Blog.findById(id)
  return res.status(200).json({status:true,message:"Blog data Get Successfully","data":blogData});
}

exports.blogUpdate=async (req,res)=>{
  let {id}=req.params
  if(!req?.file){
    await Blog.findByIdAndUpdate(id,{...req.body})
    return res.status(200).json({status: true, message: "Blog data Update Successfully", data:[] });
  }
  let blogData=await Blog.findByIdAndUpdate(id,{...req.body,image:req?.file?.filename})
  if (blogData?.image) {
    const oldImagePath = path.join("src/uploads/blogImg", blogData.image);
    fs.unlink(oldImagePath,(err)=> {
      if (err) {
        console.error("Failed to delete old profile image:", err.message);
      }
    });  
  }
  return res.status(200).json({status:true,message:"Blog data Update SuccessFully","data":{}});
}

exports.blogList=async (req,res)=>{
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  let blogListData =  await Blog.find({}).skip(skip)
  .limit(limit)
  .sort({ createdAt: -1 });


  const formattedBlogList = blogListData.map(blog => ({
      ...blog._doc,
      image: blog.image ? `${BASE_URL}/uploads/blogImg/${blog.image}`  : null,
    }));


    const totalBlog = await Blog.countDocuments();
  return res.status(200).json({status: true, message: "Blog list", data:{ blogListData:formattedBlogList,
    currentPage: page,
    totalPages: Math.ceil(totalBlog / limit),
    totalBlog,}});
}

exports.blogStatusChange=async (req,res)=>{
  let {id}=req.params
  let blogDetails =  await Blog.findById(id)
  let data = await Blog.findByIdAndUpdate(id,{status:!blogDetails?.status},{new:true})
  return res.status(200).json({status: true, message: "Blog status change Successfully", data:[] });
}

exports.blogDelete=async (req,res)=>{
  let {id}=req.params 
  let blogDelete=await Blog.findByIdAndDelete(id)
  if(!blogDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
 return res.status(200).json({status: true, message: "Blog details delete Successfully", data:[] });
}
 