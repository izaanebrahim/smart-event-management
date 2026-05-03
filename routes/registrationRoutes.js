// ============================================
// Registration Routes
// ============================================

const express = require('express');
const router = express.Router();
const RegistrationController = require('../controllers/registrationController');
const { authenticateToken } = require('../middleware/auth');

// All registration routes require authentication
router.post('/', authenticateToken, RegistrationController.register);
router.get('/my', authenticateToken, RegistrationController.getMyRegistrations);
router.get('/event/:eventId', authenticateToken, RegistrationController.getByEvent);
router.get('/event/:eventId/count', RegistrationController.getCount);
router.delete('/:id', authenticateToken, RegistrationController.cancel);

module.exports = router;
