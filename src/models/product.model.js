const mongoose = require("mongoose");
const fs = require("fs");
 

let CompatibilitySchema = mongoose.Schema(
  {
    make: {
      type: String,
      default: "",
    },
    model: {
      type: String,
      default: "",
    },
    year: {
      type: String,
      default: "",
    },
    chassis_number: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const productSchema = mongoose.Schema(
  {
    vendor_id:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
    name: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      default: "",
    },
    brand: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      default: 0,
    }, 
    low_inventory: {
      type: Number,
      default: 0,
    },
    discount_price: {
      type: Number,
      default: 0,
    },
    part_number: {
      type: String,
      default: "",
    },
    quanity: {
      type: String,
      default: "",
    },
    status: {
      type: Boolean,
      default: true,
    },
    short_description: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    features: {
      type: String,
      default: "",
    },
    additional_details: {
      type: String,
      default: "",
    },
    product_image: [
      {
        type: String,
        default: "",
      },
    ],
    topSelling: { type: Boolean, default: false },
   recommended: { type: Boolean, default: false },
    compatibility: [CompatibilitySchema],
  },
  {
    timestamps: true,
  }
);

productSchema.post("findOneAndDelete", async function (deleteValue) {
  deleteValue.product_image.map((arr) => {
    fs.unlink(`src/uploads/productImg/${arr}`, (err) => {
      if (err) {
        console.error("Error deleting image:", err);
        return;
      }
    });
  });
}); 

module.exports = mongoose.model("Product", productSchema);

