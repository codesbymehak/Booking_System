const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    Email: {
        type: String,
        required: true,
        unique: true
    },
    Contact: {
        type: String,
        required: true,
        unique: true
    },
    Address: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Customer', customerSchema);