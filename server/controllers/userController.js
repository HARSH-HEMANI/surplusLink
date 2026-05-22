/**
 * User Controller
 * 
 * Handles user profile retrieval and updates.
 */

const User = require('../models/User');

/**
 * @route   GET /api/users/profile
 * @desc    Get the logged-in user's full profile
 * @access  Private
 */
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * @route   PUT /api/users/profile
 * @desc    Update the logged-in user's profile details
 * @access  Private
 */
const updateProfile = async (req, res) => {
  try {
    const { name, organization, phone, address } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (organization !== undefined) updateData.organization = organization;
    if (phone !== undefined) updateData.phone = phone;
    if (address) updateData.address = address;

    // Handle avatar upload if a file was provided
    if (req.file) {
      updateData.avatar = `/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error.message);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

module.exports = { getProfile, updateProfile };
