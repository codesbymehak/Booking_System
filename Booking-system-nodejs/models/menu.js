const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    Description: {
        type: String,
        required: true
    },
    Price: {
        type: Number,
        required: true
    },
    Category: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Menu', menuSchema);