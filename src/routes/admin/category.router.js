const express = require("express");
const router = express.Router();
const categoryController=require("../../controllers/admin/category.controllers")
const {authMiddleware,verifyToken} = require("../../middleware/auth.middleware")
const {categoryImgUpload}=require("../../middleware/multer.middleware")
const asyncHandler=require("../../utils/asyncHandler")
// const {checkRolePermission}=require("../../../middlewares/checkPermission")

router.route("/categories").post(authMiddleware('admin'),categoryImgUpload.single("image"),asyncHandler(categoryController.categoryStore))
router.route("/categories/:id").get(authMiddleware('admin'),asyncHandler(categoryController.categoryView))
router.route("/categories/:id").put(authMiddleware('admin'),categoryImgUpload.single("image"),asyncHandler(categoryController.categoryUpdate))
router.route("/categories").get(asyncHandler(categoryController.categoryList))
router.route("/categories/:id").patch(authMiddleware('admin'),asyncHandler(categoryController.categoryStatusChange))
router.route("/categories/:id").delete(authMiddleware('admin'),asyncHandler(categoryController.categoryDelete))

module.exports=router