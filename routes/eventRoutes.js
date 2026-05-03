// ============================================
// Event Routes
// ============================================

const express = require('express');
const router = express.Router();
const EventController = require('../controllers/eventController');
const { authenticateToken, requireOrganizer } = require('../middleware/auth');

// Public: view and search events
router.get('/', EventController.getAll);
router.get('/:id', EventController.getById);

// Protected: organizers only
router.post('/', authenticateToken, requireOrganizer, EventController.create);
router.put('/:id', authenticateToken, requireOrganizer, EventController.update);
router.delete('/:id', authenticateToken, requireOrganizer, EventController.delete);
router.get('/organizer/mine', authenticateToken, requireOrganizer, EventController.getMyEvents);

module.exports = router;
