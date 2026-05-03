// ============================================
// Venue Model - SQL queries for Venues table
// ============================================

const pool = require('../config/db');

const VenueModel = {
    // Create a new venue
    async create(venue_name, location, capacity) {
        const sql = 'INSERT INTO Venues (venue_name, location, capacity) VALUES (?, ?, ?)';
        const [result] = await pool.execute(sql, [venue_name, location, capacity]);
        return result;
    },

    // Get all venues
    async getAll() {
        const sql = 'SELECT * FROM Venues ORDER BY created_at DESC';
        const [rows] = await pool.execute(sql);
        return rows;
    },

    // Get venue by ID
    async getById(venueId) {
        const sql = 'SELECT * FROM Venues WHERE venue_id = ?';
        const [rows] = await pool.execute(sql, [venueId]);
        return rows[0];
    },

    // Update a venue
    async update(venueId, venue_name, location, capacity) {
        const sql = 'UPDATE Venues SET venue_name = ?, location = ?, capacity = ? WHERE venue_id = ?';
        const [result] = await pool.execute(sql, [venue_name, location, capacity, venueId]);
        return result;
    },

    // Delete a venue
    async delete(venueId) {
        const sql = 'DELETE FROM Venues WHERE venue_id = ?';
        const [result] = await pool.execute(sql, [venueId]);
        return result;
    }
};

module.exports = VenueModel;
