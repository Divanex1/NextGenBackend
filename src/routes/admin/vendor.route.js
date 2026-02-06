const express = require("express");
const router=express.Router()
const vendorController = require("../../controllers/admin/vendor.controllers")
const {profileImgUpload} =  require("../../middleware/multer.middleware")
const {authMiddleware} =require("../../middleware/auth.middleware")

router.post("/vendor-store",authMiddleware("admin"),vendorController.vandorStore)
router.put("/vendor-update/:id",authMiddleware("admin") , vendorController.updateVendor)
router.get("/vendor-list" ,authMiddleware("admin"),vendorController.vendorList)
router.get("/vendor-view/:id" ,authMiddleware("admin"),vendorController.vendorView)
router.delete("/vendor-delete/:id" ,authMiddleware("admin"),vendorController.deleteVendor)
// router.patch("/vendor-active/:id" ,authMiddleware("admin"),vendorController.vendorActive)
router.patch("/vendor-active/:id" ,vendorController.vendorActive)
router.put("/vendor-status-change/:id" ,vendorController.vendorStatusChange)
router.get("/status-pending-vendor-list" ,authMiddleware("admin"),vendorController.vendorList)
router.get("/staff-list" ,authMiddleware("admin"),vendorController.StaffList)
 

module.exports=router
 