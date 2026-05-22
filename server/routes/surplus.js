/**
 * Surplus Routes
 * 
 * GET    /api/surplus       - Browse all available surplus items (with filters)
 * GET    /api/surplus/my    - Get donor's own listings
 * GET    /api/surplus/:id   - Get surplus item details
 * POST   /api/surplus       - Create new surplus listing (donor only)
 * PUT    /api/surplus/:id   - Update surplus listing (donor only)
 * DELETE /api/surplus/:id   - Delete surplus listing (donor only)
 */

const express = require('express');
const {
  getSurplusList,
  getMySurplus,
  getSurplusById,
  createSurplus,
  updateSurplus,
  deleteSurplus
} = require('../controllers/surplusController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Public: browse available surplus items
router.get('/', getSurplusList);

// Private: get the logged-in donor's own surplus listings
router.get('/my', protect, authorize('donor'), getMySurplus);

// Public: get a single surplus item by ID
router.get('/:id', getSurplusById);

// Private (Donor): create a new surplus listing with up to 5 images
router.post('/', protect, authorize('donor'), upload.array('images', 5), createSurplus);

// Private (Donor): update a surplus listing
router.put('/:id', protect, authorize('donor'), updateSurplus);

// Private (Donor): delete a surplus listing
router.delete('/:id', protect, authorize('donor'), deleteSurplus);

module.exports = router;
