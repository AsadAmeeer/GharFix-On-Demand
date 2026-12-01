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
      accountStatus: 'pending',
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
    
    res.status(201).json({
      success: true,
      pendingApproval: true,
      message: 'Account created! Your account is pending approval by an administrator.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        accountStatus: user.accountStatus,
        cnic: user.cnic,
        address: user.address,
        profileImage: user.profileImage || '',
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

    if (user.accountStatus === 'pending') {
      return res.status(403).json({
        message: 'Your account is pending approval by an administrator.',
      });
    }
    if (user.accountStatus === 'rejected') {
      return res.status(403).json({
        message: 'Your account request was rejected by an administrator.',
      });
    }
    if (user.role === 'sub_admin' && !user.dashboardAccess) {
      return res.status(403).json({
        message: 'Your dashboard access has been disabled by the Super Administrator.',
      });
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
        accountStatus: user.accountStatus || 'approved',
        dashboardAccess: user.dashboardAccess !== false,
        permissions: user.permissions || { canApproveUsers: true, canVerifyWorkers: true },
        cnic: user.cnic,
        address: user.address,
        profileImage: user.profileImage || '',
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

exports.updateMyProfile = async (req, res) => {
  try {
    const { name, phone, cnic, address } = req.body;
    const updates = {};
    if (typeof name === 'string' && name.trim()) updates.name = name.trim();
    if (typeof phone === 'string') updates.phone = phone.trim();
    if (typeof cnic === 'string') updates.cnic = cnic.trim();
    if (address && typeof address === 'object') {
      updates.address = {
        street: typeof address.street === 'string' ? address.street.trim() : '',
        city: typeof address.city === 'string' ? address.city.trim() : '',
        pincode: typeof address.pincode === 'string' ? address.pincode.trim() : '',
      };
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        cnic: user.cnic,
        address: user.address,
        profileImage: user.profileImage || '',
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile details', error: error.message });
  }
};

exports.updateProfilePicture = async (req, res) => {
  try {
    const { profileImage } = req.body;
    if (typeof profileImage !== 'string') {
      return res.status(400).json({ message: 'Invalid profile image format' });
    }
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profileImage },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      profileImage: user.profileImage,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        cnic: user.cnic,
        address: user.address,
        profileImage: user.profileImage || '',
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile picture', error: error.message });
  }
};
