const User = require('../models/user');
const Booking = require('../models/booking');
const Table = require('../models/table');
const Customer = require('../models/customer');
const { TABLE_STATUS } = require('../utils/constants');

exports.getDashboardStats = async () => {
    try {
        // 1. User Stats
        const totalUsers = await User.countDocuments();
        const usersByRole = await User.aggregate([
            { $group: { _id: '$role', count: { $sum: 1 } } }
        ]);

        // 2. Booking Stats
        const totalBookings = await Booking.countDocuments();

        // Count bookings for today
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const bookingsToday = await Booking.countDocuments({
            Date: { $gte: startOfDay, $lte: endOfDay }
        });

        // 3. Customer Stats
        const totalCustomers = await Customer.countDocuments();

        // 4. Table Stats
        const totalTables = await Table.countDocuments();
        const tablesFree = await Table.countDocuments({ Status: TABLE_STATUS.AVAILABLE });
        const tablesOccupied = await Table.countDocuments({ Status: TABLE_STATUS.OCCUPIED });
        const seatsAvailable = await Table.aggregate([
            { $match: { Status: TABLE_STATUS.AVAILABLE } },
            { $group: { _id: null, totalSeats: { $sum: '$Capacity' } } }
        ]);
        const numberOfSeatsAvailable = seatsAvailable[0]?.totalSeats || 0;

        // Current customers sitting (approx based on occupied tables or checked-in bookings? 
        // For now, let's use sum of capacity of occupied tables as a proxy, 
        // or just count bookings with status 'seated' if we had that status.
        // User asked "no of customers sitting right now".
        // Maybe occupied tables capacity sum is a decent upper bound, 
        // or sum of GuestCount from Bookings where status is 'seated'/'active'.
        // But Table model just has Status='occupied'. 
        // Let's assume for now occupied tables represent customers sitting.
        // Or specific logic: sum of capacity of occupied tables.

        const customersSitting = await Table.aggregate([
            { $match: { Status: TABLE_STATUS.OCCUPIED } },
            { $group: { _id: null, totalSeats: { $sum: '$Capacity' } } }
        ]);
        const numberOfCustomersSitting = customersSitting[0]?.totalSeats || 0;

        return {
            users: {
                total: totalUsers,
                byRole: usersByRole.reduce((acc, curr) => ({ ...acc, [curr._id]: curr.count }), {})
            },
            bookings: {
                total: totalBookings,
                today: bookingsToday
            },
            customers: {
                total: totalCustomers
            },
            tables: {
                total: totalTables,
                free: tablesFree,
                occupied: tablesOccupied,
                seatsAvailable: numberOfSeatsAvailable,
                customersSitting: numberOfCustomersSitting
            }
        };

    } catch (error) {
        throw error;
    }
};
