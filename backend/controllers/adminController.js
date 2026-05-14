const User = require('../models/User');
const Medicine = require('../models/Medicine');
const Donation = require('../models/Donation');
const Request = require('../models/Request');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalMedicines, pendingApprovals, totalRequests, emergencyRequests, suspiciousMedicines] = await Promise.all([
      User.countDocuments(),
      Medicine.countDocuments(),
      Medicine.countDocuments({ status: 'pending' }),
      Request.countDocuments(),
      Request.countDocuments({ urgency: 'emergency' }),
      Medicine.countDocuments({ 'aiFlags.isSuspicious': true }),
    ]);

    const roleStats = await User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]);
    const statusStats = await Medicine.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

    const recentDonations = await Donation.find().populate('donor', 'name').populate('medicine', 'name').sort('-createdAt').limit(5);
    const recentRequests = await Request.find().populate('requestedBy', 'name').sort('-createdAt').limit(5);

    res.json({
      success: true,
      stats: { totalUsers, totalMedicines, pendingApprovals, totalRequests, emergencyRequests, suspiciousMedicines },
      roleStats, statusStats, recentDonations, recentRequests
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { role, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find(query).select('-password').sort('-createdAt').skip(skip).limit(Number(limit)),
      User.countDocuments(query)
    ]);

    res.json({ success: true, users, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSuspiciousMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ 'aiFlags.isSuspicious': true })
      .populate('donatedBy', 'name email')
      .sort('-createdAt');
    res.json({ success: true, medicines });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
