// ============================================
// Event Model - SQL queries for Events table
// Uses JOIN queries for venue & organizer info
// ============================================

const pool = require('../config/db');

const EventModel = {
    // Create a new event
    async create(title, description, event_date, venue_id, organizer_id) {
        const sql = 'INSERT INTO Events (title, description, event_date, venue_id, organizer_id) VALUES (?, ?, ?, ?, ?)';
        const [result] = await pool.execute(sql, [title, description, event_date, venue_id, organizer_id]);
        return result;
    },

    // Get all events with venue name and organizer name (JOIN query)
    async getAll() {
        const sql = `
            SELECT e.*, 
                   v.venue_name, v.location AS venue_location, v.capacity,
                   u.name AS organizer_name
            FROM Events e
            LEFT JOIN Venues v ON e.venue_id = v.venue_id
            LEFT JOIN Users u ON e.organizer_id = u.user_id
            ORDER BY e.event_date ASC
        `;
        const [rows] = await pool.execute(sql);
        return rows;
    },

    // Get single event by ID with venue & organizer details
    async getById(eventId) {
        const sql = `
            SELECT e.*, 
                   v.venue_name, v.location AS venue_location, v.capacity,
                   u.name AS organizer_name
            FROM Events e
            LEFT JOIN Venues v ON e.venue_id = v.venue_id
            LEFT JOIN Users u ON e.organizer_id = u.user_id
            WHERE e.event_id = ?
        `;
        const [rows] = await pool.execute(sql, [eventId]);
        return rows[0];
    },

    // Search events by title (with LIKE query)
    async search(keyword) {
        const sql = `
            SELECT e.*, 
                   v.venue_name, v.location AS venue_location,
                   u.name AS organizer_name
            FROM Events e
            LEFT JOIN Venues v ON e.venue_id = v.venue_id
            LEFT JOIN Users u ON e.organizer_id = u.user_id
            WHERE e.title LIKE ?
            ORDER BY e.event_date ASC
        `;
        const [rows] = await pool.execute(sql, [`%${keyword}%`]);
        return rows;
    },

    // Update an event
    async update(eventId, title, description, event_date, venue_id) {
        const sql = 'UPDATE Events SET title = ?, description = ?, event_date = ?, venue_id = ? WHERE event_id = ?';
        const [result] = await pool.execute(sql, [title, description, event_date, venue_id, eventId]);
        return result;
    },

    // Delete an event
    async delete(eventId) {
        const sql = 'DELETE FROM Events WHERE event_id = ?';
        const [result] = await pool.execute(sql, [eventId]);
        return result;
    },

    // Get events created by a specific organizer
    async getByOrganizer(organizerId) {
        const sql = `
            SELECT e.*, v.venue_name, v.location AS venue_location
            FROM Events e
            LEFT JOIN Venues v ON e.venue_id = v.venue_id
            WHERE e.organizer_id = ?
            ORDER BY e.event_date ASC
        `;
        const [rows] = await pool.execute(sql, [organizerId]);
        return rows;
    }
};

module.exports = EventModel;
