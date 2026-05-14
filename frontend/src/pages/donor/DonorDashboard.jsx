import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, PlusCircle, Clock, CheckCircle, XCircle, Heart, TrendingUp } from 'lucide-react'
import api from '../../services/api'
import { formatDistanceToNow } from 'date-fns'
import { useAuth } from '../../context/AuthContext'
import { donorDemoData } from '../../utils/demoData'

const statusConfig = {
  submitted: { color: 'badge-blue', label: 'Submitted', icon: Clock },
  under_review: { color: 'badge-yellow', label: 'Under Review', icon: Clock },
  approved: { color: 'badge-green', label: 'Approved', icon: CheckCircle },
  rejected: { color: 'badge-red', label: 'Rejected', icon: XCircle },
  distributed: { color: 'badge-purple', label: 'Distributed', icon: Heart },
}

export default function DonorDashboard() {
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)
  const [ngos, setNgos] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    Promise.all([
      api.get('/medicines/my-donations'),
      api.get('/users/nearby-ngos'),
    ]).then(([donRes, ngoRes]) => {
      setDonations(donRes.data.donations || [])
      setNgos(ngoRes.data.ngos || [])
    }).catch(() => {
      setDonations(donorDemoData.donations)
      setNgos(donorDemoData.ngos)
    }).finally(() => setLoading(false))
  }, [])

  const stats = {
    total: donations.length,
    approved: donations.filter(d => d.status === 'approved').length,
    pending: donations.filter(d => ['submitted', 'under_review'].includes(d.status)).length,
    distributed: donations.filter(d => d.status === 'distributed').length,
  }

  if (loading) return (
    <div className="space-y-4">
      <div className="skeleton h-8 w-64 rounded-xl" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Hello, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">Track your medicine donations</p>
        </div>
        <Link to="/donor/donate" className="btn-primary">
          <PlusCircle size={16} /> Donate Medicine
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Donations', value: stats.total, icon: Package, color: 'from-teal-500 to-emerald-500' },
          { label: 'Approved', value: stats.approved, icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
          { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'from-orange-500 to-amber-500' },
          { label: 'Distributed', value: stats.distributed, icon: Heart, color: 'from-rose-500 to-pink-500' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
              <s.icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Impact card */}
      <div className="rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 p-6 text-white relative overflow-hidden">
        <div className="absolute right-4 top-4 opacity-20">
          <Heart size={80} className="fill-white" />
        </div>
        <h3 className="font-display font-bold text-xl mb-1">Your Impact</h3>
        <p className="text-teal-100 text-sm mb-4">You've donated medicines that could help approximately</p>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-display font-bold">{stats.approved * 12}</span>
          <span className="text-teal-100">patients</span>
        </div>
        {stats.total === 0 && (
          <Link to="/donor/donate" className="mt-4 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all">
            Make your first donation →
          </Link>
        )}
      </div>

      {/* Donation history */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Donation History</h3>
          {donations.length > 0 && <Link to="/donor/donate" className="btn-primary text-xs px-3 py-1.5"><PlusCircle size={13} /> New</Link>}
        </div>

        {donations.length === 0 ? (
          <div className="text-center py-14">
            <Package size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
            <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No donations yet</h4>
            <p className="text-sm text-slate-500 mb-4">Start saving lives by donating unused medicines</p>
            <Link to="/donor/donate" className="btn-primary">Donate Now</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {donations.map(donation => {
              const cfg = statusConfig[donation.status] || statusConfig.submitted
              const med = donation.medicine
              return (
                <motion.div
                  key={donation._id || donation.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                      <Package size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-slate-900 dark:text-white">{med?.name || 'Medicine'}</p>
                      <p className="text-xs text-slate-500">
                        {med?.quantity} {med?.unit} · {med?.category} ·{' '}
                        {formatDistanceToNow(new Date(donation.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`badge ${cfg.color} text-xs`}>{cfg.label}</span>
                    {med?.aiFlags?.isSuspicious && (
                      <p className="text-xs text-orange-500 mt-1">⚠ AI flagged</p>
                    )}
                    {med?.expiryDate && (
                      <p className="text-xs text-slate-400 mt-0.5">Exp: {new Date(med.expiryDate).toLocaleDateString()}</p>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>

      {/* Nearby NGOs */}
      {ngos.length > 0 && (
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Nearby NGOs & Pharmacies</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {ngos.slice(0, 4).map(ngo => (
              <div key={ngo._id || ngo.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">{(ngo.organization || ngo.name)[0]}</span>
                </div>
                <div className="overflow-hidden">
                  <p className="font-medium text-sm text-slate-900 dark:text-white truncate">{ngo.organization || ngo.name}</p>
                  <p className="text-xs text-slate-500 truncate">{ngo.address?.city || 'India'} · {ngo.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
