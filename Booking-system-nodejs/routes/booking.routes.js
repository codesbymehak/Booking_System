const bookingController = require('../controllers/bookingController');
const Joi = require('joi');

module.exports = [
    {
        method: 'GET',
        path: '/bookings',
        joiSchemaForSwagger: {
            description: 'Get all bookings',
        },
        auth: false,
        handler: bookingController.getAllBookings,
    },
    {
        method: 'POST',
        path: '/bookings',
        joiSchemaForSwagger: {
            body: {
                Customer: Joi.string().required(), // ObjectId as string
                Table: Joi.string().required(),
                Menu: Joi.string().required(),
                Date: Joi.date().required(),
                Time: Joi.string().required(),
                Status: Joi.string().valid('pending', 'confirmed', 'cancelled', 'completed').required(),
                GuestCount: Joi.number().required(),
                SpecialRequests: Joi.string().allow('').optional()
            },
            description: 'Create a new booking',
        },
        auth: false,
        handler: bookingController.createBooking,
    },
    {
        method: 'PATCH',
        path: '/booking/:id/status',
        joiSchemaForSwagger: {
            params: {
                id: Joi.string().required()
            },
            body: {
                status: Joi.string().valid('pending', 'confirmed', 'cancelled', 'completed').required()
            },
            description: 'Update booking status',
        },
        auth: false,
        handler: bookingController.updateBookingStatus,
    },
    {
        method: 'GET',
        path: '/kitchen-orders',
        joiSchemaForSwagger: {
            description: 'Get kitchen orders',
        },
        auth: false,
        handler: bookingController.getKitchenOrders,
    },
    {
        method: 'GET',
        path: '/available-tables',
        joiSchemaForSwagger: {
            description: 'Get available tables',
        },
        auth: false,
        handler: bookingController.getAvailableTables,
    }
];
