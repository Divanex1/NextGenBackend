const express = require('express');
const router = express.Router();

const reviewController = require('../../controllers/admin/reviewController');


const multer = require("multer");
const path = require("path");
// Multer Setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "src/uploads/review");
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + "-" + file.originalname);
    }
  });
  const upload = multer({ storage });

router.post('/', upload.single("avatar"),reviewController.addReview);
router.get('/:id',reviewController.ReviewGetById);
router.put('/:id' ,upload.single("avatar"), reviewController.updateReview);
router.delete('/:id', reviewController.deleteReview);
router.get('/', reviewController.getAllReviews); // Optional

module.exports = router;
