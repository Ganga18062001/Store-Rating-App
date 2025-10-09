const express = require('express');
const User = require('../models/user');
const Store = require('../models/store');
const Rating = require('../models/rating');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Apply auth and role check to all routes
router.use(authenticateToken);
router.use(requireRole(['normal']));

// View stores
router.get('/stores', async (req, res) => {
    try {
        const filters = req.query;
        const stores = await Store.getAll(filters);
        // Add user's rating for each store
        for (let store of stores) {
            const rating = await Rating.findByUserAndStore(req.user.id, store.id);
            store.user_rating = rating ? rating.rating : null;
        }
        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Submit or modify rating
router.post('/ratings', async (req, res) => {
    try {
        const { store_id, rating } = req.body;
        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be 1-5' });
        }
        const newRating = await Rating.create({ user_id: req.user.id, store_id, rating });
        res.json({ message: 'Rating submitted', rating: newRating });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
