require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { errorResponse } = require('./utils/responseHandler');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Routes
const registerRoutes = require('./utils/routeLoader');
const userRoutes = require('./routes/user.routes.js');
const dashboardRoutes = require('./routes/dashboard.routes.js');
const customerRoutes = require('./routes/customer.routes.js');
const tableRoutes = require('./routes/table.routes.js');
const menuRoutes = require('./routes/menu.routes.js');
const bookingRoutes = require('./routes/booking.routes.js');

registerRoutes(app, userRoutes);
registerRoutes(app, dashboardRoutes);
registerRoutes(app, customerRoutes);
registerRoutes(app, tableRoutes);
registerRoutes(app, menuRoutes);
registerRoutes(app, bookingRoutes);

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Services Booking API'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    errorResponse(res, 'Internal Server Error', 500, err);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
