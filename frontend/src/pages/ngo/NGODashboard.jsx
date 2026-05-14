import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Package, FileText, CheckCircle, Clock, AlertTriangle, Send, Filter } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { ngoDemoData } from '../../utils/demoData'

const urgencyColors = { low: 'badge-teal', medium: 'badge-yellow', high: 'badge-red', emergency: 'badge-red' }

export default function NGODashboard() {
  const { user } = useAuth()
  const [medicines, setMedicines] = useState([])
  const [requests, setRequests] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [reqModal, setReqModal] = useState(null)
  const [reqForm, setReqForm] = useState({ quantity: '', reason: '', urgency: 'medium', contactPhone: '' })
  const [submitting, setSubmitting] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [medRes, reqRes] = await Promise.all([
        api.get(`/medicines?status=approved&search=${search}&category=${category}&limit=20`),
        api.get('/requests/my'),
      ])
      setMedicines(medRes.data.medicines || [])
      setRequests(reqRes.data.requests || [])
    } catch {
      toast.error('Failed to load data')
      setMedicines(ngoDemoData.medicines)
      setRequests(ngoDemoData.requests)
    } finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [search, category])

  const openRequest = (med) => {
    setReqModal(med)
    setReqForm({ quantity: '', reason: '', urgency: 'medium', contactPhone: user?.phone || '' })
  }

  const submitRequest = async () => {
    if (!reqForm.quantity || !reqForm.reason) return toast.error('Fill all required fields')
    setSubmitting(true)
    try {
      await api.post('/requests', {
        medicineName: reqModal.name,
        medicine: reqModal._id,
        quantity: Number(reqForm.quantity),
        reason: reqForm.reason,
        urgency: reqForm.urgency,
        contactPhone: reqForm.contactPhone,
        location: { city: user?.address?.city, state: user?.address?.state },
      })
      toast.success('Request submitted successfully!')
      setReqModal(null)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit request')
    } finally { setSubmitting(false) }
  }

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    fulfilled: requests.filter(r => r.status === 'fulfilled').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">NGO Dashboard</h1>
        <p className="text-sm text-slate-500 mt-0.5">{user?.organization || user?.name} — Search and request available medicines</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Requests', value: stats.total, color: 'from-blue-500 to-indigo-500', icon: FileText },
          { label: 'Pending', value: stats.pending, color: 'from-orange-500 to-amber-500', icon: Clock },
          { label: 'Fulfilled', value: stats.fulfilled, color: 'from-green-500 to-emerald-500', icon: CheckCircle },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-2`}>
              <s.icon size={16} className="text-white" />
            </div>
            <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Search + filter */}
      <div className="card">
        <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Available Medicines</h3>
        <div className="flex gap-3 mb-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search medicines..."
              className="input pl-9 py-2 text-sm"
            />
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)} className="input w-auto py-2 text-sm">
            <option value="">All Categories</option>
            {['tablet', 'capsule', 'syrup', 'injection', 'ointment', 'inhaler', 'drops', 'other'].map(c => (
              <option key={c} value={c} className="capitalize">{c}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-40 rounded-xl" />)}
          </div>
        ) : medicines.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p>No medicines found</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {medicines.map((med, i) => (
              <motion.div
                key={med._id || med.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-500/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                    <Package size={16} className="text-white" />
                  </div>
                  {med.isEmergency && <span className="badge badge-red text-xs">🚨 Emergency</span>}
                </div>
                <h4 className="font-semibold text-sm text-slate-900 dark:text-white mb-1">{med.name}</h4>
                <p className="text-xs text-slate-500 mb-1">{med.genericName}</p>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{med.quantity} {med.unit}</span>
                  <span className="capitalize">{med.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">{med.location?.city || 'India'}</p>
                  <button
                    onClick={() => openRequest(med)}
                    className="btn-primary text-xs px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Send size={12} /> Request
                  </button>
                </div>
                {!med.isEmergency && (
                  <button
                    onClick={() => openRequest(med)}
                    className="mt-2 w-full btn-primary text-xs py-1.5 sm:hidden"
                  >
                    <Send size={12} /> Request Medicine
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* My Requests */}
      {requests.length > 0 && (
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">My Requests</h3>
          <div className="space-y-3">
            {requests.map(req => (
              <div key={req._id || req.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                <div>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">{req.medicineName}</p>
                  <p className="text-xs text-slate-500">Qty: {req.quantity} · {new Date(req.createdAt).toLocaleDateString()}</p>
                  {req.adminNotes && <p className="text-xs text-orange-500 mt-0.5">Note: {req.adminNotes}</p>}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`badge text-xs ${urgencyColors[req.urgency]}`}>{req.urgency}</span>
                  <span className={`badge text-xs ${req.status === 'fulfilled' ? 'badge-green' : req.status === 'approved' ? 'badge-blue' : req.status === 'rejected' ? 'badge-red' : 'badge-yellow'}`}>
                    {req.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Request Modal */}
      {reqModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setReqModal(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-1">Request Medicine</h3>
            <p className="text-sm text-slate-500 mb-4">{reqModal.name} · {reqModal.quantity} available</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Quantity Needed *</label>
                <input
                  type="number"
                  value={reqForm.quantity}
                  onChange={e => setReqForm(f => ({ ...f, quantity: e.target.value }))}
                  max={reqModal.quantity}
                  min="1"
                  className="input"
                  placeholder={`Max: ${reqModal.quantity}`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Reason / Purpose *</label>
                <textarea
                  value={reqForm.reason}
                  onChange={e => setReqForm(f => ({ ...f, reason: e.target.value }))}
                  className="input resize-none h-20"
                  placeholder="e.g. Medical camp for rural community..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Urgency</label>
                <select value={reqForm.urgency} onChange={e => setReqForm(f => ({ ...f, urgency: e.target.value }))} className="input">
                  {['low', 'medium', 'high', 'emergency'].map(u => (
                    <option key={u} value={u} className="capitalize">{u.charAt(0).toUpperCase() + u.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contact Phone</label>
                <input
                  type="tel"
                  value={reqForm.contactPhone}
                  onChange={e => setReqForm(f => ({ ...f, contactPhone: e.target.value }))}
                  className="input"
                  placeholder="9876543210"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setReqModal(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={submitRequest} disabled={submitting} className="btn-primary flex-1 justify-center">
                {submitting ? 'Submitting…' : 'Submit Request'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
