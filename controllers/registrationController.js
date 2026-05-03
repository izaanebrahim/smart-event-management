// ============================================
// Registration Controller - Event registrations
// ============================================

const RegistrationModel = require('../models/registrationModel');

const RegistrationController = {
    // POST /api/registrations
    async register(req, res) {
        try {
            const { event_id } = req.body;
            const user_id = req.user.user_id;

            if (!event_id) {
                return res.status(400).json({ error: 'Event ID is required.' });
            }

            // Check for duplicate registration
            const existing = await RegistrationModel.checkExisting(user_id, event_id);
            if (existing) {
                return res.status(409).json({ error: 'You are already registered for this event.' });
            }

            const result = await RegistrationModel.create(user_id, event_id);
            res.status(201).json({
                message: 'Registered for event successfully!',
                registration_id: result.insertId
            });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/registrations/my
    async getMyRegistrations(req, res) {
        try {
            const registrations = await RegistrationModel.getByUser(req.user.user_id);
            res.json(registrations);
        } catch (error) {
            console.error('Get registrations error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/registrations/event/:eventId
    async getByEvent(req, res) {
        try {
            const registrations = await RegistrationModel.getByEvent(req.params.eventId);
            res.json(registrations);
        } catch (error) {
            console.error('Get event registrations error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/registrations/event/:eventId/count
    async getCount(req, res) {
        try {
            const total = await RegistrationModel.countByEvent(req.params.eventId);
            res.json({ event_id: req.params.eventId, total_registrations: total });
        } catch (error) {
            console.error('Count error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // DELETE /api/registrations/:id
    async cancel(req, res) {
        try {
            await RegistrationModel.delete(req.params.id);
            res.json({ message: 'Registration cancelled.' });
        } catch (error) {
            console.error('Cancel registration error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = RegistrationController;
