export const donorDemoData = {
  donations: [
    {
      id: 'D-24-01',
      medicine: { name: 'Paracetamol 500mg', category: 'tablet', quantity: 24, unit: 'tablets', expiryDate: '2025-10-18' },
      status: 'approved',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    },
    {
      id: 'D-24-02',
      medicine: { name: 'Amoxicillin 500mg', category: 'capsule', quantity: 16, unit: 'capsules', expiryDate: '2025-09-30' },
      status: 'submitted',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    },
    {
      id: 'D-24-03',
      medicine: { name: 'Montair LC', category: 'syrup', quantity: 4, unit: 'bottles', expiryDate: '2026-02-12' },
      status: 'distributed',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 22).toISOString(),
    },
  ],
  ngos: [
    { id: 'G-01', name: 'Care Plus Foundation', organization: 'Care Plus Foundation', address: { city: 'Mumbai' }, phone: '+91 98765 12345' },
    { id: 'G-02', name: 'Hope Health', organization: 'Hope Health', address: { city: 'Pune' }, phone: '+91 91234 56789' },
  ],
}

export const ngoDemoData = {
  medicines: [
    { id: 'M-001', name: 'Liv 52', genericName: 'Herbal syrup', category: 'syrup', quantity: 12, unit: 'bottles', location: { city: 'Bengaluru' }, isEmergency: false, description: 'Liver support syrup.' },
    { id: 'M-002', name: 'Doctor RED', genericName: 'Pain relief tablet', category: 'tablet', quantity: 20, unit: 'tablets', location: { city: 'Delhi' }, isEmergency: false, description: 'Fast-acting pain relief.' },
    { id: 'M-003', name: 'Enta-M', genericName: 'Antiseptic cream', category: 'ointment', quantity: 8, unit: 'tubes', location: { city: 'Kolkata' }, isEmergency: true, description: 'Skin infection relief.' },
  ],
  requests: [
    { id: 'R-101', medicineName: 'Ibuprofen 400mg', quantity: 10, urgency: 'high', status: 'pending', adminNotes: 'Priority for community clinic.' },
    { id: 'R-102', medicineName: 'Cough Syrup', quantity: 6, urgency: 'medium', status: 'approved', adminNotes: 'Schedule delivery next week.' },
  ],
}

export const pharmacyDemoData = {
  myMedicines: [
    { id: 'P-101', medicine: { name: 'Azithromycin 250mg', category: 'capsule', quantity: 20, expiryDate: '2026-03-15' }, status: 'approved' },
    { id: 'P-102', medicine: { name: 'Aceclofenac Gel', category: 'ointment', quantity: 10, expiryDate: '2026-07-01' }, status: 'submitted' },
  ],
  requests: [
    { id: 'RQ-01', medicineName: 'Insulin Pens', quantity: 4, urgency: 'emergency', status: 'pending', contactPhone: '+91 98000 11223', requestedBy: { name: 'Dr. Mehta' } },
    { id: 'RQ-02', medicineName: 'Paracetamol 500mg', quantity: 30, urgency: 'high', status: 'pending', contactPhone: '+91 92111 22334', requestedBy: { name: 'Health Relief NGO' } },
  ],
}

export const receiverDemoData = {
  medicines: [
    { id: 'RM-01', name: 'Cofsils Honey & Lemon', genericName: 'Cough drops', category: 'other', quantity: 12, unit: 'packs', location: { city: 'Chennai' }, isEmergency: false, description: 'Soothing cough relief.' },
    { id: 'RM-02', name: 'Salbutamol Inhaler', genericName: 'Respiratory inhaler', category: 'inhaler', quantity: 6, unit: 'inhalers', location: { city: 'Hyderabad' }, isEmergency: true, description: 'Emergency asthma support.' },
  ],
  myRequests: [
    { id: 'REQ-01', medicineName: 'Amoxicillin 500mg', quantity: 8, urgency: 'medium', status: 'pending', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), adminNotes: 'Waiting on NGO approval' },
    { id: 'REQ-02', medicineName: 'Dolo 650', quantity: 15, urgency: 'low', status: 'fulfilled', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString() },
  ],
}

export const volunteerDemoData = {
  nearbyRequests: [
    { id: 'V-001', medicineName: 'Insulin Glargine', urgency: 'emergency', distance: '2.1 km', requestedBy: 'Dr. Sen', location: 'Koramangala, Bengaluru', contactPhone: '+91 98800 77441', status: 'open' },
    { id: 'V-002', medicineName: 'Salbutamol Inhaler', urgency: 'high', distance: '3.5 km', requestedBy: 'Rohit Patel', location: 'Andheri East, Mumbai', contactPhone: '+91 97655 33221', status: 'open' },
    { id: 'V-003', medicineName: 'Paracetamol 650mg', urgency: 'medium', distance: '1.8 km', requestedBy: 'Neha Kapoor', location: 'Connaught Place, Delhi', contactPhone: '+91 98111 55667', status: 'assigned' },
  ],
  activeMissions: [
    { id: 'M-101', mission: 'Pickup insulin from Alt Pharmacy', eta: '35 min', status: 'In progress', contact: '+91 99222 33445' },
    { id: 'M-102', mission: 'Drop asthma inhaler to Red Cross Clinic', eta: '50 min', status: 'Assigned', contact: '+91 98100 22334' },
  ],
  completedDeliveries: [
    { id: 'C-01', medicineName: 'Montair LC', deliveredTo: 'Community Health Center', city: 'Bengaluru', time: '2 days ago' },
    { id: 'C-02', medicineName: 'Benadryl Drops', deliveredTo: 'Patient support camp', city: 'Ahmedabad', time: '5 days ago' },
  ],
  volunteers: [
    { id: 'V-Vol-01', name: 'Anita Singh', city: 'Mumbai', availability: true, phone: '+91 99887 66554', emergencySupport: true, location: 'Khar West' },
    { id: 'V-Vol-02', name: 'Sahil Mehra', city: 'Delhi', availability: true, phone: '+91 98990 11223', emergencySupport: true, location: 'South Delhi' },
  ],
}
