const express = require('express');
const router = express.Router();
const {
  createWorkerProfile,
  getMyWorkerProfile,
  getWorkerProfile,
  getAllWorkers,
  updateAvailability,
  getWorkerBookings,
  updateBookingStatus,
} = require('../controllers/workerController');
const { authMiddleware, isWorker } = require('../middleware/auth');

router.get('/', getAllWorkers);
router.get('/workers', getAllWorkers);
router.post('/profile', authMiddleware, createWorkerProfile);
router.get('/profile/me', authMiddleware, getMyWorkerProfile);
router.get('/me', authMiddleware, getMyWorkerProfile);
router.get('/profile/:id', getWorkerProfile);
router.put('/availability', authMiddleware, isWorker, updateAvailability);
router.get('/my-bookings', authMiddleware, isWorker, getWorkerBookings);
router.put('/booking/:id', authMiddleware, updateBookingStatus);

module.exports = router;
