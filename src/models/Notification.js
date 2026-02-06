const mongoose = require('mongoose');
const { Schema } = mongoose;

const notificationSchema = new Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: {
    type: String,
    enum: ['order', 'product', 'system', 'custom'],
    default: 'custom'
  },
  sender_id: { type: Schema.Types.ObjectId, ref: 'User' },    // Can also be Admin or Vendor
  receiver_id: { type: Schema.Types.ObjectId, ref: 'User' },  // Can also be Admin or Vendor
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);
