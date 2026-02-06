const express = require('express');
const router = express.Router();
const adminDashboard = require('../../controllers/admin/adminController');

// Optional: add admin auth middleware
router.get('/dashboard', adminDashboard.Dashboard);

module.exports = router;
