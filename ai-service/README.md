# MedShare AI Service

Flask microservice for AI-powered medicine analysis.

## Run
```
pip install -r requirements.txt
python app.py
```

## Endpoints
- POST /api/analyze-medicine  — Screen a medicine entry
- POST /api/predict-demand    — Predict demand by city
- POST /api/recommend         — Smart recommendations
- POST /api/chat              — AI chat responses
- GET  /api/expiry-risk       — Expiry risk report
- GET  /api/anomaly-report    — Anomaly summary
