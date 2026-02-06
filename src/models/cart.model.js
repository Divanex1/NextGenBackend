const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
  name: {
    type: String,
    default: "",
  },
  quantity: {
    type: Number,
    default: "",
  },
  price: {
    type: Number,
    default: 0,
  },
  total_price: {
    type: Number,
    default: 0,
  },
});

const cartSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    products: [productSchema],
    total_price: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cart",cartSchema);