const pool = require('./db');

class Store {
    static async create({ name, email, address, owner_id }) {
        const query = `
            INSERT INTO stores (name, email, address, owner_id)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, address, owner_id, created_at
        `;
        const values = [name, email, address, owner_id];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async findById(id) {
        const query = `
            SELECT s.*, u.name as owner_name
            FROM stores s
            LEFT JOIN users u ON s.owner_id = u.id
            WHERE s.id = $1
        `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async getAll(filters = {}) {
        let query = `
            SELECT s.id, s.name, s.email, s.address,
                   AVG(r.rating) as rating,
                   u.name as owner_name
            FROM stores s
            LEFT JOIN ratings r ON s.id = r.store_id
            LEFT JOIN users u ON s.owner_id = u.id
        `;
        const values = [];
        const conditions = [];

        if (filters.name) {
            conditions.push(`s.name ILIKE $${values.length + 1}`);
            values.push(`%${filters.name}%`);
        }
        if (filters.email) {
            conditions.push(`s.email ILIKE $${values.length + 1}`);
            values.push(`%${filters.email}%`);
        }
        if (filters.address) {
            conditions.push(`s.address ILIKE $${values.length + 1}`);
            values.push(`%${filters.address}%`);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' GROUP BY s.id, u.name ORDER BY s.name ASC';

        const result = await pool.query(query, values);
        return result.rows;
    }

    static async count() {
        const query = 'SELECT COUNT(*) FROM stores';
        const result = await pool.query(query);
        return parseInt(result.rows[0].count);
    }

    static async getAverageRating(storeId) {
        const query = 'SELECT AVG(rating) as avg_rating FROM ratings WHERE store_id = $1';
        const result = await pool.query(query, [storeId]);
        return result.rows[0].avg_rating;
    }
}

module.exports = Store;
