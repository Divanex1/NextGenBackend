const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const multer = require('multer');
//const {authMiddleware} = require("../middleware/auth.middleware")
const {verifyToken} = require("../middleware/auth.middleware")
// Storage config for splash images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'src/uploads/complaint/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });


router.post('/', verifyToken,upload.single('image'), complaintController.createComplaint);
router.get('/',verifyToken, complaintController.getComplaints);
router.get('/:id',verifyToken, complaintController.getComplaint);
router.delete('/:id',verifyToken, complaintController.deleteComplaint);
router.get('/user-complaint/list',verifyToken, complaintController.userComplaint);
router.get('/vendor-complaint/list',verifyToken, complaintController.vendorComplaint);
router.get('/my-all-complaint/list',verifyToken, complaintController.myallComplaint);

module.exports = router;
