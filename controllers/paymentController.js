// ============================================
// Payment Controller - Handle payments
// ============================================

const PaymentModel = require('../models/paymentModel');

const PaymentController = {
    // POST /api/payments
    async create(req, res) {
        try {
            const { registration_id, amount, payment_method } = req.body;

            if (!registration_id || !amount || !payment_method) {
                return res.status(400).json({
                    error: 'Registration ID, amount, and payment method are required.'
                });
            }

            const result = await PaymentModel.create(registration_id, parseFloat(amount), payment_method);
            res.status(201).json({
                message: `Payment ${result.payment_status}!`,
                payment_id: result.insertId,
                payment_status: result.payment_status
            });
        } catch (error) {
            console.error('Payment error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/payments/registration/:registrationId
    async getByRegistration(req, res) {
        try {
            const payment = await PaymentModel.getByRegistration(req.params.registrationId);
            if (!payment) {
                return res.status(404).json({ error: 'No payment found.' });
            }
            res.json(payment);
        } catch (error) {
            console.error('Get payment error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/payments/my
    async getMyPayments(req, res) {
        try {
            const payments = await PaymentModel.getByUser(req.user.user_id);
            res.json(payments);
        } catch (error) {
            console.error('Get payments error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    },

    // GET /api/payments
    async getAll(req, res) {
        try {
            const payments = await PaymentModel.getAll();
            res.json(payments);
        } catch (error) {
            console.error('Get all payments error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = PaymentController;
