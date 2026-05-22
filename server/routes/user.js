/**
 * User Routes
 * 
 * GET /api/users/profile - Get logged-in user's profile
 * PUT /api/users/profile - Update logged-in user's profile
 */

const express = require('express');
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Private: get the logged-in user's profile
router.get('/profile', protect, getProfile);

// Private: update profile (with optional avatar upload)
router.put('/profile', protect, upload.single('avatar'), updateProfile);

module.exports = router;
