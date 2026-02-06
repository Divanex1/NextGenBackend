const mongoose = require("mongoose");
 
const stateSchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    name: { type: String, required: true },
    country_id: { type: Number, required: true }
  },
  { timestamps: true }
);
 
module.exports = mongoose.model("State", stateSchema);