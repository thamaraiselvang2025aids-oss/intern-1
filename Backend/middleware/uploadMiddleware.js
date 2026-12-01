const multer = require('multer');

// Store file temporarily in memory
const storage = multer.memoryStorage();

// Allow only JPEG and PNG
const fileFilter = (req, file, cb) => {
    if (
        file.mimetype === 'image/jpeg' ||
        file.mimetype === 'image/png'
    ) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG and PNG images are allowed!'), false);
    }
};

// Configure Multer
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 2 // 2 MB
    },
    fileFilter: fileFilter
});

module.exports = upload;