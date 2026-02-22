import apiClient from './apiClient';

const ASSIGNMENTS_ENDPOINT = '/assignments';

const assignmentService = {
    /**
     * Submit an assignment
     * @param {Object} assignmentData - Assignment submission data
     * @returns {Promise} API response
     */
    submitAssignment: async (assignmentData) => {
        try {
            const response = await apiClient.post(`${ASSIGNMENTS_ENDPOINT}/submit`, assignmentData);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Compile and generate assignment PDF
     * @param {Array} files - Array of file objects with language and code
     * @returns {Promise} API response with PDF blob
     */
    compileAssignment: async (files) => {
        try {
            const response = await apiClient.post(
                `${ASSIGNMENTS_ENDPOINT}/compile`,
                { files },
                { responseType: 'blob' }
            );
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Run single code snippet
     * @param {string} code - Code to run
     * @param {string} language - Programming language
     * @returns {Promise} API response with output
     */
    runCode: async (code, language) => {
        try {
            const response = await apiClient.post(`${ASSIGNMENTS_ENDPOINT}/run`, {
                code,
                language
            });
            return response;
        } catch (error) {
            throw error;
        }
    }
};

export default assignmentService;
