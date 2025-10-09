const pool = require('./db');
const bcrypt = require('bcryptjs');

class User {
    static async create({ name, email, password, address, role }) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = `
            INSERT INTO users (name, email, password, address, role)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, name, email, address, role, created_at
        `;
        const values = [name, email, hashedPassword, address, role];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = $1';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }

    static async findById(id) {
        const query = 'SELECT id, name, email, address, role, created_at FROM users WHERE id = $1';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async updatePassword(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const query = 'UPDATE users SET password = $1 WHERE id = $2';
        await pool.query(query, [hashedPassword, id]);
    }

    static async getAll(filters = {}) {
        let query = 'SELECT id, name, email, address, role FROM users';
        const values = [];
        const conditions = [];

        if (filters.name) {
            conditions.push(`name ILIKE $${values.length + 1}`);
            values.push(`%${filters.name}%`);
        }
        if (filters.email) {
            conditions.push(`email ILIKE $${values.length + 1}`);
            values.push(`%${filters.email}%`);
        }
        if (filters.address) {
            conditions.push(`address ILIKE $${values.length + 1}`);
            values.push(`%${filters.address}%`);
        }
        if (filters.role) {
            conditions.push(`role = $${values.length + 1}`);
            values.push(filters.role);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY name ASC';

        const result = await pool.query(query, values);
        return result.rows;
    }

    static async count() {
        const query = 'SELECT COUNT(*) FROM users';
        const result = await pool.query(query);
        return parseInt(result.rows[0].count);
    }

    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = User;
