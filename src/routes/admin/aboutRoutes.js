const express = require("express");
const router = express.Router();
const { getAbout, createAbout, updateAbout, deleteAbout, getAboutById } = require("../../controllers/admin/aboutController");

router.post("/add", createAbout);
router.get("/about-us", getAbout);//get 
router.get("/about-us-details/:id", getAboutById);//details
router.put("/about-us-update/:id", updateAbout); // update
router.delete("/", deleteAbout);

module.exports = router;
