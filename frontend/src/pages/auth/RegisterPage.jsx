import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, EyeOff, Loader, User, Building, ShieldCheck, HeartPulse, Package } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const roles = [
  { value: 'donor', label: 'Donor', desc: 'Donate unused medicines', color: 'from-teal-500 to-emerald-500', icon: User },
  { value: 'ngo', label: 'NGO', desc: 'Request medicines for camps', color: 'from-blue-500 to-cyan-500', icon: Building },
  { value: 'pharmacy', label: 'Pharmacy', desc: 'Upload surplus stock', color: 'from-orange-500 to-amber-500', icon: Package },
  { value: 'receiver', label: 'Receiver', desc: 'Search & request medicines', color: 'from-rose-500 to-pink-500', icon: HeartPulse },
  { value: 'volunteer', label: 'Volunteer', desc: 'Help with medicine pickups', color: 'from-fuchsia-500 to-violet-500', icon: ShieldCheck },
]

const roleRoutes = { donor: '/donor', ngo: '/ngo', pharmacy: '/pharmacy', receiver: '/receiver', volunteer: '/volunteer' }

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'donor', phone: '', organization: '', city: '', area: '', availability: true })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      const user = await register(form)
      navigate(roleRoutes[user.role] || '/dashboard')
    } catch (err) {
      toast.error(err.message || err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 relative overflow-hidden flex-col justify-center items-center p-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative text-white text-center">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-8">
            <Heart size={36} className="fill-white text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-4">Join MedShare</h1>
          <p className="text-teal-100 text-lg max-w-sm leading-relaxed">Be part of India's largest AI-powered medicine redistribution network.</p>

          <div className="mt-12 space-y-3">
            {['✓ AI-powered medicine screening', '✓ Real-time demand prediction', '✓ Zero wastage guarantee', '✓ Transparent distribution'].map(t => (
              <p key={t} className="text-teal-100 text-sm">{t}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-900 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md py-8"
        >
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
              <Heart size={20} className="fill-white text-white" />
            </div>
            <span className="font-display font-bold text-2xl gradient-text">MedShare</span>
          </div>

          <h2 className="text-3xl font-display font-bold text-white mb-2">Create account</h2>
          <p className="text-slate-400 mb-6">Join the movement to reduce medicine wastage</p>

          {/* Role selector */}
          <div className="mb-6">
            <p className="text-sm font-medium text-slate-300 mb-3">I want to join as a…</p>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(r => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, role: r.value }))}
                  className={`p-3 rounded-xl border-2 text-left transition-all ${
                    form.role === r.value
                      ? 'border-teal-500 bg-teal-500/10'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className={`text-sm font-bold text-white mb-0.5`}>{r.label}</div>
                  <div className="text-xs text-slate-400">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
              <input type="text" value={form.name} onChange={set('name')} required placeholder="Ravi Kumar" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={set('email')} required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label>
                <input type="tel" value={form.phone} onChange={set('phone')} placeholder="9876543210" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
              </div>
              {['ngo', 'pharmacy'].includes(form.role) && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Organization</label>
                  <input type="text" value={form.organization} onChange={set('organization')} placeholder="Org name" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
                </div>
              )}
            </div>

            {form.role === 'volunteer' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">City</label>
                    <input type="text" value={form.city} onChange={set('city')} placeholder="City" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Local area</label>
                    <input type="text" value={form.area} onChange={set('area')} placeholder="Neighborhood" className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => setForm(f => ({ ...f, availability: !f.availability }))} className={`px-4 py-2 rounded-full text-sm font-semibold transition ${form.availability ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-200'}`}>
                    {form.availability ? 'Available for pickups' : 'Currently unavailable'}
                  </button>
                  <p className="text-sm text-slate-400">Toggle if you want to help with nearby requests.</p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={set('password')} required placeholder="Min 6 characters" className="w-full px-4 py-3 pr-12 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
                <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold text-base hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-500/30 disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <><Loader size={18} className="animate-spin" /> Creating account…</> : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-400 hover:text-teal-300 font-semibold">Sign in</Link>
          </p>
          <Link to="/" className="block text-center text-slate-500 text-sm mt-2 hover:text-slate-300 transition-colors">← Back to home</Link>
        </motion.div>
      </div>
    </div>
  )
}
