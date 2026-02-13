const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    Customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    Table: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Table',
        required: true
    },
    Menu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Menu',
        required: true
    },
    Date: {
        type: Date,
        required: true
    },
    Time: {
        type: String,
        required: true
    },
    Status: {
        type: String,
        required: true
    },
    GuestCount: {
        type: Number,
        required: true
    },
    SpecialRequests: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Booking', bookingSchema);
