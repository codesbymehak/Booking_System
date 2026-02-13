const Joi = require('joi');
const userController = require('../controllers/userController');

module.exports = [
    {
        method: 'POST',
        path: '/user/register',
        joiSchemaForSwagger: {
            body: {
                name: Joi.string().required(),
                email: Joi.string().email().required(),
                password: Joi.string().min(8).required(),
                role: Joi.string().required().valid('user', 'admin')
            },
            description: 'Register a new user',
        },
        auth: false,
        handler: userController.registerUser,
    },
    {
        method: 'POST',
        path: '/user/login',
        joiSchemaForSwagger: {
            body: {
                email: Joi.string().email().required(),
                password: Joi.string().min(8).required(),
            },
            description: 'login a new user',
        },
        handler: userController.loginUser,
    },
    {
        method: 'GET',
        path: '/users',
        joiSchemaForSwagger: {
            description: 'Get all users',
        },
        auth: false,
        handler: userController.getAllUsers,
    },
    {
        method: 'DELETE',
        path: '/user/:id',
        joiSchemaForSwagger: {
            // params schema would go here if supported by the loader
            params: {
                id: Joi.string().required()
            },
            description: 'Delete a user',
        },
        auth: false,
        handler: userController.deleteUser,
    }
]