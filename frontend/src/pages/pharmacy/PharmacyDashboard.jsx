import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, Upload, AlertTriangle, TrendingUp, Clock } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { pharmacyDemoData } from '../../utils/demoData'

export default function PharmacyDashboard() {
  const { user } = useAuth()
  const [myMedicines, setMyMedicines] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/medicines/my-donations'),
      api.get('/requests?limit=20'),
    ]).then(([medRes, reqRes]) => {
      setMyMedicines(medRes.data.donations || [])
      setRequests(reqRes.data.requests || [])
    }).catch(() => {
      setMyMedicines(pharmacyDemoData.myMedicines)
      setRequests(pharmacyDemoData.requests)
    }).finally(() => setLoading(false))
  }, [])

  const expiringSoon = myMedicines.filter(d => {
    if (!d.medicine?.expiryDate) return false
    const days = (new Date(d.medicine.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
    return days <= 90 && days > 0
  })

  const emergencyRequests = requests.filter(r => r.urgency === 'emergency' && r.status === 'pending')

  if (loading) return (
    <div className="grid grid-cols-2 gap-4">
      {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Pharmacy Dashboard</h1>
          <p className="text-sm text-slate-500">{user?.organization || user?.name}</p>
        </div>
        <Link to="/donor/donate" className="btn-primary text-sm">
          <Upload size={15} /> Upload Surplus
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Uploaded Medicines', value: myMedicines.length, icon: Package, color: 'from-teal-500 to-emerald-500' },
          { label: 'Expiring Soon', value: expiringSoon.length, icon: Clock, color: 'from-orange-500 to-amber-500' },
          { label: 'Emergency Requests', value: emergencyRequests.length, icon: AlertTriangle, color: 'from-red-500 to-rose-500' },
          { label: 'Requests Visible', value: requests.length, icon: TrendingUp, color: 'from-blue-500 to-indigo-500' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
              <s.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Emergency requests */}
      {emergencyRequests.length > 0 && (
        <div className="rounded-2xl border-2 border-red-500/50 bg-red-50 dark:bg-red-500/10 p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-red-500" />
            <h3 className="font-display font-bold text-red-700 dark:text-red-400">Emergency Requests ({emergencyRequests.length})</h3>
          </div>
          <div className="space-y-2">
            {emergencyRequests.map(req => (
              <div key={req._id || req.id} className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800">
                <div>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">{req.medicineName}</p>
                  <p className="text-xs text-slate-500">{req.requestedBy?.name} · Qty: {req.quantity}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{req.reason?.slice(0, 60)}…</p>
                </div>
                <a href={`tel:${req.contactPhone}`} className="btn-primary text-xs px-3 py-1.5 whitespace-nowrap">
                  📞 Contact
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expiring soon */}
      {expiringSoon.length > 0 && (
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Clock size={18} className="text-orange-500" />
            Expiring Within 90 Days
          </h3>
          <div className="space-y-3">
            {expiringSoon.map(d => {
              const daysLeft = Math.ceil((new Date(d.medicine.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))
              return (
                <div key={d._id} className="flex items-center justify-between p-3 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20">
                  <div>
                    <p className="font-semibold text-sm text-slate-900 dark:text-white">{d.medicine.name}</p>
                    <p className="text-xs text-slate-500">{d.medicine.quantity} units · Exp: {new Date(d.medicine.expiryDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`badge ${daysLeft <= 30 ? 'badge-red' : 'badge-yellow'} text-xs`}>
                    {daysLeft} days left
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Inventory */}
      <div className="card">
        <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">My Inventory</h3>
        {myMedicines.length === 0 ? (
          <div className="text-center py-12">
            <Package size={40} className="mx-auto mb-3 text-slate-300 dark:text-slate-600" />
            <p className="text-slate-500 text-sm">No medicines uploaded yet</p>
            <Link to="/donor/donate" className="btn-primary mt-4 text-sm">Upload Surplus Medicine</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {myMedicines.map(d => (
              <div key={d._id || d.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-sm text-slate-900 dark:text-white">{d.medicine?.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{d.medicine?.quantity} units · {d.medicine?.category}</p>
                  </div>
                  <span className={`badge text-xs ${d.status === 'approved' ? 'badge-green' : d.status === 'rejected' ? 'badge-red' : 'badge-yellow'}`}>
                    {d.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2">Exp: {d.medicine?.expiryDate ? new Date(d.medicine.expiryDate).toLocaleDateString() : 'N/A'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
