import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Phone, AlertTriangle, CheckCircle, MapPin, ShieldCheck, RefreshCw } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { volunteerDemoData } from '../../utils/demoData'

export default function VolunteerDashboard() {
  const { user, updateUser } = useAuth()
  const [availability, setAvailability] = useState(user?.availability ?? true)
  const [demoData, setDemoData] = useState(volunteerDemoData)

  useEffect(() => {
    updateUser({ ...user, availability })
  }, [availability])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Volunteer Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Hello, {user?.name}. Lead emergency pickups and support nearby requests.</p>
        </div>
        <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-slate-50 dark:bg-slate-800/70 px-4 py-3">
          <span className="text-sm text-slate-500">Availability</span>
          <button
            onClick={() => setAvailability(a => !a)}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition ${availability ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-100'}`}
          >
            {availability ? 'Active' : 'Offline'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Nearby requests', value: demoData.nearbyRequests.length, color: 'from-fuchsia-500 to-violet-500', icon: AlertTriangle },
          { label: 'Active missions', value: demoData.activeMissions.length, color: 'from-teal-500 to-emerald-500', icon: MapPin },
          { label: 'Deliveries completed', value: demoData.completedDeliveries.length, color: 'from-sky-500 to-indigo-500', icon: CheckCircle },
        ].map((item, index) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="rounded-[1.75rem] bg-slate-950/90 border border-white/10 p-6 shadow-2xl shadow-cyan-500/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-[0.35em] text-slate-500">{item.label}</span>
              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white`}>
                <item.icon size={18} />
              </div>
            </div>
            <p className="text-4xl font-display font-bold text-white">{item.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-slate-50/90 dark:bg-slate-900/80 border border-white/10 p-6 shadow-xl shadow-black/10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm text-slate-500 uppercase tracking-[0.3em]">Nearby Requests</p>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Accept emergency pickups</h2>
            </div>
            <button onClick={() => setDemoData(volunteerDemoData)} className="btn-secondary text-sm gap-2">
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
          <div className="space-y-4">
            {demoData.nearbyRequests.map(req => (
              <div key={req.id} className="rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-800 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{req.medicineName}</p>
                    <p className="text-xs text-slate-500 mt-1">Requested by {req.requestedBy} · {req.location}</p>
                  </div>
                  <span className={`badge text-xs ${req.urgency === 'emergency' ? 'badge-red' : req.urgency === 'high' ? 'badge-yellow' : 'badge-teal'}`}>{req.urgency}</span>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-100 dark:bg-slate-900/70 p-3 text-sm text-slate-600 dark:text-slate-300">
                    <p className="font-medium text-slate-900 dark:text-white">{req.distance}</p>
                    <p className="text-xs">Distance</p>
                  </div>
                  <div className="rounded-2xl bg-slate-100 dark:bg-slate-900/70 p-3 text-sm text-slate-600 dark:text-slate-300">
                    <p className="font-medium text-slate-900 dark:text-white">{req.contactPhone}</p>
                    <p className="text-xs">Contact</p>
                  </div>
                  <button className="btn-primary text-sm w-full py-3">Request Pickup</button>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-slate-950/90 border border-white/10 p-6 shadow-2xl shadow-slate-900/10">
          <div className="mb-5">
            <p className="text-sm text-teal-300 uppercase tracking-[0.3em]">Volunteer network</p>
            <h2 className="text-xl font-semibold text-white">Support team contacts</h2>
          </div>
          <div className="space-y-4">
            {demoData.volunteers.map(vol => (
              <div key={vol.id} className="rounded-3xl bg-slate-900/80 p-4 border border-white/10 text-white shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{vol.name}</p>
                    <p className="text-sm text-slate-400">{vol.city} · {vol.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Status</p>
                    <p className={`font-semibold ${vol.availability ? 'text-emerald-300' : 'text-slate-400'}`}>{vol.availability ? 'Available' : 'Offline'}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-slate-400 text-sm">{vol.phone}</span>
                  <div className="flex gap-2">
                    <a href={`tel:${vol.phone.replace(/\s+/g, '')}`} className="btn-secondary text-xs px-3 py-2">Call</a>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(vol.location)}`} target="_blank" rel="noreferrer" className="btn-primary text-xs px-3 py-2">Location</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-slate-50/90 dark:bg-slate-900/80 border border-white/10 p-6 shadow-xl shadow-black/10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-sm text-slate-500 uppercase tracking-[0.3em]">Completed missions</p>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent deliveries</h2>
          </div>
          <span className="text-xs text-slate-500">Updated moments ago</span>
        </div>
        <div className="space-y-4">
          {demoData.completedDeliveries.map(item => (
            <div key={item.id} className="rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.medicineName}</p>
                  <p className="text-xs text-slate-500">Delivered to {item.deliveredTo}, {item.city}</p>
                </div>
                <span className="badge badge-green text-xs">Delivered</span>
              </div>
              <p className="text-xs text-slate-400 mt-3">{item.time}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}
