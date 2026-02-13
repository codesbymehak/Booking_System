const User = require('../models/user');

// Register new user 
exports.registerUser = async (payload) => {
    const { name, email, password, role } = payload;

    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new Error('User already exists');
    }

    const newUser = await User.create({ name, email, password, role });
    return newUser;
};

// login user 
exports.loginUser = async (payload) => {
    const { email, password } = payload;

    if (!email || !password) {
        throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        throw new Error('User not found');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }

    return user;
}

// Get all users
exports.getAllUsers = async () => {
    const users = await User.find().select('-password');
    return users;
};

exports.deleteUser = async (id) => {
    const user = await User.findById(id);
    if (!user) {
        throw new Error('User not found');
    }
    if (user.role === 'admin') {
        throw new Error('Admin cannot be deleted');
    }
    await User.findByIdAndDelete(id);
};


