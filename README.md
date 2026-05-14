# 🏥 MedShare — AI-Powered Medicine Redistribution Platform

> Reduce medicine wastage. Improve healthcare access. Save lives.

MedShare is a full-stack web application that connects medicine donors with NGOs, hospitals, pharmacies, and patients who need them — powered by artificial intelligence.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, Tailwind CSS, Framer Motion, Recharts |
| Backend | Node.js + Express.js, MongoDB + Mongoose, JWT Auth |
| AI Service | Python Flask, NumPy, Pandas, Scikit-learn |

---

## 📁 Project Structure

```
medshare/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── pages/     # All page components
│   │   │   ├── public/     (Home, About, Contact, FAQ, Emergency, AI Chat, Medicines)
│   │   │   ├── auth/       (Login, Register)
│   │   │   ├── admin/      (Admin Dashboard)
│   │   │   ├── donor/      (Donor Dashboard, Donate Form)
│   │   │   ├── ngo/        (NGO Dashboard)
│   │   │   ├── pharmacy/   (Pharmacy Dashboard)
│   │   │   └── receiver/   (Receiver Dashboard)
│   │   ├── components/    # Reusable components
│   │   ├── context/       # Auth + Theme context
│   │   └── services/      # Axios API config
│
├── backend/           # Express.js API
│   ├── controllers/   # Route controllers
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API routes
│   ├── middleware/    # Auth + Upload middleware
│   └── utils/         # DB connection + Seeder
│
└── ai-service/        # Flask ML microservice
    └── app.py         # AI endpoints
```

---

## ⚡ Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # Edit MongoDB URI etc.
npm run dev            # Starts on port 5000
```

**Seed demo data:**
```bash
npm run seed
```

**Demo accounts:**
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@medshare.org | Admin@123 |
| Donor | donor@medshare.org | Donor@123 |
| NGO | ngo@medshare.org | NGO@1234 |
| Pharmacy | pharmacy@medshare.org | Pharma@123 |
| Receiver | receiver@medshare.org | Recv@1234 |

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev            # Starts on port 5173
```

### 3. AI Service Setup

```bash
cd ai-service
pip install -r requirements.txt
python app.py          # Starts on port 8000
```

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Medicines
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/medicines` | List medicines (filterable) |
| POST | `/api/medicines/donate` | Submit donation |
| GET | `/api/medicines/my-donations` | Donor's donations |
| PUT | `/api/medicines/:id/approve` | Admin: approve |
| PUT | `/api/medicines/:id/reject` | Admin: reject |
| GET | `/api/medicines/stats` | Platform stats |

### Requests
| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/requests` | Create request |
| GET | `/api/requests/my` | My requests |
| PUT | `/api/requests/:id/status` | Admin: update status |

### Admin
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | `/api/admin/dashboard` | Dashboard stats |
| GET | `/api/admin/users` | All users |
| GET | `/api/admin/suspicious-medicines` | AI-flagged |

### AI Service
| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | `/api/analyze-medicine` | Screen medicine entry |
| POST | `/api/predict-demand` | Predict demand by city |
| POST | `/api/recommend` | Recommend medicines |
| POST | `/api/chat` | AI chat assistant |
| GET | `/api/anomaly-report` | Anomaly report |

---

## 🤖 AI Features

1. **Authenticity Screening** — Detects suspicious batch numbers, keywords, oversized quantities
2. **Expiry Risk Prediction** — Classifies medicines as low/medium/high expiry risk
3. **Demand Score** — Predicts demand score (0-100) per medicine per region
4. **Smart Recommendations** — Matches receivers with relevant available medicines
5. **AI Chat Assistant** — Natural language assistant for platform guidance
6. **Anomaly Report** — Dashboard overview of all AI detections

---

## 👥 User Roles

| Role | Capabilities |
|------|-------------|
| **Admin** | Approve/reject medicines, manage users, view AI alerts, full analytics |
| **Donor** | Donate medicines, track donation status, view nearby NGOs |
| **NGO** | Search medicines, request medicines, manage inventory |
| **Pharmacy** | Upload surplus, track expiry, view emergency requests |
| **Receiver** | Search medicines, request medicines, emergency requests |

---

## 🎨 Design Highlights

- Dark / Light mode toggle with system preference detection
- Glassmorphism cards with backdrop blur
- Framer Motion page transitions and micro-animations
- Animated statistics counters
- Fully responsive — mobile-first design
- Recharts analytics dashboard
- Toast notifications (react-hot-toast)
- Loading skeleton states
- Gradient mesh hero backgrounds

---

## 📦 Environment Variables

**Backend `.env`:**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/medshare
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
AI_SERVICE_URL=http://localhost:8000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

---

## 🚀 Deployment

**Frontend:** Deploy `frontend/dist` to Vercel / Netlify  
**Backend:** Deploy to Railway / Render / Heroku  
**AI Service:** Deploy to Railway / Fly.io / AWS  
**Database:** MongoDB Atlas (cloud)

---

## 📄 License

MIT License — Built with ❤️ to reduce medicine wastage and save lives.
