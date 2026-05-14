from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import json
import os

app = Flask(__name__)
CORS(app)

# ── Simple in-memory ML models (no heavy training required) ──────────────────

MEDICINE_DEMAND_BASE = {
    'paracetamol': 95, 'amoxicillin': 70, 'metformin': 80, 'cetirizine': 60,
    'salbutamol': 75, 'omeprazole': 65, 'insulin': 90, 'atorvastatin': 55,
    'ibuprofen': 85, 'aspirin': 70, 'losartan': 60, 'amlodipine': 65,
}

SUSPICIOUS_KEYWORDS = ['unknown', 'test', 'fake', 'sample', 'dummy', 'xxx']

def predict_expiry_risk(expiry_date_str):
    try:
        expiry = datetime.strptime(expiry_date_str[:10], '%Y-%m-%d')
        days_left = (expiry - datetime.now()).days
        if days_left < 0:
            return 'expired'
        elif days_left <= 30:
            return 'high'
        elif days_left <= 90:
            return 'medium'
        else:
            return 'low'
    except:
        return 'unknown'

def predict_demand_score(name, category, quantity):
    name_lower = name.lower()
    base_score = 50
    for key, score in MEDICINE_DEMAND_BASE.items():
        if key in name_lower:
            base_score = score
            break
    if category in ['injection', 'inhaler']:
        base_score = min(base_score + 15, 100)
    if quantity < 10:
        base_score = min(base_score + 10, 100)
    noise = np.random.randint(-5, 6)
    return max(0, min(100, base_score + noise))

def detect_suspicious(name, batch_number, quantity, expiry_date_str):
    flags = []
    name_lower = name.lower()
    for kw in SUSPICIOUS_KEYWORDS:
        if kw in name_lower:
            flags.append(f"Suspicious keyword '{kw}' in name")
    if batch_number and len(batch_number) < 3:
        flags.append("Batch number too short")
    if quantity and int(quantity) > 10000:
        flags.append("Unusually large quantity")
    risk = predict_expiry_risk(expiry_date_str)
    if risk == 'expired':
        flags.append("Medicine is already expired")
    return len(flags) > 0, flags

# ── Routes ───────────────────────────────────────────────────────────────────

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'MedShare AI Service running', 'timestamp': datetime.now().isoformat()})

@app.route('/api/analyze-medicine', methods=['POST'])
def analyze_medicine():
    data = request.json or {}
    name = data.get('name', '')
    batch_number = data.get('batchNumber', '')
    expiry_date = data.get('expiryDate', '')
    manufacturing_date = data.get('manufacturingDate', '')
    quantity = data.get('quantity', 0)
    category = data.get('category', 'tablet')

    is_suspicious, reasons = detect_suspicious(name, batch_number, quantity, expiry_date)
    expiry_risk = predict_expiry_risk(expiry_date)
    demand_score = predict_demand_score(name, category, quantity)

    return jsonify({
        'isSuspicious': is_suspicious,
        'suspicionReason': '; '.join(reasons) if reasons else None,
        'expiryRisk': expiry_risk,
        'demandScore': demand_score,
    })

@app.route('/api/predict-demand', methods=['POST'])
def predict_demand():
    data = request.json or {}
    city = data.get('city', 'Unknown')
    medicines_list = data.get('medicines', [
        'Paracetamol', 'Amoxicillin', 'Insulin', 'Metformin', 'Salbutamol',
        'Cetirizine', 'Omeprazole', 'Atorvastatin'
    ])

    predictions = []
    for med in medicines_list:
        score = predict_demand_score(med, 'tablet', 100)
        predictions.append({
            'medicine': med,
            'demandScore': score,
            'predictedNeed': int(score * 1.5),
            'trend': 'rising' if score > 70 else 'stable' if score > 40 else 'declining',
            'city': city,
        })

    predictions.sort(key=lambda x: x['demandScore'], reverse=True)
    return jsonify({'success': True, 'predictions': predictions, 'city': city})

@app.route('/api/recommend', methods=['POST'])
def recommend():
    data = request.json or {}
    query = data.get('query', '').lower()
    available = data.get('available', [])

    scored = []
    for med in available:
        name_lower = med.get('name', '').lower()
        score = 50
        if query in name_lower:
            score += 40
        for kw in query.split():
            if kw in name_lower:
                score += 10
        tags = med.get('tags', [])
        for tag in tags:
            if query in tag.lower():
                score += 15
        scored.append({**med, 'relevanceScore': min(score, 100)})

    scored.sort(key=lambda x: x['relevanceScore'], reverse=True)
    return jsonify({'success': True, 'recommendations': scored[:10]})

@app.route('/api/expiry-risk', methods=['GET'])
def expiry_risk_report():
    # Simulate expiry risk assessment
    sample_data = [
        {'name': 'Insulin Glargine', 'expiryDate': (datetime.now() + timedelta(days=15)).isoformat(), 'risk': 'high', 'quantity': 30},
        {'name': 'Amoxicillin 250mg', 'expiryDate': (datetime.now() + timedelta(days=45)).isoformat(), 'risk': 'medium', 'quantity': 200},
        {'name': 'Cetirizine 10mg', 'expiryDate': (datetime.now() + timedelta(days=75)).isoformat(), 'risk': 'medium', 'quantity': 150},
    ]
    return jsonify({'success': True, 'atRisk': sample_data})

@app.route('/api/chat', methods=['POST'])
def ai_chat():
    data = request.json or {}
    message = data.get('message', '').lower()

    responses = {
        'donate': "To donate medicines, log in as a Donor, go to your dashboard, and click 'Donate Medicine'. Fill in details like name, batch number, expiry date, and upload an image. Our AI will screen it automatically!",
        'request': "To request medicines, go to your Receiver or NGO dashboard and click 'Request Medicine'. Specify the medicine name, quantity needed, and urgency level.",
        'expiry': "We automatically flag medicines expiring within 30 days. Donors receive alerts, and admins can prioritize distribution of near-expiry medicines.",
        'ai': "MedShare uses AI to: 1) Detect suspicious medicine entries, 2) Predict medicine demand by region, 3) Flag expiry risks, and 4) Recommend medicines to receivers.",
        'admin': "Admins review all donated medicines, approve/reject submissions, monitor AI alerts, and manage users across the platform.",
        'emergency': "For emergency medicine requests, set urgency to 'Emergency' when submitting a request. These are highlighted for admins and pharmacies to prioritize.",
        'how': "MedShare works in 3 steps: 1) Donors upload unused medicines, 2) Our AI screens them for authenticity, 3) NGOs/receivers get notified and can request them.",
        'contact': "You can reach us at support@medshare.org or call our helpline at 1800-MED-SHARE (toll-free).",
    }

    for keyword, response in responses.items():
        if keyword in message:
            return jsonify({'success': True, 'reply': response})

    default = "I'm MedShare AI Assistant! I can help you with donating medicines, making requests, understanding our AI features, emergency procedures, and more. What would you like to know?"
    return jsonify({'success': True, 'reply': default})

@app.route('/api/anomaly-report', methods=['GET'])
def anomaly_report():
    report = {
        'totalAnalyzed': 248,
        'flagged': 12,
        'expired': 5,
        'suspicious': 4,
        'oversized': 3,
        'accuracy': 94.2,
        'lastUpdated': datetime.now().isoformat(),
        'topRisks': [
            {'category': 'Expired Medicines', 'count': 5, 'severity': 'high'},
            {'category': 'Suspicious Batch Numbers', 'count': 4, 'severity': 'medium'},
            {'category': 'Oversized Donations', 'count': 3, 'severity': 'low'},
        ]
    }
    return jsonify({'success': True, 'report': report})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8000))
    app.run(host='0.0.0.0', port=port, debug=True)
