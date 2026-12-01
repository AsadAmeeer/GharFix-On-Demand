const mongoose = require('mongoose');
const WorkerProfile = require('../models/WorkerProfile');
const User = require('../models/User');
const Booking = require('../models/Booking');

/**
 * Upsert Worker Profile (Create or Update)
 */
exports.createWorkerProfile = async (req, res) => {
  try {
    const { profession, experience, description, hourlyRate, location, skills, cnic } = req.body;
    
    let workerProfile = await WorkerProfile.findOne({ userId: req.user.id });
    
    if (workerProfile) {
      // Update existing profile
      if (profession) workerProfile.profession = profession.toLowerCase().trim();
      if (experience !== undefined) workerProfile.experience = Number(experience);
      if (description !== undefined) workerProfile.description = description;
      if (hourlyRate !== undefined) workerProfile.hourlyRate = Number(hourlyRate);
      if (location) {
        workerProfile.location = {
          city: location.city || workerProfile.location?.city || '',
          area: location.area || workerProfile.location?.area || '',
        };
      }
      if (skills) {
        workerProfile.skills = Array.isArray(skills)
          ? skills
          : skills.split(',').map((s) => s.trim()).filter(Boolean);
      }
      if (cnic) workerProfile.cnic = cnic;
      
      await workerProfile.save();
      await User.findByIdAndUpdate(req.user.id, { role: 'worker', cnic: cnic || undefined });
      
      const populated = await WorkerProfile.findById(workerProfile._id)
        .populate('userId', 'name email phone profileImage role cnic');
      return res.json(populated);
    }
    
    // Create brand new profile
    const parsedSkills = Array.isArray(skills)
      ? skills
      : skills
      ? skills.split(',').map((s) => s.trim()).filter(Boolean)
      : [profession || 'Expert'];

    workerProfile = new WorkerProfile({
      userId: req.user.id,
      profession: (profession || 'electrician').toLowerCase().trim(),
      experience: Number(experience) || 1,
      description: description || 'Verified service professional',
      hourlyRate: Number(hourlyRate) || 800,
      location: location || { city: 'Lahore', area: '' },
      skills: parsedSkills,
      cnic: cnic || '',
      verified: false,
    });
    
    await workerProfile.save();
    await User.findByIdAndUpdate(req.user.id, { role: 'worker', cnic: cnic || undefined });
    
    const populated = await WorkerProfile.findById(workerProfile._id)
      .populate('userId', 'name email phone profileImage role cnic');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error while saving worker profile', error: error.message });
  }
};

/**
 * Fetch Current Authenticated Worker's Profile
 */
exports.getMyWorkerProfile = async (req, res) => {
  try {
    const worker = await WorkerProfile.findOne({ userId: req.user.id })
      .populate('userId', 'name email phone profileImage role cnic');
    if (!worker) {
      return res.status(404).json({ message: 'Worker profile not found for this account' });
    }
    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getWorkerProfile = async (req, res) => {
  try {
    let worker = null;
    const isValidId = mongoose.Types.ObjectId.isValid(req.params.id);
    if (isValidId) {
      worker = await WorkerProfile.findOne({ userId: req.params.id })
        .populate('userId', 'name email phone profileImage role cnic');
      if (!worker) {
        worker = await WorkerProfile.findById(req.params.id)
          .populate('userId', 'name email phone profileImage role cnic');
      }
    }
    
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' });
    }
    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllWorkers = async (req, res) => {
  try {
    const { profession, city, minRate, maxRate } = req.query;
    let filter = {};
    
    if (profession) filter.profession = new RegExp('^' + profession + '$', 'i');
    if (city) filter['location.city'] = new RegExp('^' + city + '$', 'i');
    
    if (minRate || maxRate) {
      filter.hourlyRate = {};
      if (minRate) filter.hourlyRate.$gte = Number(minRate);
      if (maxRate) filter.hourlyRate.$lte = Number(maxRate);
    }
    
    const workers = await WorkerProfile.find(filter)
      .populate('userId', 'name email phone profileImage role cnic')
      .sort({ averageRating: -1, totalReviews: -1, createdAt: -1 });
      
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const workerProfile = await WorkerProfile.findOne({ userId: req.user.id });
    if (!workerProfile) {
      return res.status(404).json({ message: 'Worker profile not found' });
    }
    workerProfile.isAvailable = Boolean(isAvailable);
    await workerProfile.save();
    res.json(workerProfile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getWorkerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ workerId: req.user.id })
      .populate('customerId', 'name email phone address profileImage')
      .populate('workerProfileId')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * Status Update:
 * Only the assigned worker or admin can change the booking status.
 */
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    const isAssigned = booking.workerId.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';
    
    if (!isAssigned && !isAdmin) {
      return res.status(403).json({ message: 'Access denied: You are not assigned to this booking.' });
    }
    
    booking.status = status;
    await booking.save();
    
    const updated = await Booking.findById(booking._id)
      .populate('customerId', 'name email phone address profileImage')
      .populate('workerId', 'name email phone profileImage');
      
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
