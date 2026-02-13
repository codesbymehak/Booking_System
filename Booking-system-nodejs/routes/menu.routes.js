const menuController = require('../controllers/menuController');
const Joi = require('joi');

module.exports = [
    {
        method: 'GET',
        path: '/menu',
        joiSchemaForSwagger: {
            query: {
                category: Joi.string().optional()
            },
            description: 'Get all menu items, optionally filtered by category',
        },
        auth: false,
        handler: menuController.getAllMenuItems,
    },
    {
        method: 'POST',
        path: '/menu',
        joiSchemaForSwagger: {
            body: {
                Name: Joi.string().required(),
                Description: Joi.string().required(),
                Price: Joi.number().required(),
                Category: Joi.string().required()
            },
            description: 'Add a new menu item',
        },
        auth: false, // In real app, probably admin only
        handler: menuController.addMenuItem,
    }
];
