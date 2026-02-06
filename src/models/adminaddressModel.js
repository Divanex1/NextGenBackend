const mongoose = require('mongoose');

const AdminAddressSchema = new mongoose.Schema({
    callTime: { start: { type: String }, end: { type: String } },
    chatTime: { start: { type: String }, end: { type: String } },
    address: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    social_link1: { type: String },
    social_link2: { type: String },
    social_link3: { type: String },
    social_link4: { type: String },
    social_link5: { type: String }
}, {
    timestamps: true,
});

module.exports = mongoose.model("AdminAddress", AdminAddressSchema);