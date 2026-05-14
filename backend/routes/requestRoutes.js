const express = require('express');
const router = express.Router();
const { createRequest, getRequests, getMyRequests, updateRequestStatus } = require('../controllers/requestController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createRequest);
router.get('/', protect, authorize('admin', 'pharmacy'), getRequests);
router.get('/my', protect, getMyRequests);
router.put('/:id/status', protect, authorize('admin'), updateRequestStatus);

module.exports = router;
