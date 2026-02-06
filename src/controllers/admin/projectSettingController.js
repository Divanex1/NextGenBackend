const ProjectSetting = require('../../models/ProjectSetting');

exports.upsertSettings = async (req, res) => {
  try {
    const {
      customer_support_email,
      customer_support_number,
      about,
      social_links = [],
      payment_gateways = []
    } = req.body;

    const parsedPaymentGateways = payment_gateways.map(gateway => {
      let credentials = {};
      try {
        credentials = JSON.parse(gateway.credentials || '{}');
      } catch {
        // handle parse error gracefully
        credentials = {};
      }
      return {
        name: gateway.name,
        credentials
      };
    });

    const updateData = {
      customer_support_email,
      customer_support_number,
      about,
      social_links,
      payment_gateways: parsedPaymentGateways
    };

    // Assuming req.files is an array of files
    const faviconFile = req.files?.find(file => file.fieldname === 'favicon');
    const logoFile = req.files?.find(file => file.fieldname === 'logo');
    const FooterlogoFile = req.files?.find(file => file.fieldname === 'footer_logo');

    const normalizePath = (p) => p.replace(/\\/g, '/');

    if (faviconFile) {
      updateData.favicon = normalizePath(faviconFile.path);
    }
    if (logoFile) {
      updateData.logo = normalizePath(logoFile.path);
    }
    if (FooterlogoFile) {
      updateData.footer_logo = normalizePath(FooterlogoFile.path);
    }

    const updated = await ProjectSetting.findOneAndUpdate({}, updateData, {
      new: true,
      upsert: true
    });

    res.status(200).json({ success: true, data: updated });

  } catch (err) {
    console.error("Error updating project settings:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};




exports.getSettings = async (req, res) => {
  try {
    const settings = await ProjectSetting.findOne();

    if (!settings) {
      return res.status(404).json({ success: false, message: "Settings not found" });
    }

    // Assuming your base URL, e.g. http://localhost:5000 or process.env.BASE_URL
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;

    // Clone settings to a plain object (so we can modify)
    const settingsObj = settings.toObject();

    if (settingsObj.favicon) {
      settingsObj.favicon = baseUrl + '/' + settingsObj.favicon.replace(/^src[\/\\]/, '');
    }
    if (settingsObj.logo) {
      settingsObj.logo = baseUrl + '/' + settingsObj.logo.replace(/^src[\/\\]/, '');
    }
    if (settingsObj.footer_logo) {
      settingsObj.footer_logo = baseUrl + '/' + settingsObj.footer_logo.replace(/^src[\/\\]/, '');
    }

    res.status(200).json({ success: true, data: settingsObj });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
