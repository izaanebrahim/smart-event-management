// ============================================
// User Model - SQL queries for Users table
// ============================================

const pool = require('../config/db');

const UserModel = {
    // Create a new user
    async create(name, email, phone, password, role) {
        const sql = 'INSERT INTO Users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)';
        const [result] = await pool.execute(sql, [name, email, phone, password, role]);
        return result;
    },

    // Find user by email (for login)
    async findByEmail(email) {
        const sql = 'SELECT * FROM Users WHERE email = ?';
        const [rows] = await pool.execute(sql, [email]);
        return rows[0]; // Return single user or undefined
    },

    // Find user by ID
    async findById(userId) {
        const sql = 'SELECT user_id, name, email, phone, role, created_at FROM Users WHERE user_id = ?';
        const [rows] = await pool.execute(sql, [userId]);
        return rows[0];
    },

    // Get all users
    async getAll() {
        const sql = 'SELECT user_id, name, email, phone, role, created_at FROM Users';
        const [rows] = await pool.execute(sql);
        return rows;
    }
};

module.exports = UserModel;
