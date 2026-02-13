const tableService = require('../services/tableService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

exports.getAllTables = async (req, res) => {
    try {
        const tables = await tableService.getAllTables();
        successResponse(res, tables, 'Tables retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};


exports.updateTableStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const table = await tableService.updateTableStatus(req.params.id, status);
        if (!table) {
            return errorResponse(res, 'Table not found', 404);
        }
        successResponse(res, table, 'Table status updated successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};

exports.updateTable = async (req, res) => {
    try {
        const table = await tableService.updateTable(req.params.id, req.body);
        successResponse(res, table, 'Table updated successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
