// ============================================
// Database Connection Pool
// Uses mysql2/promise for async/await support
// ============================================

const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool for better performance
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'smart_event_manager',
    waitForConnections: true,
    connectionLimit: 10,       // Max simultaneous connections
    queueLimit: 0              // Unlimited queued requests
});

// Test the connection on startup
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ MySQL Database connected successfully!');
        connection.release();
    } catch (error) {
        console.error('⚠️  Database connection failed:', error.message);
        console.error('   The server will still serve frontend pages.');
        console.error('   API routes requiring DB will return errors.');
        console.error('   → Run: mysql -u root -p < database.sql');
        console.error('   → Then update .env with your MySQL password and restart.');
    }
}

testConnection();

module.exports = pool;
