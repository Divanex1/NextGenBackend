const express = require("express");
const router=express.Router()
const brandController = require("../../controllers/admin/brand.controllers")
const {brandImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware,verifyToken} =require("../../middleware/auth.middleware")

router.post("/brands",authMiddleware("admin"),brandImgUpload.single("logo"),brandController.brandStore)
router.put("/brands/:id",authMiddleware("admin"),brandImgUpload.single("logo"), brandController.brandUpdate)
router.get("/brands" ,brandController.brandList)
router.get("/brands/:id" ,authMiddleware("admin"),brandController.brandView)
router.patch("/brands/:id" ,authMiddleware("admin"),brandController.brandStatusChange)
router.delete("/brands/:id" ,authMiddleware("admin"),brandController.brandDelete)


module.exports=router

