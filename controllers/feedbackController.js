// ============================================
// Feedback Controller - Ratings and comments
// ============================================

const FeedbackModel = require('../models/feedbackModel');

const FeedbackController = {
    // POST /api/feedback
    async create(req, res) {
        try {
            const { event_id, rating, comments } = req.body;
            const user_id = req.user.user_id;

            if (!event_id || !rating) {
                return res.status(400).json({ error: 'Event ID and rating are required.' });
            }

            // Validate rating range
            if (rating < 1 || rating > 5) {
                return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
            }

            // Check if already submitted
            const existing = await FeedbackModel.checkExisting(user_id, event_id);
            if (existing) {
                return res.status(409).json({ error: 'You have already submitted feedback for this event.' });
            }

            const result = await FeedbackModel.create(user_id, event_id, parseInt(rating), comments || '');
            res.status(201).json({
                message: 'Feedback submitted successfully!',
                feedback_id: result.insertId
            });
        } catch (error) {
            console.error('Feedback error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/feedback/event/:eventId
    async getByEvent(req, res) {
        try {
            const feedback = await FeedbackModel.getByEvent(req.params.eventId);
            res.json(feedback);
        } catch (error) {
            console.error('Get feedback error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/feedback/event/:eventId/average
    async getAverage(req, res) {
        try {
            const result = await FeedbackModel.getAverageRating(req.params.eventId);
            res.json({
                event_id: req.params.eventId,
                avg_rating: result.avg_rating ? parseFloat(result.avg_rating).toFixed(1) : null,
                total_reviews: result.total_reviews
            });
        } catch (error) {
            console.error('Average rating error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/feedback/my
    async getMyFeedback(req, res) {
        try {
            const feedback = await FeedbackModel.getByUser(req.user.user_id);
            res.json(feedback);
        } catch (error) {
            console.error('Get my feedback error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = FeedbackController;
