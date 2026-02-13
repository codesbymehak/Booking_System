const bookingService = require('../services/bookingService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await bookingService.getAllBookings();
        successResponse(res, bookings, 'Bookings retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};

exports.createBooking = async (req, res) => {
    try {
        const booking = await bookingService.createBooking(req.body);
        successResponse(res, booking, 'Booking created successfully', 201);
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};

exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await bookingService.updateBookingStatus(req.params.id, status);
        if (!booking) {
            return errorResponse(res, 'Booking not found', 404);
        }
        successResponse(res, booking, 'Booking status updated successfully');
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
};
exports.getAvailableTables = async (req, res) => {
    try {
        const bookings = await bookingService.getAvailableTables(req.body.Date, req.body.Time, req.body.GuestCount);
        successResponse(res, bookings, "Available tables retrieved successfully")
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
}
exports.getKitchenOrders = async (req, res) => {
    try {
        const bookings = await bookingService.getKitchenOrders();
        successResponse(res, bookings, "Kitchen orders retrieved successfully")
    } catch (error) {
        errorResponse(res, error.message, 500);
    }
}
