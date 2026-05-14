// AboutPage.jsx
import { motion } from 'framer-motion'
import { Heart, Shield, Zap, Globe, Target, Award } from 'lucide-react'

export default function AboutPage() {
  const team = [
    { name: 'Dr. Priya Rajan', role: 'CEO & Co-founder', bg: 'from-teal-500 to-emerald-500' },
    { name: 'Arjun Mehta', role: 'CTO & AI Lead', bg: 'from-blue-500 to-cyan-500' },
    { name: 'Sunita Pillai', role: 'Head of Operations', bg: 'from-purple-500 to-indigo-500' },
    { name: 'Ravi Kumar', role: 'NGO Relations', bg: 'from-orange-500 to-amber-500' },
  ]

  return (
    <div className="min-h-screen pt-20 bg-slate-50 dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-to-br from-teal-600 to-emerald-600 py-20 px-4 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-5">
            <Heart size={30} className="fill-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About MedShare</h1>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">We're on a mission to eliminate medicine wastage and democratize healthcare access using artificial intelligence.</p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="badge badge-teal mb-3">Our Mission</span>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-4">Medicine shouldn't go to waste when lives are at stake</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">India wastes over ₹5,000 crore worth of medicines annually, while millions lack access to basic healthcare. MedShare bridges this gap by creating a transparent, AI-verified marketplace where unused medicines reach those in need.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Target, label: 'Zero Wastage Goal', color: 'from-teal-500 to-emerald-500' },
              { icon: Shield, label: 'AI Verified Safety', color: 'from-blue-500 to-indigo-500' },
              { icon: Globe, label: 'Pan-India Reach', color: 'from-purple-500 to-pink-500' },
              { icon: Award, label: 'Certified Platform', color: 'from-orange-500 to-amber-500' },
            ].map(item => (
              <div key={item.label} className="card text-center p-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-2`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white text-center mb-10">Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card text-center">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${member.bg} flex items-center justify-center mx-auto mb-3 text-white font-display font-bold text-2xl`}>
                  {member.name[0]}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
