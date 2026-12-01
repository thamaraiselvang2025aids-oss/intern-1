const express = require('express');
const router = express.Router();

const upload = require('../middleware/uploadMiddleware');
const uploadController = require('../controllers/uploadController');

// Normal file upload
router.post('/upload', upload.single('file'), (req, res) => {
    res.status(200).json({
        message: 'File uploaded successfully',
        file: req.file
    });
});

// Cloudinary upload
router.post(
    '/upload-cloud',
    upload.single('file'),
    uploadController.uploadCloudinary
);

module.exports = router;