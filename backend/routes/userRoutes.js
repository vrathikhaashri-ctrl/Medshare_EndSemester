// userRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

router.get('/nearby-ngos', protect, async (req, res) => {
  try {
    const ngos = await User.find({ role: { $in: ['ngo', 'pharmacy'] }, isActive: true }).select('name organization address phone email').limit(20);
    res.json({ success: true, ngos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
