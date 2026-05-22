/**
 * SurplusLink Server Entry Point
 * 
 * Initializes Express, connects to MongoDB, mounts all API routes,
 * and starts listening on the configured port.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');

// Import route modules
const authRoutes = require('./routes/auth');
const surplusRoutes = require('./routes/surplus');
const requestRoutes = require('./routes/request');
const userRoutes = require('./routes/user');
const impactRoutes = require('./routes/impact');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// ──────────────────────────────────────────────
// Middleware
// ──────────────────────────────────────────────

// Enable CORS for the React dev server
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files as static assets
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ──────────────────────────────────────────────
// API Routes
// ──────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/surplus', surplusRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/users', userRoutes);
app.use('/api/impact', impactRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SurplusLink API is running' });
});

// ──────────────────────────────────────────────
// Error Handling
// ──────────────────────────────────────────────

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// ──────────────────────────────────────────────
// Start Server
// ──────────────────────────────────────────────

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 SurplusLink server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});
