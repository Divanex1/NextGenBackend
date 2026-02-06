const express = require("express");
const router=express.Router()
const blogController = require("../../controllers/admin/blog.controllers")
const {blogImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware,verifyToken} =require("../../middleware/auth.middleware")

router.post("/blogs",authMiddleware("admin"),blogImgUpload.single("image"),blogController.blogStore)
router.put("/blogs/:id",authMiddleware("admin"),blogImgUpload.single("image"), blogController.blogUpdate)
router.get("/blogs" ,blogController.blogList)
router.get("/blogs/:id" ,blogController.blogView)
router.patch("/blogs/:id" ,authMiddleware("admin"),blogController.blogStatusChange)
router.delete("/blogs/:id" ,authMiddleware("admin"),blogController.blogDelete)


module.exports=router

