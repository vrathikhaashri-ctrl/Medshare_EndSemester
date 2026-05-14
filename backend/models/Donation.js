const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'approved', 'rejected', 'distributed'],
    default: 'submitted'
  },
  notes: String,
  adminNotes: String,
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: Date,
  distributedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  distributedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
