const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfilePicture, updateMyProfile } = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', authMiddleware, getMe);
router.put('/profile', authMiddleware, updateMyProfile);
router.put('/profile-picture', authMiddleware, updateProfilePicture);

module.exports = router;
