const Order = require("../../models/Order");
const Product = require("../../models/product.model");
const User = require("../../models/user.model");
const BASE_URL = process.env.BASE_URL;
const Notification = require('../../models/Notification'); // import your model


exports.Dashboard = async (req, res) => {
  try {
    const vendorId = req.user._id;

    // Get all products of this vendor
    const vendorProducts = await Product.find({ vendor_id: vendorId }).select("_id quantity");
    const productIds = vendorProducts.map(p => p._id);

    if (productIds.length === 0) {
      return res.status(200).json({
        status: true,
        message: "No products found for this vendor",
        data: {
          totalOrders: 0,
          todayOrders: 0,
          recentOrders: [],
          totalProducts: 0,
          outOfStockProducts: 0,
        },
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const matchQuery = { "items.productId": { $in: productIds } };

    const totalOrders = await Order.countDocuments(matchQuery);

    const todayOrders = await Order.countDocuments({
      ...matchQuery,
      createdAt: { $gte: today }
    });

    const recentOrders = await Order.find(matchQuery)
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("userId", "first_name last_name email")
      .populate({
        path: "items.productId",
        select: "name price product_image"
      });

    const formattedOrders = recentOrders.map(order => {
      order.items = order.items.filter(item =>
        productIds.some(id => id.toString() === item.productId?._id?.toString())
      ).map(item => {
        if (item.productId?.product_image?.length > 0) {
          item.productId.product_image = item.productId.product_image.map(img =>
            img.startsWith("http") ? img : `${BASE_URL}/uploads/productImg/${img}`
          );
        }
        return item;
      });
      return order;
    });

    // Count out of stock products
    const outOfStockProducts = vendorProducts.filter(p => p.quantity === 0).length;

    const totalProducts = vendorProducts.length;

    res.status(200).json({
      status: true,
      message: "Vendor dashboard data fetched",
      data: {
        totalOrders,
        todayOrders,
        recentOrders: formattedOrders,
        totalProducts,
        outOfStockProducts
      }
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};



exports.updateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status, location, note } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    // Check if status is a valid tracking status
    const validStatuses = ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Update main order status
    order.status = status;

    // Append new tracking entry
    order.tracking.push({
      status,
      location: location || '',
      note: note || ''
    });

    await order.save();


      // ✅ Send real-time notification to user
      const userId = order.userId;
      const title = "Order Status Updated";
      const message = `Your order #${order._id} is now marked as "${status}".`;


      const notification = new Notification({
        title: "Order Status Updated",
        message: `Your order #${order._id} is now marked as "${status}".`,
        type: "order",
        sender_id: req.user._id,
        receiver_id: userId,
      });

      await notification.save(); // Save in DB


    if (req.sendNotification) {
      req.sendNotification(userId, { title, message });
    }


    res.status(200).json({
      message: 'Order status and tracking updated successfully',
      status: order.status,
      tracking: order.tracking
    });

  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


exports.getVendorOrders = async (req, res) => {
    try {
      const vendorId = req.user._id; // Assuming vendor is authenticated
      const { page = 1, limit = 10, status } = req.query;
  
      // Fetch all product IDs for this vendor
      const vendorProducts = await Product.find({ vendor_id: vendorId }).select("_id");
      const productIds = vendorProducts.map(p => p._id);
  
      // Build query for orders containing those product IDs
      const matchQuery = {
        "items.productId": { $in: productIds }
      };
      if (status) {
        matchQuery.status = status;
      }
  
      const orders = await Order.find(matchQuery)
        .populate("userId", "name email first_name last_name")
        .populate({
          path: "items.productId",
          select: "name price image vendor_id",
          populate: {
            path: "vendor_id",
            select: "name email"
          }
        })
        .populate("addressId")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit));
  
      const totalOrders = await Order.countDocuments(matchQuery);
  
      res.status(200).json({
        status: true,
        message: "Vendor orders fetched successfully",
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalOrders / limit),
        totalOrders,
        data: orders,
      });
    } catch (error) {
      console.error("Error fetching vendor orders:", error);
      res.status(500).json({ status: false, message: "Internal Server Error" });
    }
  };
  


  exports.getVendorOrderById = async (req, res) => {
  try {
    const vendorId = req.user._id;
    const orderId = req.params.id;

    // Find all products of this vendor
    const vendorProducts = await Product.find({ vendor_id: vendorId }).select("_id");
    const vendorProductIds = vendorProducts.map(p => p._id.toString());

    // Fetch the order by ID
    const order = await Order.findById(orderId)
      .populate("userId", "name email first_name last_name mobile_number profile_img gender city state pinCode")
      .populate({
        path: "items.productId",
        select: "name price product_image vendor_id",
        populate: {
          path: "vendor_id",
          select: "name email"
        }
      })
      .populate("addressId");

    if (!order) {
      return res.status(404).json({ status: false, message: "Order not found" });
    }

    // Check if this order contains at least one item from this vendor
    const containsVendorProduct = order.items.some(item =>
      vendorProductIds.includes(item.productId._id.toString())
    );

    if (!containsVendorProduct) {
      return res.status(403).json({ status: false, message: "Access denied to this order" });
    }
      // Append base URL to profile_img if exists
    if (order.userId && order.userId.profile_img && !order.userId.profile_img.startsWith('http')) {
      order.userId.profile_img = BASE_URL +'/uploads/profileImg/'+ order.userId.profile_img;
    }


    order.items = order.items.map(item => {
    const product = item.productId;
    if (product?.product_image?.length > 0) {
      product.product_image = product.product_image.map(img =>
        img.startsWith('http') ? img : `${BASE_URL}/uploads/productImg/${img}`
      );
    }
    return item;
  });

    res.status(200).json({
      status: true,
      message: "Order details fetched successfully",
      data: order,
    });
  } catch (error) {
    console.error("Error fetching vendor order by ID:", error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};
