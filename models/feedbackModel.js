// ============================================
// Feedback Model - SQL queries for Feedback table
// ============================================

const pool = require('../config/db');

const FeedbackModel = {
    // Submit feedback (rating + comments)
    async create(user_id, event_id, rating, comments) {
        const sql = 'INSERT INTO Feedback (user_id, event_id, rating, comments) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(sql, [user_id, event_id, rating, comments]);
        return result;
    },

    // Get all feedback for an event (JOIN with user name)
    async getByEvent(eventId) {
        const sql = `
            SELECT f.*, u.name AS user_name
            FROM Feedback f
            JOIN Users u ON f.user_id = u.user_id
            WHERE f.event_id = ?
            ORDER BY f.created_at DESC
        `;
        const [rows] = await pool.execute(sql, [eventId]);
        return rows;
    },

    // Get average rating for an event
    async getAverageRating(eventId) {
        const sql = `
            SELECT AVG(rating) AS avg_rating, COUNT(*) AS total_reviews
            FROM Feedback
            WHERE event_id = ?
        `;
        const [rows] = await pool.execute(sql, [eventId]);
        return rows[0];
    },

    // Get feedback by a specific user
    async getByUser(userId) {
        const sql = `
            SELECT f.*, e.title AS event_title
            FROM Feedback f
            JOIN Events e ON f.event_id = e.event_id
            WHERE f.user_id = ?
            ORDER BY f.created_at DESC
        `;
        const [rows] = await pool.execute(sql, [userId]);
        return rows;
    },

    // Check if user already submitted feedback for an event
    async checkExisting(userId, eventId) {
        const sql = 'SELECT * FROM Feedback WHERE user_id = ? AND event_id = ?';
        const [rows] = await pool.execute(sql, [userId, eventId]);
        return rows[0];
    }
};

module.exports = FeedbackModel;
