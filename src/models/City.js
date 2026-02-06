const mongoose = require("mongoose");
 
const citySchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    name: { type: String, required: true },
    state_id: { type: Number, required: true }
  },
  { timestamps: true }
);
 
module.exports = mongoose.model("City", citySchema);