const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [2, 'Name must be at least 2 characters'],
        maxlength: [50, 'Name cannot exceed 50 characters']
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: true,
        minlength: [6, 'Password must be at least 6 characters']
    },
    role: {
        type: String,
        required: true,
        enum: {
            values: ['student', 'teacher'],
            message: 'Role must be either student or teacher'
        }
    },
    course: {
        type: String,
        trim: true,
        required: function() {
            return this.role === 'student';
        }
    },
    batch: {
        type: String,
        trim: true,
        required: function() {
            return this.role === 'student';
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Indexes
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ role: 1 });
UserSchema.index({ createdAt: -1 });

// Update updatedAt on save
UserSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Remove password from JSON output
UserSchema.methods.toJSON = function() {
    const user = this.toObject();
    delete user.password;
    return user;
};

const UserModel = mongoose.model('user', UserSchema);
module.exports = UserModel;
