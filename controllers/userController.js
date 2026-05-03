// ============================================
// User Controller - Handles registration & login
// ============================================

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

const UserController = {
    // POST /api/users/register
    async register(req, res) {
        try {
            const { name, email, phone, password, role } = req.body;

            // Validate required fields
            if (!name || !email || !password) {
                return res.status(400).json({ error: 'Name, email, and password are required.' });
            }

            // Check if email already exists
            const existingUser = await UserModel.findByEmail(email);
            if (existingUser) {
                return res.status(409).json({ error: 'Email is already registered.' });
            }

            // Hash the password
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create user in database
            const result = await UserModel.create(
                name, email, phone || null,
                hashedPassword, role || 'Participant'
            );

            res.status(201).json({
                message: 'User registered successfully!',
                user_id: result.insertId
            });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ error: 'Server error during registration.' });
        }
    },

    // POST /api/users/login
    async login(req, res) {
        try {
            const { email, password } = req.body;

            // Validate required fields
            if (!email || !password) {
                return res.status(400).json({ error: 'Email and password are required.' });
            }

            // Find user by email
            const user = await UserModel.findByEmail(email);
            if (!user) {
                return res.status(401).json({ error: 'Invalid email or password.' });
            }

            // Compare password with hash
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid email or password.' });
            }

            // Generate JWT token
            const token = jwt.sign(
                { user_id: user.user_id, email: user.email, role: user.role },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                message: 'Login successful!',
                token,
                user: {
                    user_id: user.user_id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: 'Server error during login.' });
        }
    },

    // GET /api/users/profile
    async getProfile(req, res) {
        try {
            const user = await UserModel.findById(req.user.user_id);
            if (!user) {
                return res.status(404).json({ error: 'User not found.' });
            }
            res.json(user);
        } catch (error) {
            console.error('Profile error:', error);
            res.status(500).json({ error: 'Server error.' });
        }
    }
};

module.exports = UserController;
