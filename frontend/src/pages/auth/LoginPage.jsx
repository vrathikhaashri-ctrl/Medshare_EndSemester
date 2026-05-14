import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Eye, EyeOff, Loader } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const roles = [
  { value: 'donor', label: 'Donor' },
  { value: 'ngo', label: 'NGO' },
  { value: 'pharmacy', label: 'Pharmacy' },
  { value: 'receiver', label: 'Receiver' },
  { value: 'volunteer', label: 'Volunteer' },
]

const roleRoutes = { admin: '/admin', donor: '/donor', ngo: '/ngo', pharmacy: '/pharmacy', receiver: '/receiver', volunteer: '/volunteer' }

const demoCredentials = [
  { label: 'Admin', email: 'admin@medshare.org', password: 'Admin@123', role: 'admin', color: 'from-purple-500 to-indigo-500' },
  { label: 'Donor', email: 'donor@medshare.org', password: 'Donor@123', role: 'donor', color: 'from-teal-500 to-emerald-500' },
  { label: 'NGO', email: 'ngo@medshare.org', password: 'NGO@1234', role: 'ngo', color: 'from-blue-500 to-cyan-500' },
  { label: 'Receiver', email: 'receiver@medshare.org', password: 'Recv@1234', role: 'receiver', color: 'from-rose-500 to-pink-500' },
  { label: 'Volunteer', email: 'volunteer@medshare.org', password: 'Vol@1234', role: 'volunteer', color: 'from-fuchsia-500 to-violet-500' },
]

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'donor' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(form.email, form.password, form.role)
      navigate(roleRoutes[user.role] || '/dashboard')
    } catch (err) {
      toast.error(err.message || err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (cred) => {
    setForm({ email: cred.email, password: cred.password, role: cred.role })
  }

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-700 relative overflow-hidden flex-col justify-center items-center p-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative text-center text-white">
          <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Heart size={36} className="fill-white text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-4">MedShare</h1>
          <p className="text-teal-100 text-lg max-w-sm leading-relaxed">AI-powered medicine redistribution. Every donation saves a life.</p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            {[['2,840+', 'Medicines Shared'], ['127+', 'NGOs'], ['48K+', 'Lives Impacted'], ['94%', 'AI Accuracy']].map(([n, l]) => (
              <div key={l} className="bg-white/10 backdrop-blur rounded-2xl p-4 text-left">
                <div className="text-2xl font-display font-bold">{n}</div>
                <div className="text-sm text-teal-100">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-slate-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
              <Heart size={20} className="fill-white text-white" />
            </div>
            <span className="font-display font-bold text-2xl gradient-text">MedShare</span>
          </div>

          <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome back</h2>
          <p className="text-slate-400 mb-8">Sign in to your account</p>

          {/* Demo credentials */}
          <div className="mb-6">
            <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wider">Quick Demo Login</p>
            <div className="grid grid-cols-2 gap-2">
              {demoCredentials.map(cred => (
                <button
                  key={cred.label}
                  onClick={() => fillDemo(cred)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r ${cred.color} hover:opacity-90 transition-opacity text-left`}
                >
                  {cred.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Role</label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map(role => (
                  <button
                    key={role.value}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, role: role.value }))}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition ${form.role === role.value ? 'bg-teal-500 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
                <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold text-base hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-500/30 disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? <><Loader size={18} className="animate-spin" /> Signing in…</> : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal-400 hover:text-teal-300 font-semibold">
              Create one
            </Link>
          </p>

          <Link to="/" className="block text-center text-slate-500 text-sm mt-3 hover:text-slate-300 transition-colors">
            ← Back to home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
