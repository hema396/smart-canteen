const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    idCardNumber: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['Student', 'Staff', 'Admin', 'Visitor'],
        default: 'Student'
    },
    department: {
        type: String,
        default: ''
    },
    collegeType: {
        type: String,
        enum: ['Engineering', 'Arts', 'Other', ''],
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
