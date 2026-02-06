const express = require("express");
const router = express.Router();
const permissionController=require("../../controllers/admin/permission.controller")
const asyncHandler=require("../../utils/asyncHandler")
const {authMiddleware} =require("../../middleware/auth.middleware")
const {verifyToken} =require("../../middleware/auth.middleware")

router.route("/permission-store").post(authMiddleware("admin"),asyncHandler(permissionController.permissionStore))
router.route("/permission-view/:id").get(authMiddleware("admin"),asyncHandler(permissionController.permissionView))
router.route("/permission-update/:id").put(authMiddleware("admin"),asyncHandler(permissionController.permissionUpdate))
router.route("/permission-list").get(authMiddleware("admin"),asyncHandler(permissionController.permissionList))
// router.route("/permission-status-change/:id").get(tokenAuth,asyncHandler(permissionController.permissionStatusChange))
router.route("/permission-delete/:id").delete(authMiddleware("admin"),asyncHandler(permissionController.permissionDelete))


module.exports=router