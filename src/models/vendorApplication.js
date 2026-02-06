const mongoose = require("mongoose");

const vendorApplicationSchema = new mongoose.Schema({
  business_name: String,
  business_email_address: String,
  mobile_code: String,
  mobile_number: String,
  business_address: String,
  gst_number: String,
  brand_name: String,
  dealer_code: String,
  country: String,
  state: String,
  city: String,
  pin_code: String,
  first_name: String,
  last_name: String,
  personal_email_address: String,
  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
  },
}, { timestamps: true });

module.exports = mongoose.model("VendorApplication", vendorApplicationSchema);
