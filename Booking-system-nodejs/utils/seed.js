const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/user');
const Table = require('../models/table');
const Menu = require('../models/menu');
const { CATEGORY, TABLE_STATUS } = require('./constants');

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Table.deleteMany();
        await Menu.deleteMany();
        console.log('Data destroyed...');

        // 1. Seed Users (Admin, Waiter, Chef)
        const users = [
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'Password123!',
                role: 'admin'
            },
            {
                name: 'John Waiter',
                email: 'waiter@example.com',
                password: 'Password123!',
                role: 'waiter'
            },
            {
                name: 'Sherry Chef',
                email: 'chef@example.com',
                password: 'Password123!',
                role: 'chef'
            }
        ];

        await User.create(users);
        console.log('Users seeded...');

        // 2. Seed Tables
        const tables = [];
        for (let i = 1; i <= 10; i++) {
            tables.push({
                TableNumber: `T${i}`,
                Capacity: i % 2 === 0 ? 4 : 2, // Even tables have 4 seats, odd have 2
                Status: TABLE_STATUS.AVAILABLE
            });
        }

        await Table.create(tables);
        console.log('Tables seeded...');

        // 3. Seed Menu (Food & Drinks)
        const menuItems = [
            // Appetizers
            {
                Name: 'Bruschetta',
                Description: 'Grilled bread rubbed with garlic and topped with olive oil and salt.',
                Price: 8,
                Category: CATEGORY.APPETIZER
            },
            {
                Name: 'Calamari',
                Description: 'Fried squid served with lemon and marinara sauce.',
                Price: 12,
                Category: CATEGORY.APPETIZER
            },
            // Main Course
            {
                Name: 'Margherita Pizza',
                Description: 'Tomato, mozzarella, and fresh basil.',
                Price: 15,
                Category: CATEGORY.MAIN_COURSE
            },
            {
                Name: 'Grilled Salmon',
                Description: 'Fresh salmon fillet grilled to perfection with asparagus.',
                Price: 22,
                Category: CATEGORY.MAIN_COURSE
            },
            {
                Name: 'Pasta Carbonara',
                Description: 'Spaghetti with cured pork, hard cheese, egg, and black pepper.',
                Price: 18,
                Category: CATEGORY.MAIN_COURSE
            },
            // Desserts
            {
                Name: 'Tiramisu',
                Description: 'Coffee-flavoured Italian dessert.',
                Price: 9,
                Category: CATEGORY.DESSERT
            },
            // Beverages
            {
                Name: 'Red Wine',
                Description: 'House red wine, glass.',
                Price: 10,
                Category: CATEGORY.BEVERAGE
            },
            {
                Name: 'Coca Cola',
                Description: 'Chilled can of Coke.',
                Price: 3,
                Category: CATEGORY.BEVERAGE
            },
            {
                Name: 'Mineral Water',
                Description: 'Sparkling or still water.',
                Price: 2,
                Category: CATEGORY.BEVERAGE
            }
        ];

        await Menu.create(menuItems);
        console.log('Menu items seeded...');

        console.log('Data Imported!');
        process.exit();
    } catch (err) {
        console.error(`${err}`);
        process.exit(1);
    }
};

seedData();
