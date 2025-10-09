const pool = require('./db');

class Rating {
    static async create({ user_id, store_id, rating }) {
        const query = `
            INSERT INTO ratings (user_id, store_id, rating)
            VALUES ($1, $2, $3)
            ON CONFLICT (user_id, store_id) DO UPDATE SET rating = EXCLUDED.rating, created_at = CURRENT_TIMESTAMP
            RETURNING id, user_id, store_id, rating, created_at
        `;
        const values = [user_id, store_id, rating];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async findByUserAndStore(user_id, store_id) {
        const query = 'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2';
        const result = await pool.query(query, [user_id, store_id]);
        return result.rows[0];
    }

    static async getAllForStore(store_id) {
        const query = `
            SELECT r.*, u.name as user_name
            FROM ratings r
            JOIN users u ON r.user_id = u.id
            WHERE r.store_id = $1
            ORDER BY r.created_at DESC
        `;
        const result = await pool.query(query, [store_id]);
        return result.rows;
    }

    static async count() {
        const query = 'SELECT COUNT(*) FROM ratings';
        const result = await pool.query(query);
        return parseInt(result.rows[0].count);
    }
}

module.exports = Rating;
