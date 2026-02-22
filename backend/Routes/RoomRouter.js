const express = require('express');
const { 
    createRoom, 
    joinRoom, 
    getRoomDetails,
    getTeacherRooms,
    getStudentRooms 
} = require('../Controllers/RoomController');
const ensureAuthenticated = require('../Middlewares/Auth');
const { teacherMiddleware } = require('../Middlewares/TeacherMiddleware');
const router = express.Router();

// Teacher only routes
router.post('/create', ensureAuthenticated, teacherMiddleware, createRoom);
router.get('/teacher/rooms', ensureAuthenticated, teacherMiddleware, getTeacherRooms);

// Student routes
router.post('/join', ensureAuthenticated, joinRoom);
router.get('/student/rooms', ensureAuthenticated, getStudentRooms);

// Shared routes
router.get('/:roomId', ensureAuthenticated, getRoomDetails);

module.exports = router;
