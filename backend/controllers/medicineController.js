const Medicine = require('../models/Medicine');
const Donation = require('../models/Donation');
const Notification = require('../models/Notification');
const axios = require('axios');

exports.getMedicines = async (req, res) => {
  try {
    const { status, city, category, search, page = 1, limit = 12 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (category) query.category = category;
    if (search) query.$text = { $search: search };

    const skip = (page - 1) * limit;
    const [medicines, total] = await Promise.all([
      Medicine.find(query).populate('donatedBy', 'name email organization').sort('-createdAt').skip(skip).limit(Number(limit)),
      Medicine.countDocuments(query)
    ]);

    res.json({ success: true, medicines, total, pages: Math.ceil(total / limit), page: Number(page) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id).populate('donatedBy', 'name email organization phone');
    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' });
    res.json({ success: true, medicine });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.donateMedicine = async (req, res) => {
  try {
    const { name, genericName, description, category, batchNumber, quantity, unit, manufacturingDate, expiryDate, manufacturer, storageCondition, location, tags, isEmergency } = req.body;
    const images = req.files ? req.files.map(f => `/uploads/${f.filename}`) : [];

    // Call AI service for initial screening
    let aiFlags = { isSuspicious: false, expiryRisk: 'low', demandScore: 0 };
    try {
      const aiRes = await axios.post(`${process.env.AI_SERVICE_URL}/api/analyze-medicine`, {
        name, batchNumber, expiryDate, manufacturingDate, quantity, category
      }, { timeout: 3000 });
      if (aiRes.data) aiFlags = aiRes.data;
    } catch (e) {
      // AI service unavailable, continue
    }

    const medicine = await Medicine.create({
      name, genericName, description, category, batchNumber, quantity: Number(quantity),
      unit, manufacturingDate, expiryDate, manufacturer, storageCondition,
      location: typeof location === 'string' ? JSON.parse(location) : location,
      tags: tags ? (typeof tags === 'string' ? JSON.parse(tags) : tags) : [],
      isEmergency: isEmergency === 'true',
      images, donatedBy: req.user.id, aiFlags
    });

    const donation = await Donation.create({ donor: req.user.id, medicine: medicine._id });

    await Notification.create({
      user: req.user.id,
      title: 'Donation Submitted',
      message: `Your donation of ${name} has been submitted for review.`,
      type: 'donation'
    });

    res.status(201).json({ success: true, medicine, donation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.approveMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      { status: 'approved', approvedBy: req.user.id, approvedAt: new Date() },
      { new: true }
    ).populate('donatedBy');

    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' });

    await Donation.findOneAndUpdate({ medicine: medicine._id }, { status: 'approved', reviewedBy: req.user.id, reviewedAt: new Date() });

    await Notification.create({
      user: medicine.donatedBy._id,
      title: 'Donation Approved! ✅',
      message: `Your donation of ${medicine.name} has been approved and is now available for distribution.`,
      type: 'approval'
    });

    res.json({ success: true, medicine });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.rejectMedicine = async (req, res) => {
  try {
    const { reason } = req.body;
    const medicine = await Medicine.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected', rejectionReason: reason, approvedBy: req.user.id, approvedAt: new Date() },
      { new: true }
    ).populate('donatedBy');

    if (!medicine) return res.status(404).json({ success: false, message: 'Medicine not found' });

    await Donation.findOneAndUpdate({ medicine: medicine._id }, { status: 'rejected', adminNotes: reason, reviewedBy: req.user.id, reviewedAt: new Date() });

    await Notification.create({
      user: medicine.donatedBy._id,
      title: 'Donation Rejected',
      message: `Your donation of ${medicine.name} was rejected. Reason: ${reason}`,
      type: 'rejection'
    });

    res.json({ success: true, medicine });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id })
      .populate('medicine')
      .sort('-createdAt');
    res.json({ success: true, donations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const [total, approved, pending, expired, donors] = await Promise.all([
      Medicine.countDocuments(),
      Medicine.countDocuments({ status: 'approved' }),
      Medicine.countDocuments({ status: 'pending' }),
      Medicine.countDocuments({ expiryDate: { $lt: new Date() } }),
      Medicine.distinct('donatedBy'),
    ]);

    const categoryStats = await Medicine.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const monthlyDonations = await Donation.aggregate([
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 }
    ]);

    res.json({ success: true, stats: { total, approved, pending, expired, donors: donors.length, categoryStats, monthlyDonations } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpiryAlerts = async (req, res) => {
  try {
    const thirtyDays = new Date();
    thirtyDays.setDate(thirtyDays.getDate() + 30);
    const medicines = await Medicine.find({
      expiryDate: { $lte: thirtyDays },
      status: { $in: ['approved', 'pending'] }
    }).populate('donatedBy', 'name email').sort('expiryDate');
    res.json({ success: true, medicines });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
