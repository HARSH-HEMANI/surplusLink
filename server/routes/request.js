/**
 * Request Routes
 * 
 * POST /api/requests                    - NGO claims a surplus item
 * GET  /api/requests/my                 - Get current user's requests
 * PUT  /api/requests/:id                - Update request status
 * GET  /api/requests/surplus/:surplusId - Get requests for a specific surplus
 */

const express = require('express');
const {
  createRequest,
  getMyRequests,
  updateRequest,
  getRequestsForSurplus
} = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Private (NGO): create a new request to claim surplus
router.post('/', protect, authorize('ngo'), createRequest);

// Private: get the logged-in user's requests (role-aware)
router.get('/my', protect, getMyRequests);

// Private: update request status (approve/reject/complete)
router.put('/:id', protect, updateRequest);

// Private (Donor): get all requests for a specific surplus item
router.get('/surplus/:surplusId', protect, authorize('donor'), getRequestsForSurplus);

module.exports = router;
