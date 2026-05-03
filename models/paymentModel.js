// ============================================
// Payment Model - SQL queries for Payments table
// ============================================

const pool = require('../config/db');

const PaymentModel = {
    // Create a payment (auto-set status based on random simulation)
    async create(registration_id, amount, payment_method) {
        // Simulate payment: 90% chance of success
        const payment_status = Math.random() < 0.9 ? 'Completed' : 'Failed';
        const sql = 'INSERT INTO Payments (registration_id, amount, payment_method, payment_status) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(sql, [registration_id, amount, payment_method, payment_status]);
        return { ...result, payment_status };
    },

    // Get payment by registration ID
    async getByRegistration(registrationId) {
        const sql = `
            SELECT p.*, r.user_id, r.event_id,
                   e.title AS event_title, u.name AS user_name
            FROM Payments p
            JOIN Registrations r ON p.registration_id = r.registration_id
            JOIN Events e ON r.event_id = e.event_id
            JOIN Users u ON r.user_id = u.user_id
            WHERE p.registration_id = ?
        `;
        const [rows] = await pool.execute(sql, [registrationId]);
        return rows[0];
    },

    // Get all payments for a user
    async getByUser(userId) {
        const sql = `
            SELECT p.*, e.title AS event_title
            FROM Payments p
            JOIN Registrations r ON p.registration_id = r.registration_id
            JOIN Events e ON r.event_id = e.event_id
            WHERE r.user_id = ?
            ORDER BY p.payment_date DESC
        `;
        const [rows] = await pool.execute(sql, [userId]);
        return rows;
    },

    // Get all payments (admin/organizer view)
    async getAll() {
        const sql = `
            SELECT p.*, u.name AS user_name, e.title AS event_title
            FROM Payments p
            JOIN Registrations r ON p.registration_id = r.registration_id
            JOIN Users u ON r.user_id = u.user_id
            JOIN Events e ON r.event_id = e.event_id
            ORDER BY p.payment_date DESC
        `;
        const [rows] = await pool.execute(sql);
        return rows;
    }
};

module.exports = PaymentModel;
