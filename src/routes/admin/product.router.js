const express = require("express");
const router = express.Router();
const productController=require("../../controllers/admin/product.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const {productImgUpload}=require("../../middleware/multer.middleware")
const asyncHandler=require("../../utils/asyncHandler")
// const {checkRolePermission}=require("../../../middlewares/checkPermission")
let data =productImgUpload.array('photos', 12)
const {verifyToken} =require("../../middleware/auth.middleware");

router.route("/products").post(verifyToken,productImgUpload.array('product_image', 12),asyncHandler(productController.productStore))
router.route("/products/:id").get(verifyToken,asyncHandler(productController.productView))
router.route("/products/:id").put(verifyToken,productImgUpload.array('product_image', 12),asyncHandler(productController.productUpdate))
router.route("/products").get(verifyToken,asyncHandler(productController.productList))
router.route("/products/:id").patch(verifyToken,asyncHandler(productController.productStatusChange))
router.route("/products/:id").delete(verifyToken,asyncHandler(productController.productDelete))
router.route("/products-img/:id").put(verifyToken,asyncHandler(productController.deleteproductImg)) 

module.exports=router