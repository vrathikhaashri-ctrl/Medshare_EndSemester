const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  genericName: { type: String },
  description: { type: String },
  category: {
    type: String,
    enum: ['tablet', 'capsule', 'syrup', 'injection', 'ointment', 'drops', 'inhaler', 'other'],
    default: 'tablet'
  },
  batchNumber: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  unit: { type: String, default: 'units' },
  manufacturingDate: { type: Date, required: true },
  expiryDate: { type: Date, required: true },
  manufacturer: { type: String },
  storageCondition: {
    type: String,
    enum: ['room_temperature', 'refrigerated', 'frozen', 'cool_dry_place'],
    default: 'room_temperature'
  },
  images: [{ type: String }],
  donatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'distributed', 'expired'],
    default: 'pending'
  },
  location: {
    city: String,
    state: String,
    pincode: String,
    coordinates: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 }
    }
  },
  aiFlags: {
    isSuspicious: { type: Boolean, default: false },
    suspicionReason: String,
    expiryRisk: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    demandScore: { type: Number, default: 0 }
  },
  rejectionReason: String,
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: Date,
  isEmergency: { type: Boolean, default: false },
  tags: [String],
}, { timestamps: true });

medicineSchema.index({ name: 'text', genericName: 'text', description: 'text' });
medicineSchema.index({ expiryDate: 1 });
medicineSchema.index({ status: 1 });
medicineSchema.index({ 'location.city': 1 });

module.exports = mongoose.model('Medicine', medicineSchema);
