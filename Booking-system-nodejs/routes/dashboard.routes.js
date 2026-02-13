const dashboardController = require('../controllers/dashboardController');

module.exports = [
    {
        method: 'GET',
        path: '/dashboard/stats',
        joiSchemaForSwagger: {
            description: 'Get dashboard statistics',
        },
        auth: true,
        handler: dashboardController.getDashboardStats,
    }
];
