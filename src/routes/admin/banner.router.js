const express = require("express");
const router=express.Router()
const bannerController = require("../../controllers/admin/banner.controllers")
const {bannerImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware} =require("../../middleware/auth.middleware")
const {verifyToken} =require("../../middleware/auth.middleware")

router.post("/banners",authMiddleware("admin"),bannerImgUpload.single("image"),bannerController.bannerStore)
router.put("/banners/:id",authMiddleware("admin"),bannerImgUpload.single("image"), bannerController.bannerUpdate)
router.get("/banners" ,bannerController.bannerList)
router.get("/banners/:id" ,authMiddleware("admin"),bannerController.bannerView)
router.patch("/banners/:id" ,authMiddleware("admin"),bannerController.bannerStatusChange)
router.delete("/banners/:id" ,authMiddleware("admin"),bannerController.bannerDelete)


module.exports=router

