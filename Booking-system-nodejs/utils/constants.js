const constants = {};

constants.STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    CANCELLED: 'cancelled',
    COMPLETED: 'completed'
}
constants.CATEGORY = {
    APPETIZER: 'appetizer',
    MAIN_COURSE: 'main_course',
    DESSERT: 'dessert',
    BEVERAGE: 'beverage'
}
constants.TABLE_STATUS = {
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    RESERVED: 'reserved'
}

module.exports = constants;
