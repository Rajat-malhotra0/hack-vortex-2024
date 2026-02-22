const Room = require('../Models/Room');
const User = require('../Models/User');

const createRoom = async (req, res) => {
    const { name } = req.body;
    const teacherId = req.user._id; // Fixed: using _id consistently

    try {
        // Validate input
        if (!name || name.trim() === '') {
            return res.status(400).json({ 
                success: false,
                error: 'Room name is required' 
            });
        }

        // Check if room name already exists
        const existingRoom = await Room.findOne({ roomName: name.trim() });
        if (existingRoom) {
            return res.status(409).json({
                success: false,
                error: 'Room name already exists. Please choose a different name.'
            });
        }

        const room = new Room({ 
            roomName: name.trim(), 
            teacherId,
            students: [],
            createdAt: new Date()
        });
        
        await room.save();

        res.status(201).json({ 
            success: true,
            message: 'Room created successfully', 
            room: {
                id: room._id,
                roomName: room.roomName,
                teacherId: room.teacherId,
                createdAt: room.createdAt
            }
        });
    } catch (error) {
        console.error('Error creating room:', error);
        res.status(500).json({ 
            success: false,
            error: 'Error creating room. Please try again later.' 
        });
    }
};

const joinRoom = async (req, res) => {
    const { roomName } = req.body;
    const studentId = req.user._id;

    try {
        // Validate input
        if (!roomName || roomName.trim() === '') {
            return res.status(400).json({ 
                success: false,
                error: 'Room name is required' 
            });
        }

        const room = await Room.findOne({ roomName: roomName.trim() });
        
        if (!room) {
            return res.status(404).json({ 
                success: false,
                error: 'Room not found. Please check the room name and try again.' 
            });
        }

        // Check if user is already in the room
        if (room.students.includes(studentId)) {
            return res.status(400).json({
                success: false,
                error: 'You are already a member of this room'
            });
        }

        // Check if user is the teacher of this room
        if (room.teacherId.toString() === studentId.toString()) {
            return res.status(400).json({
                success: false,
                error: 'You cannot join a room you created as a teacher'
            });
        }

        room.students.push(studentId);
        await room.save();

        res.status(200).json({ 
            success: true,
            message: 'Joined room successfully', 
            room: {
                id: room._id,
                roomName: room.roomName,
                studentCount: room.students.length
            }
        });
    } catch (error) {
        console.error('Error joining room:', error);
        res.status(500).json({ 
            success: false,
            error: 'Error joining room. Please try again later.' 
        });
    }
};

// Additional controller methods
const getRoomDetails = async (req, res) => {
    const { roomId } = req.params;

    try {
        const room = await Room.findById(roomId)
            .populate('teacherId', 'name email')
            .populate('students', 'name email course batch');

        if (!room) {
            return res.status(404).json({
                success: false,
                error: 'Room not found'
            });
        }

        res.status(200).json({
            success: true,
            room
        });
    } catch (error) {
        console.error('Error fetching room details:', error);
        res.status(500).json({
            success: false,
            error: 'Error fetching room details'
        });
    }
};

const getTeacherRooms = async (req, res) => {
    const teacherId = req.user._id;

    try {
        const rooms = await Room.find({ teacherId })
            .populate('students', 'name email course batch')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: rooms.length,
            rooms
        });
    } catch (error) {
        console.error('Error fetching teacher rooms:', error);
        res.status(500).json({
            success: false,
            error: 'Error fetching rooms'
        });
    }
};

const getStudentRooms = async (req, res) => {
    const studentId = req.user._id;

    try {
        const rooms = await Room.find({ students: studentId })
            .populate('teacherId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: rooms.length,
            rooms
        });
    } catch (error) {
        console.error('Error fetching student rooms:', error);
        res.status(500).json({
            success: false,
            error: 'Error fetching rooms'
        });
    }
};

module.exports = {
    createRoom,
    joinRoom,
    getRoomDetails,
    getTeacherRooms,
    getStudentRooms
};
