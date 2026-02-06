const express = require('express');
const router = express.Router()
const orderController = require('../../controllers/vendor/orderController')
const { authMiddleware } = require("../../middleware/auth.middleware")
const { verifyToken } = require("../../middleware/auth.middleware")

router.get("/dashboard", verifyToken,orderController.Dashboard);
router.get("/order-list", verifyToken,orderController.getVendorOrders);
router.get("/order-detail/:id", verifyToken,orderController.getVendorOrderById);
router.put("/update-status/:id", verifyToken, orderController.updateOrderStatus);


module.exports = router;