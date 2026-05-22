/**
 * Request Model
 * 
 * Represents an NGO's claim/request for a surplus food item.
 * Tracks the status from initial request through approval to completion.
 */

const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  // Reference to the surplus item being requested
  surplus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Surplus',
    required: true
  },
  // Reference to the NGO making the request
  ngo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  /**
   * Request status lifecycle:
   * pending → approved (donor accepts) → completed (food picked up)
   *        → rejected (donor declines)
   */
  status: {
    type: String,
    enum: ['pending', 'approved', 'completed', 'rejected'],
    default: 'pending'
  },
  // Optional message from the NGO to the donor
  message: {
    type: String,
    trim: true,
    default: ''
  },
  // Preferred pickup time proposed by the NGO
  pickupTime: {
    type: Date
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate requests from same NGO for same surplus
requestSchema.index({ surplus: 1, ngo: 1 }, { unique: true });
requestSchema.index({ ngo: 1 });

module.exports = mongoose.model('Request', requestSchema);
