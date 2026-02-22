const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
    roomName: {
        type: String,
        required: [true, 'Room name is required'],
        unique: true,
        trim: true,
        minlength: [2, 'Room name must be at least 2 characters'],
        maxlength: [100, 'Room name cannot exceed 100 characters']
    },
    teacherId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'user',
        required: true,
        index: true
    },
    students: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'user',
        default: []
    }],
    createdAt: { 
        type: Date, 
        default: Date.now,
        index: true
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Indexes
RoomSchema.index({ roomName: 1 }, { unique: true });
RoomSchema.index({ teacherId: 1, createdAt: -1 });
RoomSchema.index({ students: 1 });
RoomSchema.index({ createdAt: -1 });

// Update updatedAt on save
RoomSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const RoomModel = mongoose.model('room', RoomSchema);
module.exports = RoomModel;
