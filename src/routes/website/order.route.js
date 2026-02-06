const express = require("express");
const router = express.Router();
const orderController = require("../../controllers/website/order.controller");
const {verifyToken} =require("../../middleware/auth.middleware")
// Protected routes: ensure you use authentication middleware before these
router.post("/razorpay/create-order", verifyToken,orderController.createRazorpayOrder);
router.post("/razorpay/confirm-payment", verifyToken,orderController.confirmPayment);
router.post("/cod/order-generate", verifyToken,orderController.createCodOrder);
router.get("/order-list", verifyToken,orderController.myOrderList);
router.get("/order-detail/:orderId",orderController.myOrderDetail);
router.get('/cancel-reason-list',verifyToken,orderController.cancelReasonList);
router.post('/cancel-order/:orderId',verifyToken,orderController.cancelOrder);


//Return 
// User - Submit a return request
router.post("/:orderId/return", orderController.requestReturn);
// Admin - Update return status
router.put("/return-status/:orderId/return", orderController.updateReturnStatus);
// Get return status
router.get("/:orderId/return-status", orderController.returnStatus);


//Track
router.get("/:orderId/track", orderController.trackOrder);


//Update order status
router.put("/:orderId/status", orderController.updateOrderStatus);


module.exports = router;
