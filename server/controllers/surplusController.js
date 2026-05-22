/**
 * Surplus Controller
 * 
 * Handles CRUD operations for food surplus listings.
 * Donors can create, update, and delete their listings.
 * NGOs can browse and filter available surplus items.
 */

const Surplus = require('../models/Surplus');

/**
 * @route   GET /api/surplus
 * @desc    Get all available surplus items with optional filters
 * @access  Public
 */
const getSurplusList = async (req, res) => {
  try {
    const { category, status, search, page = 1, limit = 12 } = req.query;

    // Build dynamic filter object based on query params
    const filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;
    else filter.status = 'available'; // Default: only show available items

    // Text search on title and description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [items, total] = await Promise.all([
      Surplus.find(filter)
        .populate('donor', 'name organization avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Surplus.countDocuments(filter)
    ]);

    res.json({
      items,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (error) {
    console.error('Get surplus list error:', error.message);
    res.status(500).json({ message: 'Server error fetching surplus items' });
  }
};

/**
 * @route   GET /api/surplus/my
 * @desc    Get surplus listings posted by the logged-in donor
 * @access  Private (Donor)
 */
const getMySurplus = async (req, res) => {
  try {
    const items = await Surplus.find({ donor: req.user._id })
      .sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error('Get my surplus error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @route   GET /api/surplus/:id
 * @desc    Get a single surplus item by ID
 * @access  Public
 */
const getSurplusById = async (req, res) => {
  try {
    const item = await Surplus.findById(req.params.id)
      .populate('donor', 'name organization avatar phone address');

    if (!item) {
      return res.status(404).json({ message: 'Surplus item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Get surplus by id error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @route   POST /api/surplus
 * @desc    Create a new surplus listing
 * @access  Private (Donor only)
 */
const createSurplus = async (req, res) => {
  try {
    const {
      title, description, category, quantity,
      storageRequirements, expiryDate,
      pickupWindowStart, pickupWindowEnd,
      address, lat, lng
    } = req.body;

    // Collect uploaded image paths
    const images = req.files
      ? req.files.map(file => `/uploads/${file.filename}`)
      : [];

    const surplus = await Surplus.create({
      donor: req.user._id,
      title,
      description,
      category,
      quantity,
      images,
      storageRequirements: storageRequirements || 'None',
      expiryDate,
      pickupWindow: {
        start: pickupWindowStart,
        end: pickupWindowEnd
      },
      location: {
        address: address || '',
        coordinates: {
          lat: parseFloat(lat) || 0,
          lng: parseFloat(lng) || 0
        }
      }
    });

    res.status(201).json(surplus);
  } catch (error) {
    console.error('Create surplus error:', error.message);
    res.status(500).json({ message: 'Server error creating surplus' });
  }
};

/**
 * @route   PUT /api/surplus/:id
 * @desc    Update a surplus listing (only by the donor who posted it)
 * @access  Private (Donor only)
 */
const updateSurplus = async (req, res) => {
  try {
    let surplus = await Surplus.findById(req.params.id);

    if (!surplus) {
      return res.status(404).json({ message: 'Surplus item not found' });
    }

    // Ensure only the original donor can update their listing
    if (surplus.donor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this listing' });
    }

    surplus = await Surplus.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json(surplus);
  } catch (error) {
    console.error('Update surplus error:', error.message);
    res.status(500).json({ message: 'Server error updating surplus' });
  }
};

/**
 * @route   DELETE /api/surplus/:id
 * @desc    Delete a surplus listing (only by the donor who posted it)
 * @access  Private (Donor only)
 */
const deleteSurplus = async (req, res) => {
  try {
    const surplus = await Surplus.findById(req.params.id);

    if (!surplus) {
      return res.status(404).json({ message: 'Surplus item not found' });
    }

    if (surplus.donor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await Surplus.findByIdAndDelete(req.params.id);
    res.json({ message: 'Surplus listing deleted successfully' });
  } catch (error) {
    console.error('Delete surplus error:', error.message);
    res.status(500).json({ message: 'Server error deleting surplus' });
  }
};

module.exports = {
  getSurplusList,
  getMySurplus,
  getSurplusById,
  createSurplus,
  updateSurplus,
  deleteSurplus
};
