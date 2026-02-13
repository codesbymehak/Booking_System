const Table = require('../models/table');

exports.getAllTables = async () => {
    return await Table.find().sort({ TableNumber: 1 });
};

exports.updateTable = async (id, payload) => {
    const table = await Table.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true
    });
    if (!table) {
        throw new Error("Table not found");
    }
    return table;
};

