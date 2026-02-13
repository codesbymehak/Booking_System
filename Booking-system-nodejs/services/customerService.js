const Customer = require('../models/customer');

exports.getAllCustomers = async () => {
    return await Customer.find().sort({ createdAt: -1 });
};

