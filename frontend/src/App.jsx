import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { AnimatePresence } from 'framer-motion'

// Public pages
import HomePage from './pages/public/HomePage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import FAQPage from './pages/public/FAQPage'
import EmergencyPage from './pages/public/EmergencyPage'
import AIChatPage from './pages/public/AIChatPage'
import MedicinesPage from './pages/public/MedicinesPage'

// Auth pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Dashboard pages
import AdminDashboard from './pages/admin/AdminDashboard'
import DonorDashboard from './pages/donor/DonorDashboard'
import DonateMedicinePage from './pages/donor/DonateMedicinePage'
import NGODashboard from './pages/ngo/NGODashboard'
import PharmacyDashboard from './pages/pharmacy/PharmacyDashboard'
import ReceiverDashboard from './pages/receiver/ReceiverDashboard'
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard'

// Layout
import PublicLayout from './components/common/PublicLayout'
import DashboardLayout from './components/dashboard/DashboardLayout'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return children
}

function DashboardRedirect() {
  const { user } = useAuth()
  const routes = { admin: '/admin', donor: '/donor', ngo: '/ngo', pharmacy: '/pharmacy', receiver: '/receiver', volunteer: '/volunteer' }
  return <Navigate to={routes[user?.role] || '/login'} replace />
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AnimatePresence mode="wait">
          <Routes>
            {/* Public routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/ai-chat" element={<AIChatPage />} />
              <Route path="/medicines" element={<MedicinesPage />} />
            </Route>

            {/* Auth routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Dashboard redirect */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />

            {/* Admin */}
            <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin"><AdminDashboard /></DashboardLayout></ProtectedRoute>} />

            {/* Donor */}
            <Route path="/donor" element={<ProtectedRoute allowedRoles={['donor']}><DashboardLayout role="donor"><DonorDashboard /></DashboardLayout></ProtectedRoute>} />
            <Route path="/donor/donate" element={<ProtectedRoute allowedRoles={['donor']}><DashboardLayout role="donor"><DonateMedicinePage /></DashboardLayout></ProtectedRoute>} />

            {/* NGO */}
            <Route path="/ngo/*" element={<ProtectedRoute allowedRoles={['ngo']}><DashboardLayout role="ngo"><NGODashboard /></DashboardLayout></ProtectedRoute>} />

            {/* Pharmacy */}
            <Route path="/pharmacy/*" element={<ProtectedRoute allowedRoles={['pharmacy']}><DashboardLayout role="pharmacy"><PharmacyDashboard /></DashboardLayout></ProtectedRoute>} />

            {/* Receiver */}
            <Route path="/receiver/*" element={<ProtectedRoute allowedRoles={['receiver']}><DashboardLayout role="receiver"><ReceiverDashboard /></DashboardLayout></ProtectedRoute>} />

            {/* Volunteer */}
            <Route path="/volunteer" element={<ProtectedRoute allowedRoles={['volunteer']}><DashboardLayout role="volunteer"><VolunteerDashboard /></DashboardLayout></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </AuthProvider>
    </ThemeProvider>
  )
}
