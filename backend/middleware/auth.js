const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

const isWorker = (req, res, next) => {
  if (req.user.role !== 'worker' && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Worker only.' });
  }
  next();
};

const isSuperAdmin = async (req, res, next) => {
  try {
    const dbUser = await User.findById(req.user.id).select('role');
    if (!dbUser || dbUser.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Super Administrator only.' });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: 'Authorization check failed' });
  }
};

const isStaffAdmin = async (req, res, next) => {
  try {
    const dbUser = await User.findById(req.user.id).select('role dashboardAccess permissions');
    if (!dbUser) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    if (dbUser.role === 'admin') {
      req.adminUser = dbUser;
      return next();
    }
    if (dbUser.role === 'sub_admin') {
      if (!dbUser.dashboardAccess) {
        return res.status(403).json({
          message: 'Dashboard access has been revoked by the Super Administrator.',
        });
      }
      req.adminUser = dbUser;
      return next();
    }
    return res.status(403).json({ message: 'Access denied. Admin only.' });
  } catch (error) {
    res.status(500).json({ message: 'Authorization check failed' });
  }
};

const requireAdminPermission = (permKey) => (req, res, next) => {
  if (req.adminUser?.role === 'admin') {
    return next();
  }
  if (req.adminUser?.role === 'sub_admin' && req.adminUser?.permissions?.[permKey]) {
    return next();
  }
  return res.status(403).json({ message: `Missing required permission: ${permKey}` });
};

module.exports = {
  authMiddleware,
  isWorker,
  isAdmin: isSuperAdmin,
  isSuperAdmin,
  isStaffAdmin,
  requireAdminPermission,
};
