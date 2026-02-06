const express = require("express");
const router=express.Router()
const cartController = require("../../controllers/website/cartController")

const {verifyToken} =require("../../middleware/auth.middleware")

router.post("/add",verifyToken,cartController.cartStore)
// router.get("/user-cart",verifyToken, cartController.usercartView)
router.put("/add-cart-quanity",verifyToken, cartController.cartAddQuanity)
router.put("/remove-cart-quanity",verifyToken, cartController.cartRemoveQuanity)
router.get("/user-cart" ,verifyToken,cartController.cartList)
router.delete("/cart-item-delete" ,verifyToken,cartController.cartDelete)


module.exports=router

