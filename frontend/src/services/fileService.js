import apiClient from './apiClient';

const FILES_ENDPOINT = '/files';

const fileService = {
    /**
     * Upload files
     * @param {FileList|Array} files - Files to upload
     * @returns {Promise} API response with uploaded files info
     */
    uploadFiles: async (files) => {
        try {
            const formData = new FormData();
            
            // Handle both FileList and Array
            const fileArray = Array.from(files);
            fileArray.forEach(file => {
                formData.append('files', file);
            });

            const response = await apiClient.post(`${FILES_ENDPOINT}/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get list of uploaded files
     * @returns {Promise} API response with files list
     */
    listFiles: async () => {
        try {
            const response = await apiClient.get(`${FILES_ENDPOINT}/list`);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Read file content
     * @param {string} filename - Name of the file to read
     * @returns {Promise} API response with file content
     */
    readFile: async (filename) => {
        try {
            const response = await apiClient.get(`${FILES_ENDPOINT}/${filename}`);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Delete uploaded file
     * @param {string} filename - Name of the file to delete
     * @returns {Promise} API response
     */
    deleteFile: async (filename) => {
        try {
            const response = await apiClient.delete(`${FILES_ENDPOINT}/${filename}`);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get file extension
     * @param {string} filename - Filename
     * @returns {string} File extension
     */
    getExtension: (filename) => {
        return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2);
    },

    /**
     * Check if file type is valid for code editing
     * @param {string} filename - Filename to check
     * @returns {boolean}
     */
    isValidCodeFile: (filename) => {
        const validExtensions = [
            'js', 'jsx', 'ts', 'tsx', 'py', 'java', 'c', 'cpp', 'cc', 
            'h', 'hpp', 'cs', 'rb', 'go', 'rs', 'php', 'swift', 'kt', 
            'scala', 'r', 'm', 'pl', 'html', 'htm', 'css', 'scss', 
            'sass', 'json', 'xml', 'yaml', 'yml', 'txt', 'md'
        ];
        
        const ext = fileService.getExtension(filename).toLowerCase();
        return validExtensions.includes(ext);
    },

    /**
     * Format file size
     * @param {number} bytes - Size in bytes
     * @returns {string} Formatted size
     */
    formatFileSize: (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
};

export default fileService;
