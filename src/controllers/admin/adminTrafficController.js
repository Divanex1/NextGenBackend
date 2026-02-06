const TrafficLog = require('../../models/TrafficLog');

exports.getTrafficLogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, user_id, ip } = req.query;
    const filter = {};
    if (user_id) filter.user_id = user_id;
    if (ip) filter.ip = ip;

    const total = await TrafficLog.countDocuments(filter);
    const logs = await TrafficLog.find(filter)
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('user_id', 'name email');

    return res.status(200).json({
      status: true,
      message: 'Traffic logs fetched successfully',
      data: logs,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    return res.status(500).json({ status: false, message: err.message, data: {} });
  }
};
