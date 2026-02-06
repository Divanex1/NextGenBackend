const express = require('express');
const router = express.Router();
const { createAddress, getAddress, getAddressById, addressUpdate, addressDelete } = require('../../controllers/admin/adminaddressController');
const {authMiddleware,verifyToken} =require("../../middleware/auth.middleware");

router.post('/add-address',createAddress);
router.get('/address', getAddress);
router.get('/address-details/:id', getAddressById);
router.put('/address-update/:id', addressUpdate);
router.delete('/address-delete/:id', addressDelete);
module.exports = router;
