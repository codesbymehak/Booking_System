const Booking = require('../models/booking');
const constants = require('../utils/constants');
const Table = require('../models/table');

exports.getAllBookings = async () => {
    return await Booking.find()
        .populate('Customer')
        .populate('Table')
        .populate('Menu')
        .sort({ Date: 1 });
};

exports.createBooking = async (bookingData) => {
    const { Date, Time, GuestCount, Table: tableId, Menu, Customer, Status } = bookingData;
    const bookingExists = await Booking.findOne({
        Date: Date,
        Time: Time,
        Table: tableId,
        Status: { $ne: constants.STATUS.CANCELLED }
    });
    if (bookingExists) {
        throw new Error('Table is already booked for this slot')
    }
    const table = await Table.findById(tableId);
    if (!table) {
        throw new Error('Table not found')
    }
    if (table.Capacity < GuestCount) {
        throw new Error('Table capacity is less than guest count')
    }
    const newBooking = await Booking.create({
        Date,
        Time,
        GuestCount,
        Table: tableId,
        Menu,
        Customer,
        Status
    });

    if (!newBooking) {
        throw new Error('Booking failed')
    }
    return newBooking;
};

exports.updateBookingStatus = async (id, status) => {
    return await Booking.findByIdAndUpdate(id, { Status: status }, { new: true });
};

exports.getAvailableTables = async (date, time, guestCount) => {
    const bookings = await Booking.find({
        Date: date,
        Time: time,
        Status: { $ne: constants.STATUS.CANCELLED }
    });
    const bookedTableids = bookings.map(booking => booking.Table);
    const availableTables = await Table.find({
        _id: { $nin: bookedTableids },
        Capacity: { $gte: guestCount },
        Status: constants.TABLE_STATUS.AVAILABLE
    });
    return availableTables;

};
exports.getKitchenOrders = async () => {
    const startofDay = new Date();
    startofDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    return await Booking.find({
        Date: {
            $gte: startofDay,
            $lte: endOfDay
        },
        Status: constants.STATUS.CONFIRMED
    })
        .populate('Customer')
        .populate('Table')
        .populate('Menu')
        .sort({ Date: 1 });
}
