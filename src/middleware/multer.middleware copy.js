const multer = require("multer");
const path = require('path');
const fs =require('fs')

  

const profileImgStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath  = "src/uploads/profileImg"
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true }); 
        }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  });

const brandImgStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath  = "src/uploads/brandImg"
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });  
        }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  });
 

const categoryStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath  = "src/uploads/categoryImg"
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });  
        }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  });

const subCategoryStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath  = "src/uploads/subCategoryImg"
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });  
        }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  });

const blogStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath  = "src/uploads/blogImg"
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });  
        }
      cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + file.originalname);
    },
  });
 
 
exports.profile = multer({
    storage: profileImgStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

exports.brandImg = multer({
    storage: brandImgStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

exports.categoryImg = multer({
    storage: categoryStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

exports.subCategoryImg = multer({
    storage: subCategoryStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB    
});
exports.blogImg = multer({
    storage: blogStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB    
});