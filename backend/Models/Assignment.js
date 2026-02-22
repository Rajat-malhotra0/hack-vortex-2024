const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
    studentId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "user",
        required: true,
        index: true
    },
    roomId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "room",
        required: true,
        index: true
    },
    questions: [
        {
            questionText: {
                type: String,
                trim: true
            },
            code: {
                type: String,
                default: ''
            },
            output: {
                type: String,
                default: ''
            },
            language: {
                type: String,
                default: 'javascript'
            }
        },
    ],
    submittedAt: { 
        type: Date, 
        default: Date.now,
        index: true
    },
    status: {
        type: String,
        enum: ['draft', 'submitted', 'graded'],
        default: 'draft'
    },
    grade: {
        type: Number,
        min: 0,
        max: 100
    },
    feedback: {
        type: String,
        trim: true
    }
});

// Indexes
AssignmentSchema.index({ studentId: 1, roomId: 1 });
AssignmentSchema.index({ roomId: 1, submittedAt: -1 });
AssignmentSchema.index({ studentId: 1, submittedAt: -1 });
AssignmentSchema.index({ status: 1 });
AssignmentSchema.index({ submittedAt: -1 });

// Compound index to prevent duplicate submissions
AssignmentSchema.index({ studentId: 1, roomId: 1, submittedAt: 1 }, { 
    unique: true,
    partialFilterExpression: { status: 'submitted' }
});

const AssignmentModel = mongoose.model('assignment', AssignmentSchema);
module.exports = AssignmentModel;
