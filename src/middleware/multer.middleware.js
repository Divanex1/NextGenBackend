const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Function to create folder if it doesn't exist
const createUploadFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

// Generalized storage function
const createStorage = (folder) => multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = `src/uploads/${folder}`;
    createUploadFolder(uploadPath); // Ensure folder exists
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9); // Ensures uniqueness
    const ext = path.extname(file.originalname).toLowerCase();
    const sanitizedFilename = uniqueSuffix + ext; // Sanitizing filename
    cb(null, sanitizedFilename);
  },
});


// Function to create multer upload instance
const createMulterInstance = (folder) => {
  return multer({
    storage: createStorage(folder),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  });
};

module.exports = {
  profileImgUpload: createMulterInstance('profileImg'),
  brandImgUpload: createMulterInstance('brandImg'),
  categoryImgUpload: createMulterInstance('categoryImg'),
  subCategoryImgUpload: createMulterInstance('subCategoryImg'),
  blogImgUpload: createMulterInstance('blogImg'),
  bannerImgUpload: createMulterInstance('bannerImg'),
  productImgUpload: createMulterInstance('productImg'),
  projectImgUpload: createMulterInstance('projectImg'),
};


// productImgUpload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'gallery', maxCount: 8 }])