const express = require('express');
const router = express.Router()
const orderController = require('../../controllers/admin/orderController')
const { authMiddleware } = require("../../middleware/auth.middleware")
const { verifyToken } = require("../../middleware/auth.middleware")

router.get("/order-list", orderController.getAllOrdersForAdmin);

module.exports = router;