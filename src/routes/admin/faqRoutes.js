const express = require('express');
const router = express.Router()
const { getFAQ, createFAQ, getFAQById, updateFAQ, deleteFAQ } = require('../../controllers/admin/faqController')
const { authMiddleware } = require("../../middleware/auth.middleware")
const { verifyToken } = require("../../middleware/auth.middleware")

router.get("/faq-list", getFAQ);
router.get("/faq-details/:id", getFAQById);
router.post("/faq-add", createFAQ);
router.put("/faq-update/:id", updateFAQ);
router.delete("/:id", deleteFAQ);

module.exports = router;