import apiClient from './apiClient';

const ROOMS_ENDPOINT = '/rooms';

const roomService = {
    /**
     * Create a new room (Teacher only)
     * @param {Object} roomData - Room creation data
     * @returns {Promise} API response
     */
    createRoom: async (roomData) => {
        try {
            const response = await apiClient.post(`${ROOMS_ENDPOINT}/create`, roomData);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Join a room (Student)
     * @param {Object} roomData - Room join data
     * @returns {Promise} API response
     */
    joinRoom: async (roomData) => {
        try {
            const response = await apiClient.post(`${ROOMS_ENDPOINT}/join`, roomData);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get room details
     * @param {string} roomId - Room ID
     * @returns {Promise} API response
     */
    getRoomDetails: async (roomId) => {
        try {
            const response = await apiClient.get(`${ROOMS_ENDPOINT}/${roomId}`);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get all rooms created by teacher
     * @returns {Promise} API response
     */
    getTeacherRooms: async () => {
        try {
            const response = await apiClient.get(`${ROOMS_ENDPOINT}/teacher/rooms`);
            return response;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Get all rooms joined by student
     * @returns {Promise} API response
     */
    getStudentRooms: async () => {
        try {
            const response = await apiClient.get(`${ROOMS_ENDPOINT}/student/rooms`);
            return response;
        } catch (error) {
            throw error;
        }
    }
};

export default roomService;
