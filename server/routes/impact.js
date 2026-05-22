/**
 * Impact Routes
 * 
 * GET /api/impact - Get aggregated impact statistics
 */

const express = require('express');
const { getImpactStats } = require('../controllers/impactController');

const router = express.Router();

// Public: get platform-wide impact statistics
router.get('/', getImpactStats);

module.exports = router;
