const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Create user-specific directory
        const userId = req.user ? req.user._id : 'anonymous';
        const userDir = path.join(uploadsDir, userId.toString());
        
        if (!fs.existsSync(userDir)) {
            fs.mkdirSync(userDir, { recursive: true });
        }
        
        cb(null, userDir);
    },
    filename: function (req, file, cb) {
        // Generate unique filename
        const uniqueSuffix = uuidv4();
        const originalName = path.parse(file.originalname).name;
        const extension = path.extname(file.originalname);
        cb(null, `${originalName}_${uniqueSuffix}${extension}`);
    }
});

// File filter
const fileFilter = (req, file, cb) => {
    // Allowed file types
    const allowedTypes = [
        // Code files
        '.js', '.jsx', '.ts', '.tsx',
        '.py',
        '.java',
        '.c', '.cpp', '.cc', '.h', '.hpp',
        '.cs',
        '.rb',
        '.go',
        '.rs',
        '.php',
        '.swift',
        '.kt',
        '.scala',
        '.r',
        '.m',
        '.pl',
        // Web
        '.html', '.htm',
        '.css', '.scss', '.sass', '.less',
        // Data
        '.json',
        '.xml',
        '.yaml', '.yml',
        // Text
        '.txt',
        '.md',
        // Documents
        '.pdf',
        '.doc', '.docx',
        // Images (for reference)
        '.png', '.jpg', '.jpeg', '.gif', '.svg'
    ];
    
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error(`File type ${ext} is not allowed`), false);
    }
};

// Configure multer
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB max file size
        files: 5 // Max 5 files per upload
    }
});

// Error handling middleware for multer
const handleMulterError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                error: 'File size too large. Maximum size is 10MB.'
            });
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({
                success: false,
                error: 'Too many files. Maximum is 5 files.'
            });
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json({
                success: false,
                error: 'Unexpected field name for file upload.'
            });
        }
    }
    
    if (err) {
        return res.status(400).json({
            success: false,
            error: err.message
        });
    }
    
    next();
};

module.exports = {
    upload,
    handleMulterError
};
