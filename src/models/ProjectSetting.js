const mongoose = require('mongoose');

const projectSettingSchema = new mongoose.Schema({
  customer_support_email: String,
  customer_support_number: String,
  favicon: String,
  logo: String,
  footer_logo: String,
  about: String,
  social_links: [
    {
      url: String,
      icon: String // Font Awesome class (e.g., "fab fa-facebook")
    }
  ],
  payment_gateways: [
    {
      name: String,
      credentials: mongoose.Schema.Types.Mixed // Or more specific sub-schema
    }
  ]
});

module.exports = mongoose.model('ProjectSetting', projectSettingSchema);
