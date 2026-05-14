import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Package, AlertTriangle, FileText, CheckCircle, Clock, Send, Zap } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { receiverDemoData } from '../../utils/demoData'

export default function ReceiverDashboard() {
  const { user } = useAuth()
  const [medicines, setMedicines] = useState([])
  const [myRequests, setMyRequests] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [reqModal, setReqModal] = useState(null)
  const [emergencyModal, setEmergencyModal] = useState(false)
  const [reqForm, setReqForm] = useState({ quantity: '', reason: '', urgency: 'medium', contactPhone: '' })
  const [emergencyForm, setEmergencyForm] = useState({ medicineName: '', quantity: '', reason: '', contactPhone: '' })
  const [submitting, setSubmitting] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [medRes, reqRes] = await Promise.all([
        api.get(`/medicines?status=approved&search=${search}&limit=12`),
        api.get('/requests/my'),
      ])
      setMedicines(medRes.data.medicines || [])
      setMyRequests(reqRes.data.requests || [])
    } catch {
      setMedicines(receiverDemoData.medicines)
      setMyRequests(receiverDemoData.myRequests)
    }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [search])

  const submitRequest = async (isEmergency = false) => {
    setSubmitting(true)
    try {
      const payload = isEmergency
        ? { ...emergencyForm, quantity: Number(emergencyForm.quantity), urgency: 'emergency' }
        : {
          medicineName: reqModal.name,
          medicine: reqModal._id,
          quantity: Number(reqForm.quantity),
          reason: reqForm.reason,
          urgency: reqForm.urgency,
          contactPhone: reqForm.contactPhone,
        }
      await api.post('/requests', payload)
      toast.success(isEmergency ? '🚨 Emergency request sent!' : 'Request submitted!')
      setReqModal(null)
      setEmergencyModal(false)
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit')
    } finally { setSubmitting(false) }
  }

  const stats = {
    total: myRequests.length,
    pending: myRequests.filter(r => r.status === 'pending').length,
    fulfilled: myRequests.filter(r => r.status === 'fulfilled').length,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Find Medicines</h1>
          <p className="text-sm text-slate-500">Hello, {user?.name}. Search available medicines near you.</p>
        </div>
        <button
          onClick={() => { setEmergencyModal(true); setEmergencyForm({ medicineName: '', quantity: '', reason: '', contactPhone: user?.phone || '' }) }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-all shadow-lg shadow-red-500/30"
        >
          <AlertTriangle size={15} /> Emergency
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'My Requests', value: stats.total, color: 'from-blue-500 to-indigo-500', icon: FileText },
          { label: 'Pending', value: stats.pending, color: 'from-orange-500 to-amber-500', icon: Clock },
          { label: 'Fulfilled', value: stats.fulfilled, color: 'from-green-500 to-emerald-500', icon: CheckCircle },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-2`}>
              <s.icon size={16} className="text-white" />
            </div>
            <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search for a medicine by name..."
            className="input pl-10"
          />
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-44 rounded-xl" />)}
          </div>
        ) : medicines.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p>No medicines found for "{search}"</p>
            <button onClick={() => { setEmergencyForm(f => ({ ...f, medicineName: search })); setEmergencyModal(true) }} className="mt-3 text-teal-500 hover:text-teal-600 text-sm font-medium">
              Submit a request for this medicine →
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {medicines.map((med, i) => (
              <motion.div
                key={med._id || med.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-teal-500/60 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                    <Package size={16} className="text-white" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {med.isEmergency && <span className="badge badge-red text-xs">🚨</span>}
                    <span className="badge badge-green text-xs">Available</span>
                  </div>
                </div>
                <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{med.name}</h4>
                {med.genericName && <p className="text-xs text-slate-400 mt-0.5">{med.genericName}</p>}
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-slate-500">{med.quantity} {med.unit} · <span className="capitalize">{med.category}</span></p>
                  <p className="text-xs text-slate-400">{med.location?.city || 'India'}</p>
                  {med.description && <p className="text-xs text-slate-400 line-clamp-2">{med.description}</p>}
                </div>
                <button
                  onClick={() => { setReqModal(med); setReqForm({ quantity: '', reason: '', urgency: 'medium', contactPhone: user?.phone || '' }) }}
                  className="mt-3 w-full btn-primary text-xs py-2 justify-center"
                >
                  <Send size={12} /> Request This Medicine
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* My Requests */}
      {myRequests.length > 0 && (
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">My Request History</h3>
          <div className="space-y-3">
            {myRequests.map(req => (
              <div key={req._id || req.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-slate-900 dark:text-white">{req.medicineName}</p>
                    {req.urgency === 'emergency' && <span className="text-red-500 text-xs">🚨</span>}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">Qty: {req.quantity} · {new Date(req.createdAt).toLocaleDateString()}</p>
                  {req.adminNotes && <p className="text-xs text-orange-500 mt-0.5">{req.adminNotes}</p>}
                </div>
                <span className={`badge text-xs ${req.status === 'fulfilled' ? 'badge-green' : req.status === 'approved' ? 'badge-blue' : req.status === 'rejected' ? 'badge-red' : 'badge-yellow'}`}>
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Request Medicine Modal */}
      {reqModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setReqModal(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">Request: {reqModal.name}</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity *</label>
                <input type="number" value={reqForm.quantity} onChange={e => setReqForm(f => ({ ...f, quantity: e.target.value }))} max={reqModal.quantity} min="1" className="input" placeholder={`Max ${reqModal.quantity}`} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Reason *</label>
                <textarea value={reqForm.reason} onChange={e => setReqForm(f => ({ ...f, reason: e.target.value }))} className="input resize-none h-16 text-sm" placeholder="Why do you need this medicine?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Urgency</label>
                <select value={reqForm.urgency} onChange={e => setReqForm(f => ({ ...f, urgency: e.target.value }))} className="input">
                  {['low', 'medium', 'high', 'emergency'].map(u => <option key={u} value={u} className="capitalize">{u}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contact Phone</label>
                <input type="tel" value={reqForm.contactPhone} onChange={e => setReqForm(f => ({ ...f, contactPhone: e.target.value }))} className="input" placeholder="9876543210" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setReqModal(null)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => submitRequest(false)} disabled={submitting} className="btn-primary flex-1 justify-center">
                {submitting ? 'Sending…' : 'Submit Request'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Emergency Modal */}
      {emergencyModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setEmergencyModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md border-2 border-red-500/50"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={20} className="text-red-500" />
              <h3 className="font-display font-bold text-xl text-red-600 dark:text-red-400">Emergency Request</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Medicine Name *</label>
                <input type="text" value={emergencyForm.medicineName} onChange={e => setEmergencyForm(f => ({ ...f, medicineName: e.target.value }))} className="input" placeholder="e.g. Insulin Glargine" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity Needed *</label>
                <input type="number" value={emergencyForm.quantity} onChange={e => setEmergencyForm(f => ({ ...f, quantity: e.target.value }))} className="input" min="1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Emergency Reason *</label>
                <textarea value={emergencyForm.reason} onChange={e => setEmergencyForm(f => ({ ...f, reason: e.target.value }))} className="input resize-none h-16 text-sm" placeholder="Describe the emergency..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contact Phone *</label>
                <input type="tel" value={emergencyForm.contactPhone} onChange={e => setEmergencyForm(f => ({ ...f, contactPhone: e.target.value }))} className="input" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setEmergencyModal(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={() => submitRequest(true)} disabled={submitting} className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all flex items-center justify-center gap-2">
                {submitting ? 'Sending…' : <><AlertTriangle size={15} /> Send Emergency Request</>}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
