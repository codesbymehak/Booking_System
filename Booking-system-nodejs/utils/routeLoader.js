const express = require('express');
const { protect, isAdmin, isChef } = require('../middlewares/auth');

const registerRoutes = (app, routes) => {
    routes.forEach((route) => {
        const { method, path, handler, joiSchemaForSwagger, auth } = route;
        const expressMethod = method.toLowerCase();
        const routePath = `/api/v1${path}`;

        // Logic to determine which middleware to apply
        if (auth === 'admin') {
            app[expressMethod](routePath, protect, isAdmin, handler);
        } else if (auth === 'chef') {
            app[expressMethod](routePath, protect, isChef, handler);
        } else if (auth === true) {
            app[expressMethod](routePath, protect, handler);
        } else {
            app[expressMethod](routePath, handler);
        }
    });
};
module.exports = registerRoutes;
