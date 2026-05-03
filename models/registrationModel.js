// ============================================
// Registration Model - SQL queries for Registrations
// Many-to-many: Users <-> Events
// ============================================

const pool = require('../config/db');

const RegistrationModel = {
    // Register a user for an event
    async create(user_id, event_id) {
        const sql = 'INSERT INTO Registrations (user_id, event_id) VALUES (?, ?)';
        const [result] = await pool.execute(sql, [user_id, event_id]);
        return result;
    },

    // Get all registrations for a specific user (JOIN with event & venue)
    async getByUser(userId) {
        const sql = `
            SELECT r.*, 
                   e.title AS event_title, e.event_date,
                   v.venue_name
            FROM Registrations r
            JOIN Events e ON r.event_id = e.event_id
            LEFT JOIN Venues v ON e.venue_id = v.venue_id
            WHERE r.user_id = ?
            ORDER BY r.registration_date DESC
        `;
        const [rows] = await pool.execute(sql, [userId]);
        return rows;
    },

    // Get all registrations for a specific event (JOIN with user info)
    async getByEvent(eventId) {
        const sql = `
            SELECT r.*, u.name AS user_name, u.email
            FROM Registrations r
            JOIN Users u ON r.user_id = u.user_id
            WHERE r.event_id = ?
            ORDER BY r.registration_date DESC
        `;
        const [rows] = await pool.execute(sql, [eventId]);
        return rows;
    },

    // Count total registrations for an event
    async countByEvent(eventId) {
        const sql = 'SELECT COUNT(*) AS total FROM Registrations WHERE event_id = ?';
        const [rows] = await pool.execute(sql, [eventId]);
        return rows[0].total;
    },

    // Check if a user is already registered for an event
    async checkExisting(userId, eventId) {
        const sql = 'SELECT * FROM Registrations WHERE user_id = ? AND event_id = ?';
        const [rows] = await pool.execute(sql, [userId, eventId]);
        return rows[0];
    },

    // Delete a registration
    async delete(registrationId) {
        const sql = 'DELETE FROM Registrations WHERE registration_id = ?';
        const [result] = await pool.execute(sql, [registrationId]);
        return result;
    }
};

module.exports = RegistrationModel;
