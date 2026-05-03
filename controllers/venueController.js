// ============================================
// Venue Controller - CRUD for venues
// ============================================

const VenueModel = require('../models/venueModel');

const VenueController = {
    // POST /api/venues
    async create(req, res) {
        try {
            const { venue_name, location, capacity } = req.body;

            if (!venue_name || !location || !capacity) {
                return res.status(400).json({ error: 'Venue name, location, and capacity are required.' });
            }

            const result = await VenueModel.create(venue_name, location, parseInt(capacity));
            res.status(201).json({
                message: 'Venue created successfully!',
                venue_id: result.insertId
            });
        } catch (error) {
            console.error('Create venue error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/venues
    async getAll(req, res) {
        try {
            const venues = await VenueModel.getAll();
            res.json(venues);
        } catch (error) {
            console.error('Get venues error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/venues/:id
    async getById(req, res) {
        try {
            const venue = await VenueModel.getById(req.params.id);
            if (!venue) {
                return res.status(404).json({ error: 'Venue not found.' });
            }
            res.json(venue);
        } catch (error) {
            console.error('Get venue error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // PUT /api/venues/:id
    async update(req, res) {
        try {
            const { venue_name, location, capacity } = req.body;
            await VenueModel.update(req.params.id, venue_name, location, parseInt(capacity));
            res.json({ message: 'Venue updated successfully!' });
        } catch (error) {
            console.error('Update venue error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // DELETE /api/venues/:id
    async delete(req, res) {
        try {
            await VenueModel.delete(req.params.id);
            res.json({ message: 'Venue deleted successfully!' });
        } catch (error) {
            console.error('Delete venue error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = VenueController;
