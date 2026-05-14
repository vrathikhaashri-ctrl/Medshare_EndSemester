// ContactPage.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      toast.success('Message sent! We\'ll reply within 24 hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen pt-20 bg-slate-50 dark:bg-gray-950">
      <div className="bg-gradient-to-br from-blue-600 to-cyan-600 py-16 px-4 text-white text-center">
        <h1 className="text-4xl font-display font-bold mb-3">Contact Us</h1>
        <p className="text-blue-100">Get in touch. We're here to help.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">Get in Touch</h2>
            <div className="space-y-4">
              {[
                { icon: Phone, label: 'Helpline', value: '1800-MED-SHARE (Toll-free)' },
                { icon: Mail, label: 'Email', value: 'support@medshare.org' },
                { icon: MapPin, label: 'HQ', value: 'Chennai, Tamil Nadu, India' },
                { icon: MessageCircle, label: 'Response Time', value: 'Within 24 hours' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">{item.label}</p>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-4">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Your name" className="input text-sm" />
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required placeholder="your@email.com" className="input text-sm" />
              <input type="text" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required placeholder="Subject" className="input text-sm" />
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required placeholder="Your message..." className="input resize-none h-28 text-sm" />
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                <Send size={16} /> {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
