import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'Who can donate medicines on MedShare?', a: 'Anyone can donate! Individuals with unused medicines, pharmacies with surplus stock, hospitals, and clinics can all donate through MedShare. Simply register as a Donor or Pharmacy and submit your medicines through the dashboard.' },
  { q: 'How does the AI screening work?', a: 'Our AI analyzes every donation for potential issues including suspicious batch numbers, expired medicines, unusually large quantities, and other anomalies. It also predicts demand scores and expiry risks to prioritize distribution.' },
  { q: 'Is it legal to donate unused medicines?', a: 'Yes, donating unused, unexpired, sealed medicines is legal in India. Our platform ensures all donated medicines meet safety standards and are verified before distribution.' },
  { q: 'How are donated medicines distributed?', a: 'Approved medicines are made visible on the platform. Registered NGOs, hospitals, and receivers can then search for and request specific medicines. Admins coordinate distribution based on urgency and need.' },
  { q: 'What types of medicines can I donate?', a: 'You can donate tablets, capsules, syrups, injections, inhalers, ointments, and other forms. Medicines must be unopened, unexpired, and within 3 months of expiry date minimum.' },
  { q: 'How long does the approval process take?', a: 'Our AI screens submissions instantly. Admin review typically happens within 24-48 hours. Emergency donations are prioritized and reviewed within 2-4 hours.' },
  { q: 'Can I track my donation after submitting?', a: 'Yes! Your Donor Dashboard shows real-time status of all your donations — from submission through review, approval, and final distribution.' },
  { q: 'What is an Emergency Request?', a: 'Emergency requests are high-priority medicine requests from patients or NGOs facing urgent medical needs. These are highlighted for admins and pharmacies to fulfill as quickly as possible.' },
  { q: 'Are there any charges for using MedShare?', a: 'MedShare is completely free for donors, receivers, and NGOs. We are a non-profit initiative sustained by partner organizations and grants.' },
  { q: 'How does MedShare ensure medicine safety?', a: 'Multi-layer safety: AI screening for anomalies, admin verification, expiry date validation, batch number verification, and image review of physical packaging.' },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all">
        <span className="font-semibold text-sm text-slate-900 dark:text-white pr-4">{q}</span>
        <ChevronDown size={18} className={`text-slate-400 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQPage() {
  return (
    <div className="min-h-screen pt-20 bg-slate-50 dark:bg-gray-950">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 py-16 px-4 text-white text-center">
        <h1 className="text-4xl font-display font-bold mb-3">Frequently Asked Questions</h1>
        <p className="text-purple-100">Everything you need to know about MedShare.</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} viewport={{ once: true }}>
              <FAQItem {...faq} />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">Still have questions?</h3>
          <p className="text-slate-500 text-sm mb-4">Our support team is available 24/7</p>
          <a href="mailto:support@medshare.org" className="btn-primary">
            Contact Support →
          </a>
        </div>
      </div>
    </div>
  )
}
