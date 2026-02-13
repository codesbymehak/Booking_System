const menuService = require('../services/menuService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

exports.getAllMenuItems = async (req, res) => {
    try {
        const { category } = req.query;
        const menuItems = await menuService.getAllMenuItems(category);
        successResponse(res, menuItems, 'Menu items retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};

exports.addMenuItem = async (req, res) => {
    try {
        const menuItem = await menuService.addMenuItem(req.body);
        successResponse(res, menuItem, 'Menu item added successfully', 201);
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
