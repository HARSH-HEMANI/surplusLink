/**
 * Surplus Model
 * 
 * Represents a food surplus listing posted by a donor.
 * Tracks item details, storage needs, expiry, pickup windows,
 * and current status through the donation lifecycle.
 */

const mongoose = require('mongoose');

const surplusSchema = new mongoose.Schema({
  // Reference to the donor who posted this surplus
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  // Food category for filtering on the browse page
  category: {
    type: String,
    enum: ['Vegetables', 'Bakery', 'Cooked Meals', 'Dairy', 'Fruits', 'Packaged'],
    required: [true, 'Category is required']
  },
  quantity: {
    type: String, // e.g., "50 kg", "200 meals", "30 loaves"
    required: [true, 'Quantity is required']
  },
  // Array of image file paths (stored locally via Multer)
  images: [{
    type: String
  }],
  // Storage instructions for the NGO picking up the food
  storageRequirements: {
    type: String,
    default: 'None'
  },
  expiryDate: {
    type: Date,
    required: [true, 'Expiry date is required']
  },
  // Time window during which the donor is available for pickup
  pickupWindow: {
    start: { type: Date },
    end: { type: Date }
  },
  // Donor's location for this specific listing
  location: {
    address: { type: String, default: '' },
    coordinates: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 }
    }
  },
  /**
   * Status lifecycle:
   * available → claimed (NGO requests it) → picked_up (NGO collects) → expired (auto/manual)
   */
  status: {
    type: String,
    enum: ['available', 'claimed', 'picked_up', 'expired'],
    default: 'available'
  }
}, {
  timestamps: true
});

// Index for efficient querying by status and category
surplusSchema.index({ status: 1, category: 1 });
surplusSchema.index({ donor: 1 });

module.exports = mongoose.model('Surplus', surplusSchema);
