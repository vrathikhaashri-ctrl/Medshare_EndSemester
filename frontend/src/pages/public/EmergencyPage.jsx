import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Phone, Package, MapPin, Clock, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function EmergencyPage() {
  const [emergencyMeds, setEmergencyMeds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/medicines?status=approved&limit=20').then(({ data }) => {
      const meds = (data.medicines || []).filter(m => m.isEmergency)
      setEmergencyMeds(meds)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 pt-20">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-4xl mx-auto text-center text-white">
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4"
          >
            <AlertTriangle size={32} />
          </motion.div>
          <h1 className="text-4xl font-display font-bold mb-3">Emergency Medicine Availability</h1>
          <p className="text-red-100 text-lg">Urgent medicine needs? Find emergency-flagged medicines or call our helpline.</p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a href="tel:1800-MED-SHARE" className="flex items-center gap-2 bg-white text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-red-50 transition-all">
              <Phone size={18} /> 1800-MED-SHARE
            </a>
            <Link to="/register" className="flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-all">
              Submit Emergency Request <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Quick guide */}
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: Phone, title: 'Call Helpline', desc: 'Call 1800-MED-SHARE (toll-free) for immediate assistance 24/7.', color: 'from-red-500 to-rose-500' },
            { icon: Package, title: 'Request Online', desc: 'Submit an emergency medicine request on your receiver dashboard.', color: 'from-orange-500 to-amber-500' },
            { icon: MapPin, title: 'Nearby NGOs', desc: 'Connect with local NGOs and pharmacies in your city for urgent needs.', color: 'from-blue-500 to-cyan-500' },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card text-center">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3`}>
                <item.icon size={22} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Emergency medicines */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">Emergency-Flagged Medicines</h2>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-40 rounded-xl" />)}
            </div>
          ) : emergencyMeds.length === 0 ? (
            <div className="card text-center py-12">
              <Package size={40} className="mx-auto mb-3 text-slate-300 dark:text-slate-600" />
              <p className="text-slate-500 font-medium">No emergency medicines listed right now</p>
              <p className="text-sm text-slate-400 mt-1">Submit a request and our team will find alternatives</p>
              <Link to="/register" className="btn-primary mt-4 text-sm">Submit Request</Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {emergencyMeds.map((med, i) => (
                <motion.div
                  key={med._id}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-red-200 dark:border-red-500/30 hover:border-red-400 dark:hover:border-red-500/60 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                      <Package size={18} className="text-white" />
                    </div>
                    <span className="badge badge-red text-xs">🚨 Emergency</span>
                  </div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{med.name}</h4>
                  <p className="text-xs text-slate-500 mb-2">{med.genericName}</p>
                  <div className="space-y-1 text-xs text-slate-400">
                    <p>{med.quantity} {med.unit} available</p>
                    <p className="flex items-center gap-1"><MapPin size={10} /> {med.location?.city || 'India'}</p>
                    <p className="flex items-center gap-1"><Clock size={10} /> Exp: {new Date(med.expiryDate).toLocaleDateString()}</p>
                  </div>
                  <Link to="/register" className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition-all">
                    Request Now
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Info banner */}
        <div className="rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 p-6 text-white">
          <h3 className="font-display font-bold text-xl mb-2">Can't find what you need?</h3>
          <p className="text-teal-100 text-sm mb-4">Create a free account and submit an emergency request. Our admin team reviews emergency requests within 2 hours.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-teal-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-teal-50 transition-all">
            Register & Request →
          </Link>
        </div>
      </div>
    </div>
  )
}
