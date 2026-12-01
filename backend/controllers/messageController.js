const mongoose = require('mongoose');
const Message = require('../models/Message');
const User = require('../models/User');

/**
 * Get all chat conversations for the authenticated user (customer or worker)
 */
exports.getConversations = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.user.id)) {
      return res.json([]);
    }

    const userId = new mongoose.Types.ObjectId(req.user.id);
    const messages = await Message.find({
      $or: [{ senderId: userId }, { receiverId: userId }],
    })
      .populate('senderId', 'name email role profileImage')
      .populate('receiverId', 'name email role profileImage')
      .sort({ createdAt: -1 })
      .limit(500);

    const convoMap = new Map();

    for (const msg of messages) {
      const sender = msg.senderId;
      const receiver = msg.receiverId;
      if (!sender || !receiver) continue;

      const isSenderMe = String(sender._id) === String(req.user.id);
      const partner = isSenderMe ? receiver : sender;
      const partnerId = String(partner._id);

      if (!convoMap.has(partnerId)) {
        convoMap.set(partnerId, {
          user: {
            _id: partner._id,
            name: partner.name,
            email: partner.email,
            role: partner.role,
            profileImage: partner.profileImage || '',
          },
          lastMessageId: msg._id,
          lastMessage: msg.text,
          lastMessageAt: msg.createdAt,
          unreadCount: 0,
        });
      }

      if (!isSenderMe && !msg.read) {
        const existing = convoMap.get(partnerId);
        existing.unreadCount += 1;
      }
    }

    res.json(Array.from(convoMap.values()));
  } catch (error) {
    res.status(500).json({ message: 'Failed to load conversations', error: error.message });
  }
};

/**
 * Get message thread between authenticated user and another user (:userId)
 */
exports.getMessagesWithUser = async (req, res) => {
  try {
    const { userId: partnerId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(req.user.id) || !mongoose.Types.ObjectId.isValid(partnerId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const partner = await User.findById(partnerId).select('name email role profileImage');
    if (!partner) {
      return res.status(404).json({ message: 'User not found' });
    }

    await Message.updateMany(
      { senderId: partnerId, receiverId: req.user.id, read: false },
      { $set: { read: true } }
    );

    const messages = await Message.find({
      $or: [
        { senderId: req.user.id, receiverId: partnerId },
        { senderId: partnerId, receiverId: req.user.id },
      ],
    })
      .sort({ createdAt: 1 })
      .limit(300);

    res.json({
      partner: {
        _id: partner._id,
        name: partner.name,
        email: partner.email,
        role: partner.role,
        profileImage: partner.profileImage || '',
      },
      messages,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load messages', error: error.message });
  }
};

/**
 * Send a chat message to another user
 */
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, text, bookingId } = req.body;

    if (!receiverId || !mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({ message: 'Valid receiverId is required' });
    }
    if (String(receiverId) === String(req.user.id)) {
      return res.status(400).json({ message: 'Cannot send a message to yourself' });
    }
    const cleanText = typeof text === 'string' ? text.trim() : '';
    if (!cleanText) {
      return res.status(400).json({ message: 'Message text cannot be empty' });
    }

    const receiver = await User.findById(receiverId).select('_id');
    if (!receiver) {
      return res.status(404).json({ message: 'Recipient not found' });
    }

    const message = new Message({
      senderId: req.user.id,
      receiverId,
      bookingId: bookingId && mongoose.Types.ObjectId.isValid(bookingId) ? bookingId : null,
      text: cleanText,
    });

    await message.save();
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'Failed to send message', error: error.message });
  }
};
