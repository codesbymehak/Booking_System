const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50,
        match: [/^[a-zA-Z\s]+$/, 'Name must contain only letters'],
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'],
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false,
        match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 'Password is too weak'],
        trim: true,
    },
    role: {
        type: String,
        required: true,
        enum: ['user', 'admin', 'waiter', 'chef'],
        default: 'user',
        trim: true,
    }
}, {
    timestamps: true
});

// Hash password before saving
const bcrypt = require('bcrypt');
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

// Method to check password
userSchema.methods.comparePassword = async function (Password) {
    return await bcrypt.compare(Password, this.password);
};

module.exports = mongoose.model('User', userSchema);