const express = require("express");
const router = express.Router();
const subCategoryController=require("../../controllers/admin/subCategory.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const asyncHandler=require("../../utils/asyncHandler")
const {subCategoryImgUpload}=require("../../middleware/multer.middleware")

router.route("/sub-category-store").post(subCategoryImgUpload.single("image"),asyncHandler(subCategoryController.subCategoryStore))
router.route("/sub-category-view/:id").get(asyncHandler(subCategoryController.subCategoryView))
router.route("/sub-category-update/:id").put(subCategoryImgUpload.single("image"),asyncHandler(subCategoryController.subCategoryUpdate))
router.route("/sub-category-list").get(asyncHandler(subCategoryController.subCategoryList))
router.route("/sub-category-status-change/:id").patch(asyncHandler(subCategoryController.subCategoryStatusChange))
router.route("/sub-category-delete/:id").delete(asyncHandler(subCategoryController.subCategoryDelete))


module.exports=router