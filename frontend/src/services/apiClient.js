import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

// Create axios instance
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        
        // If token exists, add to headers
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Log requests in development
        if (process.env.NODE_ENV === 'development') {
            console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`, config.data);
        }

        return config;
    },
    (error) => {
        console.error('❌ Request error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => {
        // Log responses in development
        if (process.env.NODE_ENV === 'development') {
            console.log(`📥 ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
        }

        return response;
    },
    (error) => {
        // Handle specific error cases
        if (error.response) {
            const { status, data } = error.response;

            switch (status) {
                case 401:
                    // Unauthorized - clear token and redirect to login
                    console.warn('⚠️ Unauthorized. Clearing token.');
                    localStorage.removeItem('token');
                    // Optionally redirect to login
                    // window.location.href = '/login';
                    break;

                case 403:
                    console.warn('⚠️ Forbidden access');
                    break;

                case 404:
                    console.warn('⚠️ Resource not found');
                    break;

                case 429:
                    console.warn('⚠️ Too many requests. Please slow down.');
                    break;

                case 500:
                    console.error('❌ Server error');
                    break;

                default:
                    console.error(`❌ Error ${status}:`, data);
            }
        } else if (error.request) {
            // Request made but no response received
            console.error('❌ No response from server');
        } else {
            // Something happened in setting up the request
            console.error('❌ Request setup error:', error.message);
        }

        return Promise.reject(error);
    }
);

export default apiClient;
