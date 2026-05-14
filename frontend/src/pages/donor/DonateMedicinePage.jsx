import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Upload, X, Loader, CheckCircle, AlertTriangle, Info } from 'lucide-react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const categories = ['tablet', 'capsule', 'syrup', 'injection', 'ointment', 'drops', 'inhaler', 'other']
const storageOptions = [
  { value: 'room_temperature', label: 'Room Temperature (< 25°C)' },
  { value: 'cool_dry_place', label: 'Cool & Dry Place' },
  { value: 'refrigerated', label: 'Refrigerated (2-8°C)' },
  { value: 'frozen', label: 'Frozen (< -15°C)' },
]

export default function DonateMedicinePage() {
  const navigate = useNavigate()
  const fileRef = useRef()
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const [previews, setPreviews] = useState([])
  const [form, setForm] = useState({
    name: '', genericName: '', description: '', category: 'tablet',
    batchNumber: '', quantity: '', unit: 'units',
    manufacturingDate: '', expiryDate: '',
    manufacturer: '', storageCondition: 'room_temperature',
    city: '', state: '', pincode: '',
    isEmergency: false, tags: '',
  })

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const handleFiles = (files) => {
    const valid = [...files].filter(f => f.type.startsWith('image/')).slice(0, 5)
    setImages(prev => [...prev, ...valid].slice(0, 5))
    valid.forEach(file => {
      const reader = new FileReader()
      reader.onload = e => setPreviews(prev => [...prev, e.target.result].slice(0, 5))
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (idx) => {
    setImages(prev => prev.filter((_, i) => i !== idx))
    setPreviews(prev => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.batchNumber || !form.quantity || !form.expiryDate) {
      return toast.error('Please fill all required fields')
    }
    const expiry = new Date(form.expiryDate)
    if (expiry < new Date()) return toast.error('Expiry date cannot be in the past')

    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'city' || k === 'state' || k === 'pincode') return
        formData.append(k, v)
      })
      formData.append('location', JSON.stringify({ city: form.city, state: form.state, pincode: form.pincode }))
      if (form.tags) formData.append('tags', JSON.stringify(form.tags.split(',').map(t => t.trim())))
      images.forEach(img => formData.append('images', img))

      await api.post('/medicines/donate', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      toast.success('🎉 Donation submitted! Our AI will review it shortly.')
      navigate('/donor')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed')
    } finally {
      setLoading(false)
    }
  }

  const InputField = ({ label, required, children, hint }) => (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">Donate Medicine</h1>
        <p className="text-slate-500 text-sm mt-1">Fill in the details of the medicine you'd like to donate. Our AI will screen it automatically.</p>
      </div>

      {/* AI notice */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-3 p-4 rounded-xl bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20 mb-6"
      >
        <Info size={18} className="text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-teal-700 dark:text-teal-300">AI-Powered Screening</p>
          <p className="text-teal-600 dark:text-teal-400 mt-0.5">Every donation is automatically screened for authenticity, expiry risks, and demand prediction before admin review.</p>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="card space-y-4">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Medicine Information</h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="Medicine Name" required>
              <input type="text" value={form.name} onChange={set('name')} placeholder="e.g. Paracetamol 500mg" className="input" required />
            </InputField>
            <InputField label="Generic Name">
              <input type="text" value={form.genericName} onChange={set('genericName')} placeholder="e.g. Acetaminophen" className="input" />
            </InputField>
          </div>

          <InputField label="Description">
            <textarea value={form.description} onChange={set('description')} placeholder="Brief description of the medicine and its use..." className="input resize-none h-20" />
          </InputField>

          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="Category" required>
              <select value={form.category} onChange={set('category')} className="input">
                {categories.map(c => <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </InputField>
            <InputField label="Manufacturer">
              <input type="text" value={form.manufacturer} onChange={set('manufacturer')} placeholder="e.g. Cipla, Sun Pharma" className="input" />
            </InputField>
          </div>
        </div>

        {/* Batch & quantity */}
        <div className="card space-y-4">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Batch Details</h3>

          <div className="grid sm:grid-cols-3 gap-4">
            <InputField label="Batch Number" required>
              <input type="text" value={form.batchNumber} onChange={set('batchNumber')} placeholder="e.g. PCM-2024-001" className="input" required />
            </InputField>
            <InputField label="Quantity" required>
              <input type="number" value={form.quantity} onChange={set('quantity')} placeholder="e.g. 100" min="1" className="input" required />
            </InputField>
            <InputField label="Unit">
              <select value={form.unit} onChange={set('unit')} className="input">
                {['units', 'strips', 'bottles', 'vials', 'packs', 'ml', 'grams'].map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </InputField>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="Manufacturing Date" required>
              <input type="date" value={form.manufacturingDate} onChange={set('manufacturingDate')} className="input" required />
            </InputField>
            <InputField label="Expiry Date" required hint="Must be a future date">
              <input type="date" value={form.expiryDate} onChange={set('expiryDate')} min={new Date().toISOString().split('T')[0]} className="input" required />
            </InputField>
          </div>

          <InputField label="Storage Condition">
            <select value={form.storageCondition} onChange={set('storageCondition')} className="input">
              {storageOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </InputField>
        </div>

        {/* Location */}
        <div className="card space-y-4">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Pickup Location</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <InputField label="City">
              <input type="text" value={form.city} onChange={set('city')} placeholder="Chennai" className="input" />
            </InputField>
            <InputField label="State">
              <input type="text" value={form.state} onChange={set('state')} placeholder="Tamil Nadu" className="input" />
            </InputField>
            <InputField label="Pincode">
              <input type="text" value={form.pincode} onChange={set('pincode')} placeholder="600001" className="input" />
            </InputField>
          </div>
        </div>

        {/* Images */}
        <div className="card space-y-4">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Medicine Images</h3>
          <p className="text-sm text-slate-500">Upload clear photos of the medicine packaging, label, and batch details (up to 5 images)</p>

          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files) }}
            className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center cursor-pointer hover:border-teal-500 dark:hover:border-teal-500 transition-colors"
          >
            <Upload size={32} className="mx-auto mb-3 text-slate-400" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Drop images here or click to browse</p>
            <p className="text-xs text-slate-400 mt-1">JPG, PNG, WebP up to 5MB each</p>
            <input ref={fileRef} type="file" multiple accept="image/*" className="hidden" onChange={e => handleFiles(e.target.files)} />
          </div>

          {previews.length > 0 && (
            <div className="flex gap-3 flex-wrap">
              {previews.map((src, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button onClick={() => removeImage(i)} className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Extra */}
        <div className="card space-y-4">
          <h3 className="font-display font-semibold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">Additional Details</h3>
          <InputField label="Tags" hint="Comma separated (e.g. fever, pain, antibiotic)">
            <input type="text" value={form.tags} onChange={set('tags')} placeholder="fever, pain relief, antibiotic" className="input" />
          </InputField>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.isEmergency} onChange={set('isEmergency')} className="w-4 h-4 rounded border-slate-300 text-teal-500 focus:ring-teal-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Mark as Emergency (priority distribution)
            </span>
          </label>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/donor')} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
            {loading ? (
              <><Loader size={16} className="animate-spin" /> Submitting…</>
            ) : (
              <><CheckCircle size={16} /> Submit Donation</>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
