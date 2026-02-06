const Order = require("../../models/Order");
const Cart = require("../../models/cart.model");
const razorpay = require("../../config/razorpay");
const Notification = require('../../models/Notification'); // import your model
const BASE_URL = process.env.BASE_URL;

// Update Order Status and Tracking History
exports.updateOrderStatus = async (req, res) => {
    const { orderId } = req.params;
    const { status, note } = req.body; // Vendor provides the new status and optional note
  
    try {
      // Validate that the status is allowed
      const allowedStatuses = ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"];
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({ status: false, message: "Invalid status" });
      }
  
      // Find the order and update the status
      const order = await Order.findById(orderId);
  
      if (!order) {
        return res.status(404).json({ status: false, message: "Order not found" });
      }
  
      // Update the order status and push the tracking history
      order.status = status;
      order.tracking.push({
        status: status,
        updatedAt: new Date(),
        note: note || `Status changed to ${status}` // Optional note
      });
  
      // Save the updated order
      await order.save();
  
      return res.status(200).json({
        status: true,
        message: "Order status updated successfully",
        data: order
      });
  
    } catch (err) {
      return res.status(500).json({ status: false, message: "Server error", error: err.message });
    }
  };


exports.trackOrder = async (req, res) => {
    const { orderId } = req.params;
  
    try {
      const order = await Order.findById(orderId).select("status tracking createdAt updatedAt");
  
      if (!order) {
        return res.status(200).json({ status: false, message: "Order not found" });
      }
  
      return res.status(200).json({
        status: true,
        message: "Order tracking info",
        data: {
          currentStatus: order.status,
          trackingHistory: order.tracking || [],
          orderedAt: order.createdAt,
          lastUpdated: order.updatedAt
        }
      });
    } catch (err) {
      return res.status(500).json({ status: false, message: "Server error", error: err.message });
    }
  };


//Cancel Reason List
exports.cancelReasonList = async (req,res) => {
    try{
       const data = ["Customer Request",
                    "Ordered by Mistake",
                    "Found a Better Price Elsewhere",
                    "Delivery Time Too Long",
                    "Change in Delivery Address",
                    "Change in Payment Method",
                    "Product No Longer Needed",
                    "Quantity or Product Selected by Mistake",
                    "Duplicate Order",
                    "Out of Stock",
                    "Product Discontinued",
                    "Pricing Error",
                    "Suspected Fraudulent Order",
                    "Invalid Shipping Address",
                    "Payment Not Received",
                    "Technical Issue with Order",
                    "Unable to Fulfill at This Time",
                    "Delivery Unavailable to Location",
                    "Courier Service Unavailable",
                    "Weather or Natural Disaster",
                    "Regulatory or Customs Issue",
                    "Damage in Warehouse",
                    "Packaging Error",
                    "Delivery Attempt Failed",
                    "Policy Violation",
                    "Other"];
        return res.status(200).json({
            status: true,
            message: 'Cancellation reason list fetched successfully',
            data
        });
    }catch(err){
        return res.status(500).json({
            status: false,
            message: 'Failed to fetch cancellation reasons',
            error: err.message
        });
    }
}


//Cancel order
exports.cancelOrder = async (req, res) => {
    const { orderId } = req.params;
    const { reason, description } = req.body; // capture reason and description in the request body

    try {
        const order = await Order.findById(orderId).populate({
  path: 'items.productId',
  select: 'vendor_id name', // select vendor_id
});
        if (!order) return res.status(200).json({status:true, error: 'Order not found', data:{} });
        
        // if (["Delivered", "Cancelled"].includes(order.status)) {
        //     return res.status(200).json({status:true, error: 'Order cannot be cancelled', data:{} });
        // }

        order.status = 'Cancelled';
        order.cancellationReason = reason;
        order.cancellationDescription = description;
        await order.save();


          // Notify vendors about cancellation
    const notifiedVendors = new Set();
    for (const item of order.items) {
      const vendorId = item.productId?.vendor_id;
      if (vendorId && !notifiedVendors.has(vendorId)) {
        const notification = new Notification({
          title: "Order Cancelled",
          message: `An order (${order._id}) containing your product has been cancelled.`,
          type: "order",
          sender_id: req.user._id,
          receiver_id: vendorId,
        });

        await notification.save();

        req.sendNotification(vendorId, {
          title: notification.title,
          message: notification.message,
          type: notification.type,
          notificationId: notification._id,
          orderId: order._id,
        });

        notifiedVendors.add(vendorId);
      }
    }


        return res.status(200).json({ status:true,message: 'Order successfully cancelled', order });
    } catch (error) {
        return res.status(500).json({ status:false,error: 'Something went wrong' });
    }
};


// Get Order Detail by Order ID
exports.myOrderDetail = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!orderId) {
      return res.status(400).json({
        status: false,
        message: "Order ID is required"
      });
    }

    const order = await Order.findById(orderId)
      .populate({
        path: 'userId',
        select: 'first_name last_name email phone'
      })
      .populate({
        path: 'addressId',
        select: 'address city state country pin_code'
      })
      .populate({
        path: 'items.productId',
        select: 'name price discount_price product_image brand'
      });

    if (!order) {
      return res.status(404).json({
        status: false,
        message: "Order not found"
      });
    }

   // Append base URL to image paths
    const orderObj = order.toObject();
    orderObj.items = orderObj.items.map(item => {
      if (item.productId && item.productId.product_image) {
        item.productId.product_image = `${BASE_URL}/uploads/productImg/${item.productId.product_image}`;
      }
      return item;
    });

     

    return res.status(200).json({
      status: true,
      message: "Order detail fetched successfully",
      data: orderObj
    });

  } catch (error) {
    console.error("Error fetching order detail:", error);
    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      error: error.message
    });
  }
};

//My order list
exports.myOrderList = async (req, res) => {
    const { page = 1, limit = 10,status  } = req.query;

    try {
        const pageNumber = parseInt(page);
        const limitNumber = parseInt(limit);

           const userId = req.user._id;

        // Base filter: only orders for this user
        const filter = { userId: userId };

        // Add status filter if provided and valid
        if (status) {
            filter.status = status; // you may want to validate allowed statuses here
        }

        const orders = await Order.find(filter)
            .sort({ _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate({
                path: 'items.productId',
                select: 'name price'
            });

        const totalOrders = await Order.countDocuments(filter);

        // Send the response only once
        return res.status(200).json({
            status:true,
            data: orders,
            total: totalOrders,
            page: pageNumber,
            totalPages: Math.ceil(totalOrders / limitNumber),
        });
    } catch (err) {
        console.error(err);
        // Send error response only once
        return res.status(500).json({ error: 'Failed to fetch orders' });
    }
};

//COD
exports.createCodOrder = async (req, res) => {
  const userId = req.user._id;
  const { addressId } = req.body;
  try {
    // Get user's cart
    const cart = await Cart.findOne({ user_id: userId }).populate("products.product_id");

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ status: false, message: "Cart is empty", data: {} });
    }

    // Calculate total
    const totalAmount = cart.products.reduce((acc, item) => acc + item.price * item.quantity, 0);

    // Create order object
    const order = new Order({
      userId,
      addressId,
      items: cart.products.map((item) => ({
        productId: item.product_id._id,
        quantity: item.quantity,
      })),
      totalAmount,
      discount: 0,
      deliveryFee: 0,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      status: "Pending",
    });

    // Save order
    await order.save();

    // Optionally clear cart
    await Cart.deleteOne({ user_id: userId });
    const notifiedVendors = new Set();
        // Notify each unique vendor
    for (const item of cart.products) {
      const vendorId = item.product_id.vendor_id?.toString();
      if (vendorId && !notifiedVendors.has(vendorId)) {
        const notification = new Notification({
          title: "New COD Order",
          message: `An order has been placed including your product.`,
          type: "order",
          sender_id: userId,
          receiver_id: vendorId,
        });

        await notification.save(); // Save in DB
        req.sendNotification(vendorId, {
          title: notification.title,
          message: notification.message,
          type: notification.type,
          notificationId: notification._id,
          orderId: order._id,
        });

        notifiedVendors.add(vendorId);
      }
    }

    res.status(200).json({
      status: true,
      message: "COD order placed successfully",
      data: order,
    });

  } catch (err) {
    console.error("COD Order Error:", err);
    res.status(500).json({ status: false, message: "Server error", data: {} });
  }
};


// Create Razorpay Order
exports.createRazorpayOrder = async (req, res) => {
  const { addressId } = req.body;
  const userId = req.user._id;

  const cart = await Cart.findOne({ "user_id":userId }).populate("products.product_id");
  if (!cart || cart.products.length === 0) return res.status(400).json({ status: false, message: "Cart is empty" });

  const discount = 260;
  const deliveryFee = 0;
  let totalAmount = cart.products.reduce((acc, item) => acc + item.price * item.quantity, 0);

  totalAmount = totalAmount - discount + deliveryFee;

  // Create Razorpay Order
  const razorpayOrder = await razorpay.orders.create({
    amount: totalAmount * 100, // amount in paisa
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  });

  // Save temporary order
  const order = new Order({
    userId,
    addressId,
    items: cart.products.map(i => ({
      productId: i.productId._id,
      quantity: i.quantity
    })),
    totalAmount,
    discount,
    deliveryFee,
    paymentMethod: "Razorpay",
    orderId: razorpayOrder.id, // Save Razorpay order_id
    paymentStatus: "Pending",
  });

  await order.save();

  res.json({
    status: true,
    message: "Razorpay order created",
    data: {
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderId: order._id, // our DB order ID
    }
  });
};

// Confirm Razorpay payment
exports.confirmPayment = async (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order || order.orderId !== razorpay_order_id) {
    return res.status(404).json({ status: false, message: "Invalid order" });
  }

  order.paymentId = razorpay_payment_id;
  order.paymentStatus = "Paid";
  await order.save();

  // Optionally clear user's cart
  await Cart.findOneAndDelete({ userId: order.userId });

  res.json({ status: true, message: "Payment successful", data: order });
};


// 1. Submit Return Request
exports.requestReturn = async (req, res) => {
    const { orderId } = req.params;
    const { reason, description } = req.body;
  
    try {
      const order = await Order.findById(orderId);
  
      if (!order) return res.status(404).json({ status: false, message: "Order not found" });
  
      const now = new Date();
      const deliveredAt = order.updatedAt;
      const isWithin7Days = now - deliveredAt <= 7 * 24 * 60 * 60 * 1000;
  
      if (order.status !== "Delivered" || !isWithin7Days) {
        return res.status(400).json({ status: false, message: "Order not eligible for return" });
      }
  
      if (order.returnRequest?.isRequested) {
        return res.status(400).json({ status: false, message: "Return already requested" });
      }
  
      order.returnRequest = {
        isRequested: true,
        reason,
        description,
        status: "Pending",
        requestedAt: now
      };
  
      await order.save();
  
      return res.status(200).json({ status: true, message: "Return request submitted", order });
    } catch (err) {
      return res.status(500).json({ status: false, message: "Server error", error: err.message });
    }
  };
  
  // 2. Admin: Update Return Status
  exports.updateReturnStatus = async (req, res) => {
    const { orderId } = req.params;
    const { status, refundAmount } = req.body; // status: Approved, Rejected, Picked, Refunded
  
    try {
      const order = await Order.findById(orderId);
      if (!order || !order.returnRequest?.isRequested) {
        return res.status(404).json({ status: false, message: "Return not found for this order" });
      }
  
      order.returnRequest.status = status;
      order.returnRequest.processedAt = new Date();
  
      if (status === "Refunded" && refundAmount) {
        order.returnRequest.refundAmount = refundAmount;
      }
  
      await order.save();
      return res.status(200).json({ status: true, message: "Return status updated", returnRequest: order.returnRequest });
    } catch (err) {
      return res.status(500).json({ status: false, message: "Error updating return", error: err.message });
    }
  };
  
  // 3. Get Return Status
  exports.returnStatus = async (req, res) => {
    const { orderId } = req.params;
  
    try {
      const order = await Order.findById(orderId);
      if (!order || !order.returnRequest?.isRequested) {
        return res.status(404).json({ status: false, message: "No return found for this order" });
      }
  
      return res.status(200).json({
        status: true,
        message: "Return status fetched",
        returnRequest: order.returnRequest
      });
    } catch (err) {
      return res.status(500).json({ status: false, message: "Server error", error: err.message });
    }
  };
