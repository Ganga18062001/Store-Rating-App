const express = require('express');
const Store = require('../models/store');
const Rating = require('../models/rating');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Apply auth and role check to all routes
router.use(authenticateToken);
router.use(requireRole(['store_owner']));

// View ratings for their store
router.get('/ratings', async (req, res) => {
    try {
        // Find store owned by this user
        const stores = await Store.getAll({ owner_id: req.user.id });
        if (stores.length === 0) {
            return res.status(404).json({ message: 'No store found for this owner' });
        }
        const store = stores[0];
        const ratings = await Rating.getAllForStore(store.id);
        const avgRating = await Store.getAverageRating(store.id);
        res.json({ store, ratings, avgRating });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
