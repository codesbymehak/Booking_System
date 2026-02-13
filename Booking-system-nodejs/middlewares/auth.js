const joi = require('joi');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token) {
        return res.status(401).json({ message: 'Not authorized to access this route' })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        if (!req.user) {
            return res.status(401).json({ message: 'Not authorized to access this route' })
        }
        next();
    } catch (error) {
        res.status(401).json({ message: 'Not authorized to access this route' })
    }
}
const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to access this route' })
    }
    next();
}

const isChef = (req, res, next) => {
    if (req.user.role !== 'chef') {
        return res.status(401).json({ message: 'Not authorized to access this route' })
    }
    next();
}
module.exports = { protect, isAdmin, isChef };

