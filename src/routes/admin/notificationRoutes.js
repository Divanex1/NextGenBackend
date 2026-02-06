const express = require('express');
const router = express.Router();
const { createNotification,getUserNotifications,markAsRead,sendNotificationToRole, getMynotificationList,getUnreadNotificationCount,markAsAllRead } = require('../../controllers/admin/notificationController');
const { verifyToken } = require("../../middleware/auth.middleware")

router.post('/', verifyToken, createNotification);
router.get('/', verifyToken, getUserNotifications);
router.put('/:id/read', verifyToken, markAsRead);
router.post('/send-to-role', verifyToken, sendNotificationToRole);
router.get('/my-notification-list',verifyToken,getMynotificationList);
router.get('/unread-count',verifyToken,getUnreadNotificationCount);
router.get('/all-read',verifyToken,markAsAllRead);

module.exports = router;
