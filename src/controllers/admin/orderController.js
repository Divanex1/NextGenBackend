const Order = require("../../models/Order");
const Product = require("../../models/product.model");
const User = require("../../models/user.model");



exports.getAllOrdersForAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, status, userId, vendor_id } = req.query;
  
      const skip = (page - 1) * limit;
  
      // Build dynamic query
      let query = {};
      if (status) query.status = status;
      if (userId) query.userId = userId;
  
      // First, fetch matching orders (filtered by user/status)
      let ordersQuery = Order.find(query)
        .populate("userId", "name email")
        .populate({
          path: "items.productId",
          select: "name price image vendor_id",
          populate: {
            path: "vendor_id",
            select: "name email",
          }
        })
        .populate("addressId")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));
  
      let orders = await ordersQuery;
  
      // If vendor_id is specified, filter the orders containing that vendor
      if (vendor_id) {
        orders = orders.filter(order =>
          order.items.some(
            item =>
              item.productId &&
              item.productId.vendor_id &&
              item.productId.vendor_id._id.toString() === vendor_id
          )
        );
      }
  
      const totalCount = await Order.countDocuments(query);
  
      res.status(200).json({
        status: true,
        message: "Orders fetched successfully",
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalCount / limit),
        totalOrders: totalCount,
        data: orders,
      });
    } catch (err) {
      console.error("Error fetching admin orders:", err);
      res.status(500).json({
        status: false,
        message: "Internal Server Error",
      });
    }
  };
  