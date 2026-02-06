const express = require("express");
const router = express.Router();
const roleController=require("../../controllers/admin/role.controller")
 
// const {checkRolePermission}=require("../../../middlewares/checkPermission")

const asyncHandler=require("../../utils/asyncHandler")
const {authMiddleware} =require("../../middleware/auth.middleware")

router.route("/role-store").post(authMiddleware("admin"),asyncHandler(roleController.roleStore))
router.route("/role-view/:id").get(authMiddleware("admin"),asyncHandler(roleController.roleView))
router.route("/role-update/:id").post(authMiddleware("admin"),asyncHandler(roleController.roleUpdate))
router.route("/role-list").get(authMiddleware("admin"),asyncHandler(roleController.roleList))
router.route("/role-status-change/:id").get(authMiddleware("admin"),asyncHandler(roleController.roleStatusChange))
router.route("/role-delete/:id").delete(authMiddleware("admin"),asyncHandler(roleController.roleDelete))


module.exports=router 