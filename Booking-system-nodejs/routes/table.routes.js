const tableController = require('../controllers/tableController');
const Joi = require('joi'); // Needed for Swagger schema

module.exports = [
    {
        method: 'GET',
        path: '/tables',
        joiSchemaForSwagger: {
            description: 'Get all tables',
        },
        auth: false,
        handler: tableController.getAllTables,
    },
    {
        method: 'PATCH',
        path: '/table/:id/status',
        joiSchemaForSwagger: {
            params: {
                id: Joi.string().required()
            },
            body: {
                status: Joi.string().valid('available', 'occupied', 'reserved').required()
            },
            description: 'Update table status',
        },
        auth: false,
        handler: tableController.updateTableStatus,
    },
    {
        method: 'PATCH',
        path: '/tables/:id',
        joiSchemaForSwagger: {
            params: {
                id: Joi.string().required()
            },
            body: {
                TableNumber: Joi.string().optional(),
                Capacity: Joi.number().optional(),
                Status: Joi.string().valid('available', 'occupied', 'reserved').optional()
            },
            description: 'Update table details partially',
        },
        auth: false, // Update this if admin auth is required later
        handler: tableController.updateTable,
    }
];
