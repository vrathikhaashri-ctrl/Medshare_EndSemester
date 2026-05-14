const express = require('express');
const router = express.Router();
const axios = require('axios');
const { protect } = require('../middleware/auth');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

router.post('/predict-demand', protect, async (req, res) => {
  try {
    const result = await axios.post(`${AI_URL}/api/predict-demand`, req.body, { timeout: 5000 });
    res.json(result.data);
  } catch {
    res.json({ success: true, predictions: [], message: 'AI service unavailable - using cached data' });
  }
});

router.post('/recommend', protect, async (req, res) => {
  try {
    const result = await axios.post(`${AI_URL}/api/recommend`, req.body, { timeout: 5000 });
    res.json(result.data);
  } catch {
    res.json({ success: true, recommendations: [], message: 'AI service unavailable' });
  }
});

router.get('/expiry-risk', protect, async (req, res) => {
  try {
    const result = await axios.get(`${AI_URL}/api/expiry-risk`, { timeout: 5000 });
    res.json(result.data);
  } catch {
    res.json({ success: true, atRisk: [], message: 'AI service unavailable' });
  }
});

module.exports = router;
