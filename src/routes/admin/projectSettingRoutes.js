const express = require('express');
const router = express.Router();
const projectSettingController = require('../../controllers/admin/projectSettingController');
const {projectImgUpload} =  require("../../middleware/multer.middleware")

router.get('/project-setting', projectSettingController.getSettings);
router.post('/project-setting',projectImgUpload.any(),projectSettingController.upsertSettings);


module.exports = router;
