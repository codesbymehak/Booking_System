const Menu = require('../models/menu');

exports.getAllMenuItems = async (category) => {
    const query = {};
    if (category) {
        query.Category = category;
    }
    return await Menu.find(query);
};

exports.addMenuItem = async (itemData) => {
    return await Menu.create(itemData);
};
