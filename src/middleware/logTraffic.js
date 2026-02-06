const TrafficLog = require('../models/TrafficLog');

const logTraffic = async (req, res, next) => {
  res.on('finish', async () => {
    try {
      await TrafficLog.create({
        ip: req.ip,
        user_id: req.user?._id || null,
        endpoint: req.originalUrl,
        method: req.method,
        statusCode: res.statusCode,
        userAgent: req.headers['user-agent']
      });
    } catch (err) {
      console.error('Traffic log error:', err.message);
    }
  });
  next();
};

module.exports = logTraffic;
