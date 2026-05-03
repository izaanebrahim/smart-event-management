// ============================================
// Event Controller - CRUD + search for events
// ============================================

const EventModel = require('../models/eventModel');

const EventController = {
    // POST /api/events
    async create(req, res) {
        try {
            const { title, description, event_date, venue_id } = req.body;

            if (!title || !event_date || !venue_id) {
                return res.status(400).json({ error: 'Title, event date, and venue are required.' });
            }

            // organizer_id comes from authenticated user
            const organizer_id = req.user.user_id;
            const result = await EventModel.create(title, description, event_date, venue_id, organizer_id);

            res.status(201).json({
                message: 'Event created successfully!',
                event_id: result.insertId
            });
        } catch (error) {
            console.error('Create event error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/events  (supports ?search=keyword)
    async getAll(req, res) {
        try {
            const { search } = req.query;
            let events;

            if (search) {
                events = await EventModel.search(search);
            } else {
                events = await EventModel.getAll();
            }

            res.json(events);
        } catch (error) {
            console.error('Get events error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/events/:id
    async getById(req, res) {
        try {
            const event = await EventModel.getById(req.params.id);
            if (!event) {
                return res.status(404).json({ error: 'Event not found.' });
            }
            res.json(event);
        } catch (error) {
            console.error('Get event error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // PUT /api/events/:id
    async update(req, res) {
        try {
            const { title, description, event_date, venue_id } = req.body;
            await EventModel.update(req.params.id, title, description, event_date, venue_id);
            res.json({ message: 'Event updated successfully!' });
        } catch (error) {
            console.error('Update event error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // DELETE /api/events/:id
    async delete(req, res) {
        try {
            await EventModel.delete(req.params.id);
            res.json({ message: 'Event deleted successfully!' });
        } catch (error) {
            console.error('Delete event error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/events/organizer/mine
    async getMyEvents(req, res) {
        try {
            const events = await EventModel.getByOrganizer(req.user.user_id);
            res.json(events);
        } catch (error) {
            console.error('Get my events error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = EventController;
