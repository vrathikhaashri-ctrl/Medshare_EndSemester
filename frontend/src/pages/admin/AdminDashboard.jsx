import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Users, Package, Clock, AlertTriangle, TrendingUp,
  CheckCircle, XCircle, Eye, RefreshCw, Activity, Pill
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'

const COLORS = ['#14b8a6', '#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card flex items-start gap-4"
    >
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
        <Icon size={22} className="text-white" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-slate-900 dark:text-white">{value}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        {sub && <p className="text-xs text-teal-500 mt-0.5">{sub}</p>}
      </div>
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [medicines, setMedicines] = useState([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState({})

  const fetchData = async () => {
    setLoading(true)
    try {
      const [dashRes, medRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/medicines?status=pending&limit=10'),
      ])
      setStats(dashRes.data.stats)
      setMedicines(medRes.data.medicines || [])
      setRequests(dashRes.data.recentRequests || [])
    } catch (err) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const handleApprove = async (id) => {
    setActionLoading(l => ({ ...l, [id]: 'approve' }))
    try {
      await api.put(`/medicines/${id}/approve`)
      toast.success('Medicine approved!')
      setMedicines(m => m.filter(x => x._id !== id))
    } catch { toast.error('Failed to approve') }
    finally { setActionLoading(l => ({ ...l, [id]: null })) }
  }

  const handleReject = async (id) => {
    const reason = prompt('Rejection reason:')
    if (!reason) return
    setActionLoading(l => ({ ...l, [id]: 'reject' }))
    try {
      await api.put(`/medicines/${id}/reject`, { reason })
      toast.success('Medicine rejected')
      setMedicines(m => m.filter(x => x._id !== id))
    } catch { toast.error('Failed to reject') }
    finally { setActionLoading(l => ({ ...l, [id]: null })) }
  }

  const roleChartData = stats?.roleStats?.map(r => ({ name: r._id, value: r.count })) || []
  const statusChartData = stats?.statusStats?.map(s => ({ name: s._id, count: s.count })) || []

  if (loading) return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Platform overview and medicine management</p>
        </div>
        <button onClick={fetchData} className="btn-secondary text-sm gap-2">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Users" value={stats?.totalUsers || 0} color="from-blue-500 to-indigo-500" />
        <StatCard icon={Package} label="Total Medicines" value={stats?.totalMedicines || 0} color="from-teal-500 to-emerald-500" />
        <StatCard icon={Clock} label="Pending Approval" value={stats?.pendingApprovals || 0} color="from-orange-500 to-amber-500" sub="Needs review" />
        <StatCard icon={Activity} label="Total Requests" value={stats?.totalRequests || 0} color="from-purple-500 to-pink-500" />
        <StatCard icon={AlertTriangle} label="Emergency Requests" value={stats?.emergencyRequests || 0} color="from-red-500 to-rose-500" sub="High priority" />
        <StatCard icon={Eye} label="AI Flagged" value={stats?.suspiciousMedicines || 0} color="from-amber-500 to-yellow-500" sub="Needs attention" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Medicine Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={statusChartData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', fontSize: 12 }} />
              <Bar dataKey="count" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Users by Role</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={roleChartData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                {roleChartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '12px', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pending medicines */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Pending Medicine Approvals</h3>
          <span className="badge badge-yellow">{medicines.length} pending</span>
        </div>

        {medicines.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <CheckCircle size={40} className="mx-auto mb-3 text-green-500 opacity-50" />
            <p className="font-medium">All medicines reviewed!</p>
            <p className="text-sm mt-1">No pending approvals at this time.</p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  {['Medicine', 'Donor', 'Category', 'Qty', 'Expiry', 'AI Flag', 'Actions'].map(h => (
                    <th key={h} className="pb-3 text-left font-medium text-slate-500 dark:text-slate-400 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                {medicines.map(med => (
                  <tr key={med._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                          <Pill size={14} className="text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{med.name}</p>
                          <p className="text-xs text-slate-400">{med.batchNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{med.donatedBy?.name || 'Unknown'}</td>
                    <td className="py-3 pr-4"><span className="badge badge-teal capitalize">{med.category}</span></td>
                    <td className="py-3 pr-4 text-slate-700 dark:text-slate-200">{med.quantity}</td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 text-xs">{new Date(med.expiryDate).toLocaleDateString()}</td>
                    <td className="py-3 pr-4">
                      {med.aiFlags?.isSuspicious
                        ? <span className="badge badge-red">⚠ Suspicious</span>
                        : <span className="badge badge-green">✓ Clear</span>
                      }
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(med._id)}
                          disabled={!!actionLoading[med._id]}
                          className="p-1.5 rounded-lg bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-500/30 transition-all"
                          title="Approve"
                        >
                          <CheckCircle size={16} />
                        </button>
                        <button
                          onClick={() => handleReject(med._id)}
                          disabled={!!actionLoading[med._id]}
                          className="p-1.5 rounded-lg bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-500/30 transition-all"
                          title="Reject"
                        >
                          <XCircle size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent requests */}
      {requests.length > 0 && (
        <div className="card">
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Recent Requests</h3>
          <div className="space-y-3">
            {requests.map(req => (
              <div key={req._id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    req.urgency === 'emergency' ? 'bg-red-500 animate-pulse' :
                    req.urgency === 'high' ? 'bg-orange-500' : 'bg-teal-500'
                  }`} />
                  <div>
                    <p className="font-medium text-sm text-slate-900 dark:text-white">{req.medicineName}</p>
                    <p className="text-xs text-slate-500">{req.requestedBy?.name} · {formatDistanceToNow(new Date(req.createdAt), { addSuffix: true })}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge text-xs ${
                    req.urgency === 'emergency' ? 'badge-red' :
                    req.urgency === 'high' ? 'badge-yellow' : 'badge-teal'
                  }`}>{req.urgency}</span>
                  <span className={`badge text-xs ${req.status === 'pending' ? 'badge-yellow' : req.status === 'fulfilled' ? 'badge-green' : 'badge-blue'}`}>
                    {req.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
