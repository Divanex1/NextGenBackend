const express = require("express");
const router = express.Router();
const productController=require("../../controllers/vendor/vendorProduct.controllers")
const {authMiddleware} = require("../../middleware/auth.middleware")
const {productImgUpload}=require("../../middleware/multer.middleware")
const asyncHandler=require("../../utils/asyncHandler")
// const {checkRolePermission}=require("../../../middlewares/checkPermission")
let data =productImgUpload.array('photos', 12)
const {verifyToken} =require("../../middleware/auth.middleware");

const XLSX = require("xlsx");
const path = require("path");
const fs = require("fs");
const { upload } = require("../../middleware/productexcel.middleware");
const { importProductsFromExcel, exportProductsToExcel } = require("../../helpers/excel.helper");
  
router.post("/products/export-products",async (req, res) => {
  const vendor_id = req.body.vendor_id;
  const filePath = "./products_export.xlsx";
  await exportProductsToExcel(filePath,vendor_id);
  res.download(filePath);
});



  router.post("/products/import-products", verifyToken, upload.single("file"), async (req, res) => {
    try {
        const vendor_id = req.user._id;
      await importProductsFromExcel(req.file.path,vendor_id);
      res.send("Products imported successfully.");
      return res.status(200).json({status: false,message:"Product Import Success","data":{}});
    } catch (err) {
      return res.status(500).json({status: false,message:"Import failed: " + err.message,"data":{}});
    }
  });




router.route("/products").post(verifyToken,productImgUpload.array('product_image', 12),asyncHandler(productController.productStore))
router.route("/products/:id").get(verifyToken,asyncHandler(productController.productView))
router.route("/products/:id").put(verifyToken,productImgUpload.array('product_image', 12),asyncHandler(productController.productUpdate))
router.route("/vendor-products").post(verifyToken,asyncHandler(productController.productList))
router.route("/products/:id").patch(verifyToken,asyncHandler(productController.productStatusChange))
router.route("/products/:id").delete(verifyToken,asyncHandler(productController.productDelete))
router.route("/products-img/:id").put(verifyToken,asyncHandler(productController.deleteproductImg)) 





module.exports=router