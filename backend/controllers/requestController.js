const Request = require('../models/Request');
const Notification = require('../models/Notification');

exports.createRequest = async (req, res) => {
  try {
    const { medicineName, quantity, reason, urgency, location, contactPhone } = req.body;
    const request = await Request.create({
      requestedBy: req.user.id,
      medicineName, quantity, reason, urgency,
      location: typeof location === 'string' ? JSON.parse(location) : location,
      contactPhone
    });

    await Notification.create({
      user: req.user.id,
      title: 'Request Submitted',
      message: `Your request for ${medicineName} has been submitted.`,
      type: 'request'
    });

    res.status(201).json({ success: true, request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const { status, urgency, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (urgency) query.urgency = urgency;

    const skip = (page - 1) * limit;
    const [requests, total] = await Promise.all([
      Request.find(query).populate('requestedBy', 'name email organization phone').sort('-createdAt').skip(skip).limit(Number(limit)),
      Request.countDocuments(query)
    ]);

    res.json({ success: true, requests, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requestedBy: req.user.id }).sort('-createdAt');
    res.json({ success: true, requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes, ...(status === 'fulfilled' ? { fulfilledBy: req.user.id, fulfilledAt: new Date() } : {}) },
      { new: true }
    ).populate('requestedBy');

    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });

    await Notification.create({
      user: request.requestedBy._id,
      title: `Request ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: `Your request for ${request.medicineName} has been ${status}.${adminNotes ? ` Note: ${adminNotes}` : ''}`,
      type: status === 'approved' ? 'approval' : 'rejection'
    });

    res.json({ success: true, request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
