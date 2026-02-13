const mongoose = require('mongoose');
const { TABLE_STATUS } = require('../utils/constants');
const tableSchema = new mongoose.Schema({
    TableNumber: {
        type: String,
        required: true,
        unique: true,
    },
    Capacity: {
        type: Number,
        required: true
    },
    Status: {
        type: String,
        required: true,
        enum: [TABLE_STATUS.AVAILABLE, TABLE_STATUS.OCCUPIED, TABLE_STATUS.RESERVED, TABLE_STATUS.BROKEN],
        default: TABLE_STATUS.AVAILABLE
    }
});

module.exports = mongoose.model('Table', tableSchema);