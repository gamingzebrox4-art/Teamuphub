const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - require authentication
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in cookies
    if (req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    // Check for token in Authorization header
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ 
        message: 'Not authorized, no token provided' 
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from database
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return res.status(401).json({ 
          message: 'Not authorized, user not found' 
        });
      }

      if (!user.isActive) {
        return res.status(401).json({ 
          message: 'Account is deactivated' 
        });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error('Token verification error:', error);
      return res.status(401).json({ 
        message: 'Not authorized, invalid token' 
      });
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(500).json({ 
      message: 'Server error in authentication' 
    });
  }
};

// Optional auth - don't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    let token;

    // Check for token in cookies
    if (req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    // Check for token in Authorization header
    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        
        if (user && user.isActive) {
          req.user = user;
        }
      } catch (error) {
        // Token invalid, but continue without user
        console.log('Optional auth token invalid:', error.message);
      }
    }

    next();
  } catch (error) {
    console.error('Optional auth middleware error:', error);
    next();
  }
};

// Restrict to certain roles
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        message: 'Not authorized' 
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Access denied. Insufficient permissions.' 
      });
    }

    next();
  };
};

// Check if email is verified
const requireEmailVerification = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      message: 'Not authorized' 
    });
  }

  if (!req.user.isEmailVerified) {
    return res.status(403).json({ 
      message: 'Email verification required',
      code: 'EMAIL_NOT_VERIFIED'
    });
  }

  next();
};

// Rate limiting for sensitive operations
const rateLimitByUser = (maxAttempts = 5, windowMs = 15 * 60 * 1000) => {
  const attempts = new Map();

  return (req, res, next) => {
    if (!req.user) {
      return next();
    }

    const userId = req.user._id.toString();
    const now = Date.now();
    const userAttempts = attempts.get(userId) || { count: 0, resetTime: now + windowMs };

    // Reset if window has passed
    if (now > userAttempts.resetTime) {
      userAttempts.count = 0;
      userAttempts.resetTime = now + windowMs;
    }

    // Check if limit exceeded
    if (userAttempts.count >= maxAttempts) {
      const timeLeft = Math.ceil((userAttempts.resetTime - now) / 1000 / 60);
      return res.status(429).json({
        message: `Too many attempts. Try again in ${timeLeft} minutes.`,
        retryAfter: timeLeft
      });
    }

    // Increment counter
    userAttempts.count++;
    attempts.set(userId, userAttempts);

    // Clean up old entries periodically
    if (Math.random() < 0.01) { // 1% chance
      const cutoff = now - windowMs;
      for (const [key, value] of attempts.entries()) {
        if (value.resetTime < cutoff) {
          attempts.delete(key);
        }
      }
    }

    next();
  };
};

// Check resource ownership
const checkOwnership = (Model, paramName = 'id', userField = 'owner') => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params[paramName];
      const resource = await Model.findById(resourceId);

      if (!resource) {
        return res.status(404).json({ 
          message: 'Resource not found' 
        });
      }

      // Check if user owns the resource or is admin
      const ownerId = resource[userField];
      const userId = req.user._id;

      if (req.user.role === 'admin' || 
          (ownerId && ownerId.toString() === userId.toString())) {
        req.resource = resource;
        return next();
      }

      return res.status(403).json({ 
        message: 'Access denied. You do not own this resource.' 
      });
    } catch (error) {
      console.error('Ownership check error:', error);
      return res.status(500).json({ 
        message: 'Server error checking resource ownership' 
      });
    }
  };
};

// Check team membership
const checkTeamMembership = async (req, res, next) => {
  try {
    const Team = require('../models/Team');
    const teamId = req.params.teamId || req.params.id;
    const team = await Team.findById(teamId);

    if (!team) {
      return res.status(404).json({ 
        message: 'Team not found' 
      });
    }

    const userId = req.user._id;
    const isOwner = team.owner.toString() === userId.toString();
    const isMember = team.members.some(member => 
      member.user.toString() === userId.toString() && member.status === 'active'
    );

    if (!isOwner && !isMember && req.user.role !== 'admin') {
      return res.status(403).json({ 
        message: 'Access denied. You are not a member of this team.' 
      });
    }

    req.team = team;
    req.isTeamOwner = isOwner;
    req.isMember = isMember;
    
    next();
  } catch (error) {
    console.error('Team membership check error:', error);
    return res.status(500).json({ 
      message: 'Server error checking team membership' 
    });
  }
};

module.exports = {
  protect,
  optionalAuth,
  restrictTo,
  requireEmailVerification,
  rateLimitByUser,
  checkOwnership,
  checkTeamMembership
};