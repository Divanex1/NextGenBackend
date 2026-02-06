const express = require('express');
const router = express.Router();
const homewebsite = require('../../controllers/website/home.controller');
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "src/uploads/filterImages");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
module.exports = upload;

router.post("/",upload.single('image'),homewebsite.HomePage)

module.exports = router;