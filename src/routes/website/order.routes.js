const express =require("express")
const router=express.Router()
const authController = require("../../controllers/website/auth.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const{ profileImgUpload }=require("../../middleware/multer.middleware")

router.post("/admin-login",authController.loginAuth)
router.post("/register" ,authController.login_registerAuth)
router.post("/otp-verify", authController.otpVerify)
router.post("/resend-otp", authController.ResedOtp)
router.get("/logout",authController.logoutAuth)
router.get("/profile-view",authController.UserViewProfile)
router.put("/profile-update",profileImgUpload.single("profile_img"), authController.updateUserProfile)
router.get("/vendor-profile-view",authController.UserViewProfile)
router.put("/vendor-profile-update",profileImgUpload.single("profile_img"), authController.updateVendorProfile)
 

module.exports = router 