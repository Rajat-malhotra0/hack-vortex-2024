const express = require('express');
const { uploadFiles, readFile, deleteFile, listFiles } = require('../Controllers/FileController');
const { upload, handleMulterError } = require('../config/uploadConfig');
const ensureAuthenticated = require('../Middlewares/Auth');
const router = express.Router();

// Upload files - supports single or multiple files
router.post('/upload', 
    ensureAuthenticated, 
    upload.array('files', 5), // Max 5 files
    handleMulterError,
    uploadFiles
);

// List user's uploaded files
router.get('/list', ensureAuthenticated, listFiles);

// Read file content
router.get('/:filename', ensureAuthenticated, readFile);

// Delete file
router.delete('/:filename', ensureAuthenticated, deleteFile);

module.exports = router;
