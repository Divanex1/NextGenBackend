const express =require("express")
const router=express.Router()
const authController = require("../../controllers/website/auth.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const{ profileImgUpload }=require("../../middleware/multer.middleware")
const {verifyToken} =require("../../middleware/auth.middleware");

router.post("/admin-login",authController.loginAuth)
router.post("/register" ,authController.login_registerAuth)
router.post("/otp-verify", authController.otpVerify)
router.post("/resend-otp", authController.ResedOtp)
router.get("/logout",authController.logoutAuth)
router.get("/profile-view" ,verifyToken,authController.UserViewProfile)
router.put("/profile-update",verifyToken,profileImgUpload.single("profile_img"), authController.updateUserProfile)
router.get("/vendor-profile-view" ,verifyToken,authController.UserViewProfile)
router.put("/change-password", verifyToken, authController.changePassword);
router.put("/vendor-profile-update",verifyToken,profileImgUpload.single("profile_img"), authController.updateVendorProfile)
router.get("/admin-profile-view",verifyToken,authController.UserViewProfile)
router.put("/admin-profile-update",profileImgUpload.single("profile_img"),verifyToken, authController.updateAdminProfile)
router.put("/vendor-otp-verify", authController.vendorOtpVerify)
 

module.exports = router
