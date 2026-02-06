const express = require("express");
const router=express.Router()
const userController = require("../../controllers/admin/user.controllers")
const {profileImgUpload} =  require("../../middleware/multer.middleware") 
const { authMiddleware } =require("../../middleware/auth.middleware")

router.post("/user-create",authMiddleware("admin"),profileImgUpload.single("profile_img"),userController.registerUser)
router.put("/user-update/:id",authMiddleware("admin"),profileImgUpload.single("profile_img"), userController.updateUser)
router.get("/user-list" ,authMiddleware("admin"),userController.UserList)
router.get("/user-view/:id" ,authMiddleware("admin"),userController.UserView)
router.delete("/user-delete/:id" ,authMiddleware("admin"),userController.deleteUser)
// router.post("/login",userController.adminLogin)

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