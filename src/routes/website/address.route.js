const express = require("express");
const router=express.Router()
const addressController = require("../../controllers/website/address.controllers")

const {verifyToken} =require("../../middleware/auth.middleware")

router.post("/address",verifyToken,addressController.addressStore)
router.get("/user-address",verifyToken, addressController.userAddressView)
router.put("/address/:id",verifyToken, addressController.addressUpdate)
router.get("/address" ,verifyToken,addressController.addressList)
router.get("/address/:id" ,verifyToken,addressController.addressView)
router.delete("/address/:id" ,verifyToken,addressController.addressDelete)


module.exports=router

