const customerService = require('../services/customerService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

exports.getAllCustomers = async (req, res) => {
    try {
        const customers = await customerService.getAllCustomers();
        successResponse(res, customers, 'Customers retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
