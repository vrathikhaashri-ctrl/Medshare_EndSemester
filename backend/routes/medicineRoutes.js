const express = require('express');
const router = express.Router();
const {
  getMedicines, getMedicine, donateMedicine, approveMedicine,
  rejectMedicine, getMyDonations, getStats, getExpiryAlerts
} = require('../controllers/medicineController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getMedicines);
router.get('/stats', getStats);
router.get('/expiry-alerts', protect, authorize('admin'), getExpiryAlerts);
router.get('/my-donations', protect, getMyDonations);
router.get('/:id', getMedicine);
router.post('/donate', protect, upload.array('images', 5), donateMedicine);
router.put('/:id/approve', protect, authorize('admin'), approveMedicine);
router.put('/:id/reject', protect, authorize('admin'), rejectMedicine);

module.exports = router;
