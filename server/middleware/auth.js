/**
 * Authentication Middleware
 * 
 * Verifies JWT tokens from the Authorization header.
 * Attaches the decoded user object to req.user for downstream use.
 * Used on all protected routes.
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect - Ensures the request has a valid JWT token.
 * Extracts token from "Authorization: Bearer <token>" header.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for Bearer token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token provided' });
    }

    // Verify the token and decode the payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (excluding password)
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized, user not found' });
    }

    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    return res.status(401).json({ message: 'Not authorized, token invalid' });
  }
};

/**
 * authorize - Restricts route access to specific roles.
 * Usage: authorize('donor') or authorize('donor', 'ngo')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Role '${req.user.role}' is not authorized to access this resource`
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
