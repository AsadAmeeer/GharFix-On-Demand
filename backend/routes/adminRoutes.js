const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  updateUserAccountStatus,
  getAllWorkers,
  verifyWorker,
  unverifyWorker,
  removeWorker,
  getSubAdmins,
  createSubAdmin,
  updateSubAdminAccess,
  deleteSubAdmin,
} = require('../controllers/adminController');
const {
  authMiddleware,
  isSuperAdmin,
  isStaffAdmin,
  requireAdminPermission,
} = require('../middleware/auth');

// Shared Super Admin & authorized Sub-Admin routes
router.get('/users', authMiddleware, isStaffAdmin, requireAdminPermission('canApproveUsers'), getAllUsers);
router.put('/users/:id/status', authMiddleware, isStaffAdmin, requireAdminPermission('canApproveUsers'), updateUserAccountStatus);
router.get('/workers', authMiddleware, isStaffAdmin, requireAdminPermission('canVerifyWorkers'), getAllWorkers);
router.put('/workers/:id/verify', authMiddleware, isStaffAdmin, requireAdminPermission('canVerifyWorkers'), verifyWorker);
router.put('/workers/:id/unverify', authMiddleware, isStaffAdmin, requireAdminPermission('canVerifyWorkers'), unverifyWorker);

// Super Admin ONLY routes
router.delete('/workers/:id', authMiddleware, isSuperAdmin, removeWorker);
router.get('/sub-admins', authMiddleware, isSuperAdmin, getSubAdmins);
router.post('/sub-admins', authMiddleware, isSuperAdmin, createSubAdmin);
router.put('/sub-admins/:id/access', authMiddleware, isSuperAdmin, updateSubAdminAccess);
router.delete('/sub-admins/:id', authMiddleware, isSuperAdmin, deleteSubAdmin);

module.exports = router;
