const express = require('express');
const User = require('../models/user');
const Store = require('../models/store');
const Rating = require('../models/rating');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Apply auth and role check to all routes
router.use(authenticateToken);
router.use(requireRole(['admin']));

// Dashboard
router.get('/dashboard', async (req, res) => {
    try {
        const userCount = await User.count();
        const storeCount = await Store.count();
        const ratingCount = await Rating.count();
        res.json({ userCount, storeCount, ratingCount });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add user
router.post('/users', async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;
        const user = await User.create({ name, email, password, address, role });
        res.status(201).json({ message: 'User created', user });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// List users
router.get('/users', async (req, res) => {
    try {
        const filters = req.query;
        const users = await User.getAll(filters);
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Add store
router.post('/stores', async (req, res) => {
    try {
        const { name, email, address, owner_id } = req.body;
        const store = await Store.create({ name, email, address, owner_id });
        res.status(201).json({ message: 'Store created', store });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// List stores
router.get('/stores', async (req, res) => {
    try {
        const filters = req.query;
        const stores = await Store.getAll(filters);
        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
