const express =require("express")
const router=express.Router()
const authController = require("../../controllers/website/auth.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const websiteController = require('../../controllers/website/website.controller');
const contactController = require('../../controllers/admin/contactController');


router.get("/product-list-with-filter",websiteController.productListWithFilter);
router.get('/product-detail-with-related-product/:productId',websiteController.productDetailWithRelatedProduct);
router.post("/become-vendor", websiteController.submitVendorApplication);
router.post("/contact-us", contactController.createContact);
 

module.exports = router 