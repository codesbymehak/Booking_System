const userService = require('../services/userService');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const generateToken = require('../utils/generateToken');

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const user = await userService.registerUser({ name, email, password, role });

        const token = generateToken(user._id);

        // Remove password from output
        const userObj = user.toObject ? user.toObject() : user;
        delete userObj.password;

        successResponse(res, { user: userObj, token }, 'User registered successfully', 201);
    } catch (error) {
        errorResponse(res, error.message, error.statusCode || 500);
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userService.loginUser({ email, password });

        const token = generateToken(user._id);

        // Remove password from output
        const userObj = user.toObject ? user.toObject() : user;
        delete userObj.password;

        successResponse(res, { user: userObj, token }, 'User logged in successfully', 200);
    } catch (error) {
        errorResponse(res, error.message, error.statusCode || 500);
    }
};
// Get All Users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        successResponse(res, users, 'Users retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};

// Delete User
exports.deleteUser = async (req, res) => {
    try {
        await userService.deleteUser(req.params.id);
        successResponse(res, null, 'User deleted successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
