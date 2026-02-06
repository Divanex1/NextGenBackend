const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  addressId: { type: mongoose.Schema.Types.ObjectId, ref: "Address", required: true },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    quantity: Number,
  }],
  totalAmount: Number,
  discount: Number,
  deliveryFee: Number,

  paymentMethod: String, // e.g., "COD", "Stripe", "Razorpay"
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid", "Failed"],
    default: "Pending"
  },
  orderId: String, // Gateway order ID (e.g., Razorpay order_id or Stripe session ID)
  paymentId: String, // Gateway payment ID (e.g., Razorpay payment_id or Stripe payment_intent)

  status: {
    type: String,
    enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
    default: "Pending"
  },
  // New Fields for Cancellation
  cancellationReason: {
    type: String,
    enum: [
        "Customer Request",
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
        "Other"
    ],
  },
  cancellationDescription: { type: String },
  returnRequest: {
    isRequested: { type: Boolean, default: false },
    reason: { type: String },
    description: { type: String },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Picked", "Refunded"],
      default: "Pending"
    },
    requestedAt: { type: Date },
    processedAt: { type: Date },
    refundAmount: { type: Number }
  },
  tracking: [{
    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"]
    },
    updatedAt: { type: Date, default: Date.now },
    location: String, // Optional
    note: String // Optional note or remark
  }]

}, { timestamps: true });



module.exports = mongoose.model("Order", orderSchema);
