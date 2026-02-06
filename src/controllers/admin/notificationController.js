const Notification = require('../../models/Notification');
const User = require('../../models/user.model');


exports.getUnreadNotificationCount = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming verifyToken adds user info to req.user
    const count = await Notification.countDocuments({ receiver_id: userId, read: false });

    return res.status(200).json({ unreadCount: count });
  } catch (error) {
    return res.status(500).json({ error: 'Server Error' });
  }
};


exports.getMynotificationList = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get page and limit from query params with defaults
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

    if (page < 1) page = 1;
    if (limit < 1) limit = 10;

    const skip = (page - 1) * limit;

    // Total notifications count for user
    const total = await Notification.countDocuments({ receiver_id: userId });

    // Fetch notifications with pagination and sorted by latest
    const notifications = await Notification.find({ receiver_id: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
        status: true,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        notifications
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: 'Failed to fetch notifications',
      error: error.message
    });
  }
};

exports.sendNotificationToRole = async (req, res) => {
  try {
    const { title, message, type, role } = req.body;

    // Find all users with the specified role
    const users = await User.find({ role });
    if (!users.length) {
      return res.status(404).json({ status: false, message: `No users found with role ${role}` });
    }

    // Create notification documents for each user
    const notifications = await Promise.all(users.map(user =>
      Notification.create({
        title,
        message,
        type,
        receiver_id: user._id
      })
    ));

    // Send real-time notifications using Socket.IO
    users.forEach(user => {
      req.sendNotification(user._id.toString(), {
        title,
        message,
        type,
        receiver_id: user._id,
        createdAt: new Date(),
      });
    });

    res.status(201).json({
      status: true,
      message: `Notification sent to all users with role ${role}`,
      notificationsCount: notifications.length
    });

  } catch (error) {
    res.status(500).json({ status: false, message: 'Failed to send notifications', error: error.message });
  }
};

exports.createNotification = async (req, res) => {
  try {
    const { title, message, type, receiver_id } = req.body;
    const sender_id = req.user._id;
    const notification = await Notification.create({
      title,
      message,
      type,
      sender_id,
      receiver_id
    });

    // Send real-time notification if socket is connected
    if (req.sendNotification && receiver_id) {
      req.sendNotification(receiver_id.toString(), notification);
    }

    res.status(201).json({ status: true, notification });
  } catch (error) {
    res.status(500).json({ status: false, message: 'Failed to create notification', error: error.message });
  }
};

exports.getUserNotifications = async (req, res) => {
  try {
    const receiver_id = req.user._id;
    const notifications = await Notification.find({ receiver_id }).sort({ createdAt: -1 });
    res.json({ status: true, notifications });
  } catch (error) {
    res.status(500).json({ status: false, message: 'Failed to fetch notifications', error: error.message });
  }
};


exports.markAsAllRead = async (req, res) => {
  try {
    const receiver_id = req.user._id;

    const result = await Notification.updateMany(
      { receiver_id, read: false },   // filter unread notifications for this user
      { $set: { read: true } }        // update
    );

    res.json({
      status: true,
      message: "All notifications marked as read",
      updatedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error("Mark as read error:", error);
    res.status(500).json({
      status: false,
      message: 'Failed to mark notifications as read',
      error: error.message,
    });
  }
};


exports.markAsRead = async (req, res) => {
  try {
    const notificationId = req.params.id;
    const notification = await Notification.findByIdAndUpdate(
      notificationId,
      { read: true },
      { new: true }
    );

    if (!notification) return res.status(404).json({ status: false, message: "Notification not found" });

    res.json({ status: true, notification });
  } catch (error) {
    res.status(500).json({ status: false, message: 'Failed to mark as read', error: error.message });
  }
};
