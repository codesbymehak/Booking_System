const dashboardService = require('../services/dashboardService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

exports.getDashboardStats = async (req, res) => {
    try {
        const stats = await dashboardService.getDashboardStats();
        successResponse(res, stats, 'Dashboard stats retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
