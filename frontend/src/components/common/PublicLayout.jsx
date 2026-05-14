import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, Heart, ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Medicines', to: '/medicines' },
  { label: 'Emergency', to: '/emergency' },
  { label: 'AI Chat', to: '/ai-chat' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function PublicLayout() {
  const { user } = useAuth()
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-xl">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
              <Heart size={16} className="text-white fill-white" />
            </div>
            <span className="gradient-text">MedShare</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(l => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === l.to ? 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10' : 'text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-teal-50/50 dark:hover:bg-teal-500/5'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              <Link to="/dashboard" className="btn-primary text-sm py-2 px-4">
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm py-2 px-3 hidden sm:flex">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button onClick={() => setOpen(o => !o)} className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(l => (
                  <Link key={l.to} to={l.to} className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400 transition-all">
                    {l.label}
                  </Link>
                ))}
                {!user && (
                  <Link to="/login" className="px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">Login</Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-gray-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                <Heart size={16} className="text-white fill-white" />
              </div>
              <span className="font-display font-bold text-xl gradient-text">MedShare</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">AI-powered medicine redistribution platform connecting donors with those in need. Reducing wastage, improving access.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 font-display">Platform</h4>
            <ul className="space-y-2 text-sm">
              {[['Donate', '/register'], ['Request', '/register'], ['Emergency', '/emergency'], ['AI Chat', '/ai-chat']].map(([l, h]) => (
                <li key={l}><Link to={h} className="hover:text-teal-400 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 font-display">Company</h4>
            <ul className="space-y-2 text-sm">
              {[['About', '/about'], ['Contact', '/contact'], ['FAQ', '/faq'], ['Medicines', '/medicines']].map(([l, h]) => (
                <li key={l}><Link to={h} className="hover:text-teal-400 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} MedShare. Built with ❤️ to reduce medicine wastage.
        </div>
      </footer>
    </div>
  )
}
