const express = require('express');
const router = express.Router();
const {
  getConversations,
  getMessagesWithUser,
  sendMessage,
} = require('../controllers/messageController');
const { authMiddleware } = require('../middleware/auth');

router.get('/conversations', authMiddleware, getConversations);
router.get('/:userId', authMiddleware, getMessagesWithUser);
router.post('/', authMiddleware, sendMessage);

module.exports = router;
