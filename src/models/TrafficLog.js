const mongoose = require('mongoose');

const trafficLogSchema = new mongoose.Schema({
  ip: String,
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  endpoint: String,
  method: String,
  statusCode: Number,
  userAgent: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TrafficLog', trafficLogSchema);
