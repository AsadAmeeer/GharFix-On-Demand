const User = require('../models/User');
const WorkerProfile = require('../models/WorkerProfile');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      address,
      role,
      cnic,
      profession,
      experience,
      description,
      hourlyRate,
      skills,
    } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email address' });
    }
    
    const userRole = role === 'worker' ? 'worker' : 'customer';
    
    const user = new User({
      name,
      email,
      password,
      phone,
      cnic: cnic || '',
      address: address || {},
      role: userRole,
    });
    
    await user.save();
    
    let workerProfile = null;
    if (userRole === 'worker') {
      const parsedSkills = Array.isArray(skills)
        ? skills
        : skills
        ? skills.split(',').map((s) => s.trim()).filter(Boolean)
        : [profession || 'Service Expert'];

      workerProfile = new WorkerProfile({
        userId: user._id,
        profession: (profession || 'electrician').toLowerCase().trim(),
        experience: Number(experience) || 1,
        hourlyRate: Number(hourlyRate) || 800,
        description:
          description ||
          `${name} is a skilled ${(profession || 'technician').toLowerCase()} providing verified home repair services.`,
        skills: parsedSkills,
        cnic: cnic || '',
        location: {
          city: address?.city || 'Lahore',
          area: address?.street || '',
        },
        verified: false,
      });

      await workerProfile.save();
    }
    
    const token = generateToken(user);
    
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        cnic: user.cnic,
        address: user.address,
      },
      workerProfile,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = generateToken(user);
    
    let workerProfile = null;
    if (user.role === 'worker') {
      workerProfile = await WorkerProfile.findOne({ userId: user._id });
    }
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        cnic: user.cnic,
        address: user.address,
      },
      workerProfile,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    let workerProfile = null;
    if (user.role === 'worker') {
      workerProfile = await WorkerProfile.findOne({ userId: user._id });
    }
    res.json({
      ...user.toObject(),
      workerProfile,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
