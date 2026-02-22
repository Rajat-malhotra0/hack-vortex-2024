const fs = require('fs');
const path = require('path');

// File extension to language mapping
const extensionToLanguage = {
    '.js': 'javascript',
    '.jsx': 'javascript',
    '.ts': 'typescript',
    '.tsx': 'typescript',
    '.py': 'python',
    '.java': 'java',
    '.c': 'c',
    '.cpp': 'cpp',
    '.cc': 'cpp',
    '.h': 'c',
    '.hpp': 'cpp',
    '.cs': 'csharp',
    '.rb': 'ruby',
    '.go': 'go',
    '.rs': 'rust',
    '.php': 'php',
    '.swift': 'swift',
    '.kt': 'kotlin',
    '.scala': 'scala',
    '.r': 'r',
    '.m': 'objective-c',
    '.pl': 'perl',
    '.html': 'html',
    '.htm': 'html',
    '.css': 'css',
    '.scss': 'scss',
    '.sass': 'sass',
    '.json': 'json',
    '.xml': 'xml',
    '.yaml': 'yaml',
    '.yml': 'yaml',
    '.txt': 'plaintext',
    '.md': 'markdown'
};

/**
 * Upload single or multiple files
 */
const uploadFiles = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'No files uploaded'
            });
        }

        const uploadedFiles = req.files.map(file => {
            const ext = path.extname(file.originalname).toLowerCase();
            const language = extensionToLanguage[ext] || 'plaintext';
            
            return {
                id: Date.now() + Math.random().toString(36).substr(2, 9),
                filename: file.filename,
                originalName: file.originalname,
                size: file.size,
                mimetype: file.mimetype,
                path: file.path,
                language: language,
                extension: ext,
                uploadedAt: new Date()
            };
        });

        res.status(201).json({
            success: true,
            message: `${uploadedFiles.length} file(s) uploaded successfully`,
            files: uploadedFiles
        });
    } catch (error) {
        console.error('Error uploading files:', error);
        res.status(500).json({
            success: false,
            error: 'Error uploading files'
        });
    }
};

/**
 * Read file content
 */
const readFile = async (req, res) => {
    try {
        const { filename } = req.params;
        const userId = req.user ? req.user._id : 'anonymous';
        const filePath = path.join(__dirname, '../uploads', userId.toString(), filename);

        // Security check: ensure file is within uploads directory
        const resolvedPath = path.resolve(filePath);
        const uploadsPath = path.resolve(path.join(__dirname, '../uploads'));
        
        if (!resolvedPath.startsWith(uploadsPath)) {
            return res.status(403).json({
                success: false,
                error: 'Access denied'
            });
        }

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                error: 'File not found'
            });
        }

        const content = fs.readFileSync(filePath, 'utf-8');
        const ext = path.extname(filename).toLowerCase();
        const language = extensionToLanguage[ext] || 'plaintext';

        res.status(200).json({
            success: true,
            filename: filename,
            content: content,
            language: language,
            extension: ext
        });
    } catch (error) {
        console.error('Error reading file:', error);
        res.status(500).json({
            success: false,
            error: 'Error reading file'
        });
    }
};

/**
 * Delete uploaded file
 */
const deleteFile = async (req, res) => {
    try {
        const { filename } = req.params;
        const userId = req.user ? req.user._id : 'anonymous';
        const filePath = path.join(__dirname, '../uploads', userId.toString(), filename);

        // Security check
        const resolvedPath = path.resolve(filePath);
        const uploadsPath = path.resolve(path.join(__dirname, '../uploads'));
        
        if (!resolvedPath.startsWith(uploadsPath)) {
            return res.status(403).json({
                success: false,
                error: 'Access denied'
            });
        }

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                error: 'File not found'
            });
        }

        fs.unlinkSync(filePath);

        res.status(200).json({
            success: true,
            message: 'File deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting file:', error);
        res.status(500).json({
            success: false,
            error: 'Error deleting file'
        });
    }
};

/**
 * List uploaded files for user
 */
const listFiles = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : 'anonymous';
        const userDir = path.join(__dirname, '../uploads', userId.toString());

        if (!fs.existsSync(userDir)) {
            return res.status(200).json({
                success: true,
                files: []
            });
        }

        const files = fs.readdirSync(userDir).map(filename => {
            const filePath = path.join(userDir, filename);
            const stats = fs.statSync(filePath);
            const ext = path.extname(filename).toLowerCase();
            
            return {
                filename: filename,
                size: stats.size,
                createdAt: stats.birthtime,
                modifiedAt: stats.mtime,
                extension: ext,
                language: extensionToLanguage[ext] || 'plaintext'
            };
        });

        res.status(200).json({
            success: true,
            files: files
        });
    } catch (error) {
        console.error('Error listing files:', error);
        res.status(500).json({
            success: false,
            error: 'Error listing files'
        });
    }
};

module.exports = {
    uploadFiles,
    readFile,
    deleteFile,
    listFiles,
    extensionToLanguage
};
