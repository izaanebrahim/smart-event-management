// ============================================
// Feedback Routes
// ============================================

const express = require('express');
const router = express.Router();
const FeedbackController = require('../controllers/feedbackController');
const { authenticateToken } = require('../middleware/auth');

// Public: view feedback and average ratings
router.get('/event/:eventId', FeedbackController.getByEvent);
router.get('/event/:eventId/average', FeedbackController.getAverage);

// Protected: submit feedback, view own feedback
router.post('/', authenticateToken, FeedbackController.create);
router.get('/my', authenticateToken, FeedbackController.getMyFeedback);

module.exports = router;
