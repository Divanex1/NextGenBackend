const express = require("express");
const router=express.Router()
const bikeController = require("../../controllers/admin/bike.controllers")
const {bikeImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware,verifyToken} =require("../../middleware/auth.middleware")

router.post("/bikes",authMiddleware("admin"),bikeController.bikeStore)
router.put("/bikes/:id",authMiddleware("admin"),bikeController.bikeUpdate)
router.get("/bikes" ,verifyToken,bikeController.bikeList)
router.get("/bikes/:id" ,authMiddleware("admin"),bikeController.bikeView)
router.patch("/bikes/:id" ,authMiddleware("admin"),bikeController.bikeStatusChange)
router.delete("/bikes/:id" ,authMiddleware("admin"),bikeController.bikeDelete)

router.get("/vehicleList" ,verifyToken,bikeController.vehicleList)


module.exports=router

