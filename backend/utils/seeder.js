const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const User = require('../models/User');
const Medicine = require('../models/Medicine');
const Donation = require('../models/Donation');
const Request = require('../models/Request');
const Notification = require('../models/Notification');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/medshare';

const medicines = [
  { name: 'Paracetamol 500mg', genericName: 'Acetaminophen', category: 'tablet', batchNumber: 'PCM-2024-001', quantity: 500, manufacturingDate: new Date('2024-01-01'), expiryDate: new Date('2026-01-01'), manufacturer: 'Cipla', storageCondition: 'room_temperature', status: 'approved', description: 'Fever and pain relief', tags: ['fever', 'pain'] },
  { name: 'Amoxicillin 250mg', genericName: 'Amoxicillin', category: 'capsule', batchNumber: 'AMX-2024-002', quantity: 200, manufacturingDate: new Date('2024-02-01'), expiryDate: new Date('2025-08-01'), manufacturer: 'Sun Pharma', storageCondition: 'cool_dry_place', status: 'approved', description: 'Antibiotic for bacterial infections', tags: ['antibiotic'] },
  { name: 'Metformin 500mg', genericName: 'Metformin HCl', category: 'tablet', batchNumber: 'MET-2024-003', quantity: 300, manufacturingDate: new Date('2024-03-01'), expiryDate: new Date('2026-03-01'), manufacturer: 'Dr. Reddy\'s', storageCondition: 'room_temperature', status: 'approved', description: 'Diabetes management', tags: ['diabetes'] },
  { name: 'Cetirizine 10mg', genericName: 'Cetirizine HCl', category: 'tablet', batchNumber: 'CET-2024-004', quantity: 150, manufacturingDate: new Date('2024-04-01'), expiryDate: new Date('2026-04-01'), manufacturer: 'Mankind', storageCondition: 'room_temperature', status: 'pending', description: 'Antihistamine for allergies', tags: ['allergy'] },
  { name: 'Salbutamol Inhaler', genericName: 'Albuterol', category: 'inhaler', batchNumber: 'SAL-2024-005', quantity: 50, manufacturingDate: new Date('2024-01-15'), expiryDate: new Date('2026-01-15'), manufacturer: 'GSK', storageCondition: 'room_temperature', status: 'approved', description: 'Bronchodilator for asthma', isEmergency: true, tags: ['asthma', 'emergency'] },
  { name: 'Omeprazole 20mg', genericName: 'Omeprazole', category: 'capsule', batchNumber: 'OMP-2024-006', quantity: 400, manufacturingDate: new Date('2024-05-01'), expiryDate: new Date('2026-05-01'), manufacturer: 'Torrent', storageCondition: 'room_temperature', status: 'approved', description: 'Proton pump inhibitor for acidity', tags: ['acidity', 'gastric'] },
  { name: 'Insulin Glargine', genericName: 'Insulin Glargine', category: 'injection', batchNumber: 'INS-2024-007', quantity: 30, manufacturingDate: new Date('2024-06-01'), expiryDate: new Date('2025-06-01'), manufacturer: 'Novo Nordisk', storageCondition: 'refrigerated', status: 'approved', description: 'Long-acting insulin for Type 1 diabetes', isEmergency: true, tags: ['diabetes', 'emergency'] },
  { name: 'Atorvastatin 10mg', genericName: 'Atorvastatin', category: 'tablet', batchNumber: 'ATV-2024-008', quantity: 600, manufacturingDate: new Date('2024-07-01'), expiryDate: new Date('2026-07-01'), manufacturer: 'Pfizer', storageCondition: 'room_temperature', status: 'approved', description: 'Cholesterol lowering medication', tags: ['cholesterol', 'heart'] },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Promise.all([User.deleteMany(), Medicine.deleteMany(), Donation.deleteMany(), Request.deleteMany(), Notification.deleteMany()]);
    console.log('Cleared existing data');

    const admin = await User.create({ name: 'Admin User', email: 'admin@medshare.org', password: 'Admin@123', role: 'admin', phone: '9876543210', isVerified: true });
    const donor = await User.create({ name: 'Ravi Kumar', email: 'donor@medshare.org', password: 'Donor@123', role: 'donor', phone: '9876543211', address: { city: 'Chennai', state: 'Tamil Nadu', pincode: '600001' }, isVerified: true });
    const ngo = await User.create({ name: 'Sita Sharma', email: 'ngo@medshare.org', password: 'NGO@1234', role: 'ngo', organization: 'HealthCare India Foundation', phone: '9876543212', address: { city: 'Mumbai', state: 'Maharashtra', pincode: '400001' }, isVerified: true });
    const pharmacy = await User.create({ name: 'Priya Pillai', email: 'pharmacy@medshare.org', password: 'Pharma@123', role: 'pharmacy', organization: 'City Pharmacy', phone: '9876543213', address: { city: 'Bangalore', state: 'Karnataka', pincode: '560001' }, isVerified: true });
    const receiver = await User.create({ name: 'Arjun Patel', email: 'receiver@medshare.org', password: 'Recv@1234', role: 'receiver', phone: '9876543214', address: { city: 'Delhi', state: 'Delhi', pincode: '110001' }, isVerified: true });

    console.log('Users created');

    const users = [donor, ngo, pharmacy];
    for (let i = 0; i < medicines.length; i++) {
      const med = await Medicine.create({ ...medicines[i], donatedBy: users[i % 3]._id, location: { city: ['Chennai', 'Mumbai', 'Bangalore', 'Delhi', 'Hyderabad'][i % 5], state: 'India', pincode: '600001' } });
      await Donation.create({ donor: users[i % 3]._id, medicine: med._id, status: med.status === 'approved' ? 'approved' : 'submitted' });
    }

    console.log('Medicines and donations created');

    await Request.create([
      { requestedBy: receiver._id, medicineName: 'Insulin Glargine', quantity: 5, reason: 'Diabetic patient in critical need', urgency: 'emergency', location: { city: 'Delhi', state: 'Delhi' } },
      { requestedBy: ngo._id, medicineName: 'Paracetamol 500mg', quantity: 100, reason: 'Camp for underprivileged children', urgency: 'high', location: { city: 'Mumbai', state: 'Maharashtra' } },
      { requestedBy: receiver._id, medicineName: 'Salbutamol Inhaler', quantity: 3, reason: 'Asthma patient', urgency: 'medium', location: { city: 'Delhi', state: 'Delhi' } },
    ]);

    console.log('Requests created');
    console.log('\n=== SEED COMPLETE ===');
    console.log('Admin: admin@medshare.org / Admin@123');
    console.log('Donor: donor@medshare.org / Donor@123');
    console.log('NGO: ngo@medshare.org / NGO@1234');
    console.log('Pharmacy: pharmacy@medshare.org / Pharma@123');
    console.log('Receiver: receiver@medshare.org / Recv@1234');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
