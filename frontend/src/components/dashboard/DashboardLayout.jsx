import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Heart, Package, Users, Bell, Settings,
  LogOut, Menu, X, Sun, Moon, ChevronRight, AlertTriangle,
  PlusCircle, Search, TrendingUp, FileText, Activity, Pill, ShieldCheck
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import NotificationBell from './NotificationBell'

const sidebarConfig = {
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/admin' },
    { icon: Package, label: 'Medicines', to: '/admin/medicines' },
    { icon: Users, label: 'Users', to: '/admin/users' },
    { icon: FileText, label: 'Requests', to: '/admin/requests' },
    { icon: AlertTriangle, label: 'AI Alerts', to: '/admin/ai-alerts' },
    { icon: TrendingUp, label: 'Analytics', to: '/admin/analytics' },
  ],
  donor: [
    { icon: LayoutDashboard, label: 'Overview', to: '/donor' },
    { icon: PlusCircle, label: 'Donate Medicine', to: '/donor/donate' },
    { icon: Package, label: 'My Donations', to: '/donor/donations' },
    { icon: Activity, label: 'Nearby NGOs', to: '/donor/ngos' },
  ],
  ngo: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/ngo' },
    { icon: Search, label: 'Find Medicines', to: '/ngo/search' },
    { icon: FileText, label: 'My Requests', to: '/ngo/requests' },
    { icon: Package, label: 'Inventory', to: '/ngo/inventory' },
  ],
  pharmacy: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/pharmacy' },
    { icon: Pill, label: 'Surplus Upload', to: '/pharmacy/upload' },
    { icon: Package, label: 'Inventory', to: '/pharmacy/inventory' },
    { icon: FileText, label: 'Requests', to: '/pharmacy/requests' },
  ],
  receiver: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/receiver' },
    { icon: Search, label: 'Search Medicines', to: '/receiver/search' },
    { icon: FileText, label: 'My Requests', to: '/receiver/requests' },
    { icon: AlertTriangle, label: 'Emergency Request', to: '/receiver/emergency' },
  ],
  volunteer: [
    { icon: LayoutDashboard, label: 'Overview', to: '/volunteer' },
    { icon: Search, label: 'Nearby Requests', to: '/volunteer' },
    { icon: ShieldCheck, label: 'Active Missions', to: '/volunteer' },
    { icon: Heart, label: 'Support Team', to: '/volunteer' },
  ],
}

const roleColors = {
  admin: 'from-purple-500 to-indigo-500',
  donor: 'from-teal-500 to-emerald-500',
  ngo: 'from-blue-500 to-cyan-500',
  pharmacy: 'from-orange-500 to-amber-500',
  receiver: 'from-rose-500 to-pink-500',
  volunteer: 'from-fuchsia-500 to-violet-500',
}

export default function DashboardLayout({ children, role }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const links = sidebarConfig[role] || []
  const gradient = roleColors[role] || 'from-teal-500 to-emerald-500'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const SidebarContent = ({ mobile = false }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-slate-200 dark:border-slate-700/50 ${collapsed && !mobile ? 'justify-center' : ''}`}>
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
          <Heart size={18} className="text-white fill-white" />
        </div>
        {(!collapsed || mobile) && (
          <div>
            <span className="font-display font-bold text-lg gradient-text">MedShare</span>
            <div className={`text-xs capitalize font-medium px-1.5 py-0.5 rounded-full bg-gradient-to-r ${gradient} text-white w-fit`}>{role}</div>
          </div>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {links.map(({ icon: Icon, label, to }) => {
          const active = location.pathname === to || (to !== '/' + role && location.pathname.startsWith(to))
          return (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-sm
                ${active
                  ? `bg-gradient-to-r ${gradient} text-white shadow-lg`
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                }
                ${collapsed && !mobile ? 'justify-center' : ''}
              `}
              title={collapsed && !mobile ? label : ''}
            >
              <Icon size={18} className="flex-shrink-0" />
              {(!collapsed || mobile) && <span>{label}</span>}
              {(!collapsed || mobile) && active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          )
        })}
      </nav>

      {/* User + actions */}
      <div className="px-3 py-4 border-t border-slate-200 dark:border-slate-700/50 space-y-1">
        <button onClick={toggle} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all text-sm font-medium ${collapsed && !mobile ? 'justify-center' : ''}`}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          {(!collapsed || mobile) && <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all text-sm font-medium ${collapsed && !mobile ? 'justify-center' : ''}`}>
          <LogOut size={18} />
          {(!collapsed || mobile) && <span>Logout</span>}
        </button>

        {(!collapsed || mobile) && (
          <div className="mt-2 px-3 py-3 rounded-xl bg-slate-100 dark:bg-slate-700/50 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-gray-950 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className={`hidden md:flex flex-col flex-shrink-0 bg-white dark:bg-slate-800/80 border-r border-slate-200 dark:border-slate-700/50 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-800 z-50 md:hidden flex flex-col"
            >
              <SidebarContent mobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-white dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/50 flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <button onClick={() => setMobileOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
              <Menu size={20} className="text-slate-600 dark:text-slate-400" />
            </button>
            <button onClick={() => setCollapsed(c => !c)} className="hidden md:flex p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
              <Menu size={18} className="text-slate-600 dark:text-slate-400" />
            </button>
            <Link to="/" className="text-sm text-slate-500 hover:text-teal-500 transition-colors">← Back to site</Link>
          </div>

          <div className="flex items-center gap-2">
            <NotificationBell />
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-sm`}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
