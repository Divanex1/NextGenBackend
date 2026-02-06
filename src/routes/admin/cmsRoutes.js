const express = require('express');
const { createCMS, getCMSBySlug, getAllCMS, deleteCMS, updateCMS,getActiveCMS,toggleCMSStatus } = require('../../controllers/admin/cmsController');

const router = express.Router();

router.post('/cms', createCMS);
router.get('/cms/:slug', getCMSBySlug);
router.put('/cms/:slug', updateCMS);
router.get('/cms', getAllCMS);
router.get('/cms-active', getActiveCMS);
router.delete('/cms/:slug', deleteCMS);
router.delete('/toggle-cms/:slug', toggleCMSStatus);

module.exports = router;
