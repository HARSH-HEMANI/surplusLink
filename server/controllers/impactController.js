/**
 * Impact Controller
 * 
 * Aggregates platform-wide statistics for the Impact page.
 * Calculates total meals saved, CO2 reduced, active partners, etc.
 */

const Surplus = require('../models/Surplus');
const Request = require('../models/Request');
const User = require('../models/User');

/**
 * @route   GET /api/impact
 * @desc    Get aggregated impact statistics for the platform
 * @access  Public
 */
const getImpactStats = async (req, res) => {
  try {
    // Count completed donations (picked up surplus items)
    const completedDonations = await Surplus.countDocuments({ status: 'picked_up' });

    // Count total surplus items ever posted
    const totalListings = await Surplus.countDocuments();

    // Count active users by role
    const totalDonors = await User.countDocuments({ role: 'donor' });
    const totalNGOs = await User.countDocuments({ role: 'ngo' });

    // Count completed requests
    const completedRequests = await Request.countDocuments({ status: 'completed' });

    // Estimate meals saved (rough estimate: each completed donation ≈ 50 meals)
    const estimatedMeals = completedDonations * 50;

    // Estimate CO2 reduced (roughly 2.5 kg CO2 per meal saved from waste)
    const estimatedCO2 = Math.round((estimatedMeals * 2.5) / 1000); // in tonnes

    // Monthly trend: count completions per month for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrend = await Request.aggregate([
      {
        $match: {
          status: 'completed',
          updatedAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$updatedAt' },
            month: { $month: '$updatedAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      completedDonations,
      totalListings,
      totalDonors,
      totalNGOs,
      totalPartners: totalDonors + totalNGOs,
      completedRequests,
      estimatedMeals,
      estimatedCO2,
      monthlyTrend
    });
  } catch (error) {
    console.error('Get impact stats error:', error.message);
    res.status(500).json({ message: 'Server error fetching impact stats' });
  }
};

module.exports = { getImpactStats };
