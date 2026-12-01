const User = require('../models/User');
const WorkerProfile = require('../models/WorkerProfile');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

/**
 * List customer & worker users for approval/oversight
 */
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $in: ['customer', 'worker'] } })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Accept or reject a customer/worker account (Super Admin & authorized Sub-Admin)
 */
exports.updateUserAccountStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status. Must be approved, rejected, or pending.' });
    }

    const target = await User.findById(req.params.id).select('-password');
    if (!target) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (!['customer', 'worker'].includes(target.role)) {
      return res.status(403).json({ message: 'Cannot change approval status of admin accounts.' });
    }

    target.accountStatus = status;
    await target.save();

    res.json({
      success: true,
      message: `User ${status} successfully.`,
      user: target,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * List all workers with live performance metrics & recent reviews
 */
exports.getAllWorkers = async (req, res) => {
  try {
    const workers = await WorkerProfile.find()
      .populate('userId', 'name email phone role profileImage cnic accountStatus')
      .sort({ createdAt: -1 });

    const [bookingStats, reviews] = await Promise.all([
      Booking.aggregate([
        {
          $group: {
            _id: '$workerId',
            totalJobs: { $sum: 1 },
            completedJobs: {
              $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
            },
            cancelledJobs: {
              $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] },
            },
          },
        },
      ]),
      Review.find()
        .populate('customerId', 'name')
        .sort({ createdAt: -1 })
        .limit(500),
    ]);

    const statsMap = new Map();
    for (const s of bookingStats) {
      if (s._id) statsMap.set(String(s._id), s);
    }

    const reviewsMap = new Map();
    for (const r of reviews) {
      if (!r.workerId) continue;
      const key = String(r.workerId);
      if (!reviewsMap.has(key)) reviewsMap.set(key, []);
      if (reviewsMap.get(key).length < 5) {
        reviewsMap.get(key).push({
          _id: r._id,
          rating: r.rating,
          comment: r.comment,
          sentiment: r.sentiment,
          customerName: r.customerId?.name || 'Customer',
          createdAt: r.createdAt,
        });
      }
    }

    const enriched = workers.map((w) => {
      const uid = w.userId?._id ? String(w.userId._id) : '';
      const perf = statsMap.get(uid) || { totalJobs: 0, completedJobs: 0, cancelledJobs: 0 };
      const recentReviews = reviewsMap.get(uid) || [];
      return {
        ...w.toObject(),
        performance: {
          totalJobs: perf.totalJobs,
          completedJobs: perf.completedJobs,
          cancelledJobs: perf.cancelledJobs,
          averageRating: w.averageRating || 0,
          totalReviews: w.totalReviews || 0,
          recentReviews,
        },
      };
    });

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Verify a worker after reviewing performance (Super Admin & authorized Sub-Admin)
 */
exports.verifyWorker = async (req, res) => {
  try {
    const workerProfile = await WorkerProfile.findById(req.params.id);
    if (!workerProfile) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }

    workerProfile.verified = true;
    await workerProfile.save();

    if (workerProfile.userId) {
      await User.findByIdAndUpdate(workerProfile.userId, { accountStatus: 'approved' });
    }

    res.json({ message: 'Worker verified successfully', workerProfile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Unverify a worker so they return to the Worker Reviews & Verify queue
 */
exports.unverifyWorker = async (req, res) => {
  try {
    const workerProfile = await WorkerProfile.findById(req.params.id);
    if (!workerProfile) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }

    workerProfile.verified = false;
    await workerProfile.save();

    res.json({ message: 'Worker moved back to pending verification.', workerProfile });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Remove & demote a worker (Super Admin ONLY)
 */
exports.removeWorker = async (req, res) => {
  try {
    const workerProfile = await WorkerProfile.findById(req.params.id);
    if (!workerProfile) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }

    await User.findByIdAndUpdate(workerProfile.userId, { role: 'customer' });
    await WorkerProfile.findByIdAndDelete(req.params.id);

    res.json({ message: 'Worker removed successfully and demoted to customer.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Sub-Admin Management (Super Admin ONLY)
 */
exports.getSubAdmins = async (req, res) => {
  try {
    const subAdmins = await User.find({ role: 'sub_admin' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(subAdmins);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load sub-admins', error: error.message });
  }
};

exports.createSubAdmin = async (req, res) => {
  try {
    const { name, email, password, phone, dashboardAccess, permissions } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: 'Name, email, password, and phone are required.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    const subAdmin = new User({
      name: name.trim(),
      email: cleanEmail,
      password,
      phone: phone.trim(),
      role: 'sub_admin',
      accountStatus: 'approved',
      dashboardAccess: dashboardAccess !== false,
      permissions: {
        canApproveUsers: permissions?.canApproveUsers !== false,
        canVerifyWorkers: permissions?.canVerifyWorkers !== false,
      },
      createdBy: req.user.id,
    });

    await subAdmin.save();
    const safeSubAdmin = subAdmin.toObject();
    delete safeSubAdmin.password;

    res.status(201).json({
      success: true,
      message: 'Sub-Admin account created successfully.',
      subAdmin: safeSubAdmin,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create sub-admin', error: error.message });
  }
};

exports.updateSubAdminAccess = async (req, res) => {
  try {
    const { dashboardAccess, permissions } = req.body;
    const subAdmin = await User.findOne({ _id: req.params.id, role: 'sub_admin' }).select('-password');
    if (!subAdmin) {
      return res.status(404).json({ message: 'Sub-Admin not found' });
    }

    if (typeof dashboardAccess === 'boolean') {
      subAdmin.dashboardAccess = dashboardAccess;
    }
    if (permissions && typeof permissions === 'object') {
      subAdmin.permissions = {
        canApproveUsers:
          typeof permissions.canApproveUsers === 'boolean'
            ? permissions.canApproveUsers
            : subAdmin.permissions?.canApproveUsers ?? true,
        canVerifyWorkers:
          typeof permissions.canVerifyWorkers === 'boolean'
            ? permissions.canVerifyWorkers
            : subAdmin.permissions?.canVerifyWorkers ?? true,
      };
    }

    await subAdmin.save();
    res.json({ success: true, message: 'Sub-Admin access updated.', subAdmin });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update sub-admin access', error: error.message });
  }
};

exports.deleteSubAdmin = async (req, res) => {
  try {
    const deleted = await User.findOneAndDelete({ _id: req.params.id, role: 'sub_admin' });
    if (!deleted) {
      return res.status(404).json({ message: 'Sub-Admin not found' });
    }
    res.json({ success: true, message: 'Sub-Admin removed successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove sub-admin', error: error.message });
  }
};
