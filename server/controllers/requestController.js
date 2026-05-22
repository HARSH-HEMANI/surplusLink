/**
 * Request Controller
 * 
 * Handles NGO requests to claim surplus food items.
 * Manages the lifecycle: create request → approve/reject → complete.
 */

const Request = require('../models/Request');
const Surplus = require('../models/Surplus');

/**
 * @route   POST /api/requests
 * @desc    NGO creates a request to claim a surplus item
 * @access  Private (NGO only)
 */
const createRequest = async (req, res) => {
  try {
    const { surplusId, message, pickupTime } = req.body;

    // Verify the surplus item exists and is available
    const surplus = await Surplus.findById(surplusId);
    if (!surplus) {
      return res.status(404).json({ message: 'Surplus item not found' });
    }
    if (surplus.status !== 'available') {
      return res.status(400).json({ message: 'This surplus item is no longer available' });
    }

    // Check if this NGO already requested this item
    const existingRequest = await Request.findOne({
      surplus: surplusId,
      ngo: req.user._id
    });
    if (existingRequest) {
      return res.status(400).json({ message: 'You have already requested this item' });
    }

    const request = await Request.create({
      surplus: surplusId,
      ngo: req.user._id,
      message: message || '',
      pickupTime
    });

    // Populate references for the response
    await request.populate('surplus', 'title category quantity');
    await request.populate('ngo', 'name organization');

    res.status(201).json(request);
  } catch (error) {
    console.error('Create request error:', error.message);
    res.status(500).json({ message: 'Server error creating request' });
  }
};

/**
 * @route   GET /api/requests/my
 * @desc    Get all requests for the current user
 *          - NGOs see their outgoing requests
 *          - Donors see incoming requests for their surplus items
 * @access  Private
 */
const getMyRequests = async (req, res) => {
  try {
    let requests;

    if (req.user.role === 'ngo') {
      // NGO: get requests they made
      requests = await Request.find({ ngo: req.user._id })
        .populate('surplus', 'title category quantity images status donor')
        .populate('ngo', 'name organization')
        .sort({ createdAt: -1 });
    } else {
      // Donor: get requests made for their surplus items
      const mySurplusIds = await Surplus.find({ donor: req.user._id }).select('_id');
      const ids = mySurplusIds.map(s => s._id);

      requests = await Request.find({ surplus: { $in: ids } })
        .populate('surplus', 'title category quantity images status')
        .populate('ngo', 'name organization phone')
        .sort({ createdAt: -1 });
    }

    res.json(requests);
  } catch (error) {
    console.error('Get my requests error:', error.message);
    res.status(500).json({ message: 'Server error fetching requests' });
  }
};

/**
 * @route   PUT /api/requests/:id
 * @desc    Update request status (approve, reject, complete)
 * @access  Private
 */
const updateRequest = async (req, res) => {
  try {
    const { status } = req.body;

    const request = await Request.findById(req.params.id)
      .populate('surplus');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Update request status
    request.status = status;
    await request.save();

    // If approved, mark the surplus as claimed
    if (status === 'approved') {
      await Surplus.findByIdAndUpdate(request.surplus._id, { status: 'claimed' });
    }

    // If completed, mark the surplus as picked up
    if (status === 'completed') {
      await Surplus.findByIdAndUpdate(request.surplus._id, { status: 'picked_up' });
    }

    await request.populate('ngo', 'name organization');
    res.json(request);
  } catch (error) {
    console.error('Update request error:', error.message);
    res.status(500).json({ message: 'Server error updating request' });
  }
};

/**
 * @route   GET /api/requests/surplus/:surplusId
 * @desc    Get all requests for a specific surplus item
 * @access  Private (Donor only — for their own items)
 */
const getRequestsForSurplus = async (req, res) => {
  try {
    const requests = await Request.find({ surplus: req.params.surplusId })
      .populate('ngo', 'name organization phone avatar')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    console.error('Get requests for surplus error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  updateRequest,
  getRequestsForSurplus
};
