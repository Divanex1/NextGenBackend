const mongoose = require('mongoose');
const countrySchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    sortname: { type: String, required: true },
    name: { type: String, required: true }
  },
  { timestamps: true }
);
 
module.exports = mongoose.model("Country", countrySchema);