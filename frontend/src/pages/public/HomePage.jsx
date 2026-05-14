import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Heart, Shield, Zap, Globe, ArrowRight, Star,
  Package, Users, Activity, CheckCircle, AlertTriangle,
  TrendingUp, Pill, ChevronDown
} from 'lucide-react'
import api from '../../services/api'

// ── Animated counter ──────────────────────────────────────────────────────────
function Counter({ target, label, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const step = target / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, target)
      setCount(Math.floor(current))
      if (current >= target) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold gradient-text">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">{label}</div>
    </div>
  )
}

const features = [
  { icon: Shield, title: 'AI Authenticity Screening', desc: 'Every donated medicine is auto-scanned by our AI for suspicious entries, fake batch numbers, and expiry anomalies.', color: 'from-purple-500 to-indigo-500' },
  { icon: Zap, title: 'Real-time Demand Prediction', desc: 'ML models predict medicine demand across regions, ensuring critical medicines reach those who need them first.', color: 'from-teal-500 to-cyan-500' },
  { icon: Globe, title: 'Nationwide Distribution', desc: 'Connect with NGOs, hospitals, and pharmacies across India to redistribute medicines where they\'re needed most.', color: 'from-emerald-500 to-green-500' },
  { icon: AlertTriangle, title: 'Expiry Risk Detection', desc: 'Proactive alerts for medicines nearing expiry ensure zero wastage and timely redistribution.', color: 'from-orange-500 to-amber-500' },
  { icon: Users, title: 'Multi-role Platform', desc: 'Donors, NGOs, pharmacies, and receivers — each with dedicated dashboards and role-specific features.', color: 'from-rose-500 to-pink-500' },
  { icon: Activity, title: 'Smart Recommendations', desc: 'Our AI engine matches receivers with the most relevant available medicines based on urgency and location.', color: 'from-blue-500 to-violet-500' },
]

const steps = [
  { n: '01', title: 'Donate', desc: 'Upload unused medicines with photos. Our AI screens every entry instantly.' },
  { n: '02', title: 'Verify', desc: 'Admins review AI-flagged items. Approved medicines go live on the platform.' },
  { n: '03', title: 'Request', desc: 'NGOs and receivers search and request medicines. Emergency cases are prioritized.' },
  { n: '04', title: 'Impact', desc: 'Medicines reach those in need. Real-time tracking keeps everyone informed.' },
]

const testimonials = [
  { name: 'Dr. Anitha Rajan', role: 'Medical Director, HealthCare India', text: 'MedShare has transformed how we source medicines for rural camps. The AI screening gives us complete confidence in every donation.', stars: 5 },
  { name: 'Ramesh Pillai', role: 'Donor, Chennai', text: 'I used to throw away unused medicines. Now they help real people. The platform is incredibly easy to use.', stars: 5 },
  { name: 'Sunita Mehta', role: 'NGO Coordinator, Mumbai', text: 'Emergency requests get fulfilled within hours now. The platform has saved lives we can actually name.', stars: 5 },
]

export default function HomePage() {
  const [medicines, setMedicines] = useState([])
  const heroRef = useRef(null)

  useEffect(() => {
    api.get('/medicines?status=approved&limit=4').then(({ data }) => {
      setMedicines(data.medicines || [])
    }).catch(() => {})
  }, [])

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' } })
  }

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center mesh-bg overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-teal-400/20 dark:bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-400/15 dark:bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-300/5 rounded-full blur-3xl" />
          {/* Floating pills */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                width: Math.random() * 40 + 10,
                height: Math.random() * 40 + 10,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: i % 2 === 0 ? '#14b8a6' : '#10b981',
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 text-sm font-semibold mb-6"
            >
              <Zap size={14} className="fill-current" />
              AI-Powered Medicine Redistribution
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-slate-900 dark:text-white"
            >
              Medicine{' '}
              <span className="gradient-text">shouldn't</span>{' '}
              go to waste
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg"
            >
              MedShare uses artificial intelligence to connect medicine donors with NGOs, hospitals, and patients who need them — reducing wastage and saving lives.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/register" className="btn-primary text-base px-6 py-3 glow-teal">
                Start Donating <ArrowRight size={18} />
              </Link>
              <Link to="/medicines" className="btn-secondary text-base px-6 py-3">
                Browse Medicines
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400"
            >
              {[['500+', 'Medicines shared'], ['50+', 'Partner NGOs'], ['10K+', 'Lives impacted']].map(([n, l]) => (
                <div key={l} className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-teal-500" />
                  <span><b className="text-slate-700 dark:text-slate-200">{n}</b> {l}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="animated-border p-8 rounded-3xl shadow-2xl shadow-teal-500/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg">
                    <Pill size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-slate-900 dark:text-white">Paracetamol 500mg</p>
                    <p className="text-sm text-slate-500">500 tablets · Approved ✓</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'AI Demand Score', value: 95, color: 'bg-teal-500' },
                    { label: 'Expiry Risk', value: 15, color: 'bg-green-500' },
                    { label: 'Distribution Ready', value: 100, color: 'bg-emerald-500' },
                  ].map(({ label, value, color }) => (
                    <div key={label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-400">{label}</span>
                        <span className="font-semibold text-slate-900 dark:text-white">{value}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ delay: 0.8, duration: 1 }}
                          className={`h-full ${color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[['12', 'Donors'], ['48', 'Receivers'], ['3', 'NGOs']].map(([n, l]) => (
                    <div key={l} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                      <div className="font-display font-bold text-lg text-teal-600 dark:text-teal-400">{n}</div>
                      <div className="text-xs text-slate-500">{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass px-4 py-2 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  AI Screening Active
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-6 glass px-4 py-2 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  <AlertTriangle size={14} className="text-orange-500" />
                  3 Expiry Alerts
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <a href="#stats" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400">
          <ChevronDown size={24} />
        </a>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <section id="stats" className="py-20 bg-gradient-to-r from-teal-600 to-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          <Counter target={2840} label="Medicines Shared" suffix="+" />
          <Counter target={127} label="Partner NGOs" suffix="+" />
          <Counter target={48600} label="Lives Impacted" suffix="+" />
          <Counter target={94} label="AI Accuracy" suffix="%" />
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="badge badge-teal text-sm mb-4">Simple Process</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mt-2">
              How MedShare <span className="gradient-text">Works</span>
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Four simple steps to turn your unused medicines into someone else's lifeline.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-teal-500/0 via-teal-500 to-teal-500/0" />
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.15}
                className="text-center"
              >
                <div className="relative inline-flex w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 items-center justify-center mb-4 shadow-lg shadow-teal-500/30 mx-auto">
                  <span className="font-display font-bold text-2xl text-white">{step.n}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 dark:bg-gray-950 mesh-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="badge badge-teal text-sm mb-4">Powered by AI</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mt-2">
              Platform <span className="gradient-text">Features</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.1}
                whileHover={{ y: -4 }}
                className="card group hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE MEDICINES ─────────────────────────────────────────────────── */}
      {medicines.length > 0 && (
        <section className="py-24 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="badge badge-green text-sm mb-3">Live Now</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                  Available <span className="gradient-text">Medicines</span>
                </h2>
              </div>
              <Link to="/medicines" className="btn-ghost hidden sm:flex">
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {medicines.map((med, i) => (
                <motion.div
                  key={med._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card medicine-card"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center mb-3">
                    <Pill size={18} className="text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{med.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{med.quantity} {med.unit} · {med.category}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="badge badge-green text-xs">Available</span>
                    {med.isEmergency && <span className="badge badge-red text-xs">🚨 Emergency</span>}
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{med.location?.city || 'India'}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white">
              Real <span className="gradient-text">Stories</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.15}
                className="card"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Join the Movement.<br />Save Lives Today.
            </h2>
            <p className="text-teal-100 text-lg mb-8 leading-relaxed">
              Every unused medicine can be someone's lifeline. Join 2,000+ donors already making a difference with MedShare.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="px-8 py-4 bg-white text-teal-700 font-bold rounded-xl hover:bg-teal-50 transition-all shadow-xl text-base">
                Start Donating →
              </Link>
              <Link to="/emergency" className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all text-base">
                Emergency Request
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
