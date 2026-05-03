// ============================================
// Payment Routes
// ============================================

const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/paymentController');
const { authenticateToken } = require('../middleware/auth');

// All payment routes require authentication
router.post('/', authenticateToken, PaymentController.create);
router.get('/my', authenticateToken, PaymentController.getMyPayments);
router.get('/registration/:registrationId', authenticateToken, PaymentController.getByRegistration);
router.get('/', authenticateToken, PaymentController.getAll);

module.exports = router;
