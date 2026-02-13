const customerController = require('../controllers/customerController');

module.exports = [
    {
        method: 'GET',
        path: '/customers',
        joiSchemaForSwagger: {
            description: 'Get all customers',
        },
        auth: false,
        handler: customerController.getAllCustomers,
    }
];
