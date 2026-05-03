// ============================================
// JWT Authentication Middleware
// Verifies token and attaches user to request
// ============================================

const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

// Middleware: Verify JWT token from Authorization header
function authenticateToken(req, res, next) {
    // Get token from "Bearer <token>" header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        // Verify and decode the token
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // { user_id, email, role }
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Invalid or expired token.' });
    }
}

// Middleware: Check if user is an Organizer
function requireOrganizer(req, res, next) {
    if (req.user.role !== 'Organizer') {
        return res.status(403).json({ error: 'Access denied. Organizers only.' });
    }
    next();
}

module.exports = { authenticateToken, requireOrganizer };
