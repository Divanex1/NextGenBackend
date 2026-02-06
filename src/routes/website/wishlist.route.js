const express = require("express");
const router=express.Router()
const wishListController = require("../../controllers/website/wishList.controllers")

const {verifyToken} =require("../../middleware/auth.middleware")

router.post("/wishlist",verifyToken,wishListController.wishListStore)
// router.get("/user-wishList",verifyToken, wishListController.userwishListView)
// router.put("/wishList/:id",verifyToken, wishListController.wishListUpdate)
router.get("/user-wishList" ,verifyToken,wishListController.wishListList)
// router.get("/wishList/:id" ,verifyToken,wishListController.wishListView)
router.delete("/wishList/:id" ,verifyToken,wishListController.wishListDelete)


module.exports=router

