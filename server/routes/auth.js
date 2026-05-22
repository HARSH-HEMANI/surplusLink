/**
 * Auth Routes
 * 
 * POST /api/auth/register - Register a new user
 * POST /api/auth/login    - Login and get JWT token
 * GET  /api/auth/me       - Get current logged-in user
 */

const express = require('express');
const { body } = require('express-validator');
const { register, login, getMe, forgotPassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route POST /api/auth/register
router.post(
  '/register',
  [
    body('name', 'Name is required').notEmpty(),
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
    body('role', 'Role must be either donor or ngo').isIn(['donor', 'ngo'])
  ],
  register
);

// @route POST /api/auth/login
router.post(
  '/login',
  [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password is required').notEmpty()
  ],
  login
);

// @route GET /api/auth/me (protected)
router.get('/me', protect, getMe);

// @route POST /api/auth/forgot-password
router.post(
  '/forgot-password',
  [
    body('email', 'Please include a valid email').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 })
  ],
  forgotPassword
);

module.exports = router;
