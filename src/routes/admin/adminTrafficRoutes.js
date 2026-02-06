const express = require('express');
const router = express.Router();
const adminTrafficController = require('../../controllers/admin/adminTrafficController');

// Optional: add admin auth middleware
router.get('/logs', adminTrafficController.getTrafficLogs);

module.exports = router;
