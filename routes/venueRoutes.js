// ============================================
// Venue Routes
// ============================================

const express = require('express');
const router = express.Router();
const VenueController = require('../controllers/venueController');
const { authenticateToken, requireOrganizer } = require('../middleware/auth');

// Public: view venues
router.get('/', VenueController.getAll);
router.get('/:id', VenueController.getById);

// Protected: only organizers can create/update/delete
router.post('/', authenticateToken, requireOrganizer, VenueController.create);
router.put('/:id', authenticateToken, requireOrganizer, VenueController.update);
router.delete('/:id', authenticateToken, requireOrganizer, VenueController.delete);

module.exports = router;
