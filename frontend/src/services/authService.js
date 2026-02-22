import apiClient from './apiClient';

const AUTH_ENDPOINT = '/auth';

const authService = {
    /**
     * Register a new user
     * @param {Object} formData - User registration data
     * @returns {Promise} API response
     */
    signup: async (formData) => {
        try {
            const response = await apiClient.post(`${AUTH_ENDPOINT}/signup`, formData);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Login user
     * @param {Object} formData - Login credentials
     * @returns {Promise} API response with token
     */
    login: async (formData) => {
        try {
            const response = await apiClient.post(`${AUTH_ENDPOINT}/login`, formData);
            
            // Store token on successful login
            if (response.data?.jwtToken) {
                localStorage.setItem('token', response.data.jwtToken);
                localStorage.setItem('user', JSON.stringify({
                    email: response.data.email,
                    name: response.data.name,
                    role: formData.role
                }));
            }
            
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Logout user
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    /**
     * Get current user info
     * @returns {Object|null}
     */
    getCurrentUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    /**
     * Get auth token
     * @returns {string|null}
     */
    getToken: () => {
        return localStorage.getItem('token');
    }
};

export default authService;
