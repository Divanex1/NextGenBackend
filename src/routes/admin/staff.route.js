const express = require("express");
const router=express.Router()
const staffController = require("../../controllers/admin/staff.controllers")
const {profileImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware} =require("../../middleware/auth.middleware")

router.post("/staff-create",authMiddleware("admin"),profileImgUpload.single("profile_img"),staffController.staffStore)
router.put("/staff-update/:id",authMiddleware("admin"),profileImgUpload.single("profile_img"), staffController.updateStaff)
router.get("/staff-list" ,authMiddleware("admin"),staffController.staffList)
router.get("/staff-view/:id" ,authMiddleware("admin"),staffController.ViewStaff)
router.delete("/staff-delete/:id" ,authMiddleware("admin"),staffController.deleteStaff)
// router.post("/login",staffController.adminLogin)

module.exports=router

// const router = express.Router();
// const { getAbout, createAbout, updateAbout, deleteAbout,getAboutById } = require("../controllers/aboutController");
// const upload = require('../config/multerConfig');

// router.post("/add", upload ,createAbout);
// router.get("/about-us", getAbout);//get 
// router.get("/about-us-details/:id", getAboutById);//details
// router.put("/about-us-update/:id",upload, updateAbout); // update
// router.delete("/", deleteAbout);

// module.exports = router;