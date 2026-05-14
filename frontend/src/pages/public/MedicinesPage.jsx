import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Package,
  Filter,
  MapPin,
  Calendar,
  Phone,
  Pill,
  Droplet,
  Syringe,
  HeartPulse,
  ShieldCheck,
  Eye,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

const categories = ['', 'tablet', 'capsule', 'syrup', 'injection', 'ointment', 'drops', 'inhaler', 'other']
const cities = ['', 'Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad']

const categoryIcons = {
  tablet: Pill,
  capsule: Pill,
  syrup: Droplet,
  injection: Syringe,
  ointment: ShieldCheck,
  drops: Eye,
  inhaler: HeartPulse,
  other: Sparkles,
}

const defaultMedicines = [
  {
    id: 'M-1001',
    name: 'Crocin Advance',
    category: 'tablet',
    city: 'Mumbai',
    expiryDate: '2025-10-20',
    donorName: 'Aakash Pharmacy',
    volunteerName: 'Riya Sharma',
    volunteerContact: '+91 98765 43210',
    volunteerLocation: 'Borivali West, Mumbai',
    quantity: 18,
    unit: 'tablets',
    description: 'Pain relief tablets for fever, headache and body ache.',
    isEmergency: false,
  },
  {
    id: 'M-1002',
    name: 'Amoxicillin 500mg',
    category: 'capsule',
    city: 'Delhi',
    expiryDate: '2025-08-15',
    donorName: 'Green Cross Pharmacy',
    volunteerName: 'Aman Verma',
    volunteerContact: '+91 98123 45678',
    volunteerLocation: 'Lajpat Nagar, Delhi',
    quantity: 12,
    unit: 'capsules',
    description: 'Antibiotic capsules for bacterial infections.',
    isEmergency: false,
  },
  {
    id: 'M-1003',
    name: 'Montair LC',
    category: 'syrup',
    city: 'Bengaluru',
    expiryDate: '2026-02-10',
    donorName: 'Pulse Wellness Centre',
    volunteerName: 'Nisha Rao',
    volunteerContact: '+91 99000 11223',
    volunteerLocation: 'Jayanagar, Bengaluru',
    quantity: 8,
    unit: 'bottles',
    description: 'Respiratory syrup for allergy and cough relief.',
    isEmergency: true,
  },
  {
    id: 'M-1004',
    name: 'Asthalin Inhaler',
    category: 'inhaler',
    city: 'Chennai',
    expiryDate: '2025-12-01',
    donorName: 'Harbor Pharmacy',
    volunteerName: 'Karthik Iyer',
    volunteerContact: '+91 99655 44332',
    volunteerLocation: 'Adyar, Chennai',
    quantity: 5,
    unit: 'inhalers',
    description: 'Bronchodilator inhaler for asthma emergencies.',
    isEmergency: true,
  },
  {
    id: 'M-1005',
    name: 'Gaviscon Advance',
    category: 'other',
    city: 'Kolkata',
    expiryDate: '2026-04-18',
    donorName: 'Swasthya Medicos',
    volunteerName: 'Priya Mukherjee',
    volunteerContact: '+91 98300 66771',
    volunteerLocation: 'Salt Lake, Kolkata',
    quantity: 22,
    unit: 'bottles',
    description: 'Antacid suspension for heartburn and acidity.',
    isEmergency: false,
  },
  {
    id: 'M-1006',
    name: 'Fucibet Cream',
    category: 'ointment',
    city: 'Hyderabad',
    expiryDate: '2025-09-30',
    donorName: 'City Care Pharmacy',
    volunteerName: 'Rahul Sharma',
    volunteerContact: '+91 99555 77889',
    volunteerLocation: 'Banjara Hills, Hyderabad',
    quantity: 9,
    unit: 'tubes',
    description: 'Topical cream for skin infection and inflammation.',
    isEmergency: false,
  },
  {
    id: 'M-1007',
    name: 'ImmunoCare Tablets',
    category: 'tablet',
    city: 'Pune',
    expiryDate: '2026-01-12',
    donorName: 'Health Harbor Pharmacy',
    volunteerName: 'Sonal Patil',
    volunteerContact: '+91 98222 33445',
    volunteerLocation: 'Viman Nagar, Pune',
    quantity: 14,
    unit: 'tablets',
    description: 'Vitamins and minerals for immune support.',
    isEmergency: false,
  },
  {
    id: 'M-1008',
    name: 'Benadryl Drops',
    category: 'drops',
    city: 'Ahmedabad',
    expiryDate: '2025-11-21',
    donorName: 'Bridgeway Pharma',
    volunteerName: 'Meera Desai',
    volunteerContact: '+91 99011 22334',
    volunteerLocation: 'Navrangpura, Ahmedabad',
    quantity: 7,
    unit: 'bottles',
    description: 'Antihistamine eye drops for allergy relief.',
    isEmergency: false,
  },
]

const volunteerProfiles = [
  {
    name: 'Riya Sharma',
    city: 'Mumbai',
    status: 'Available now',
    phone: '+91 98765 43210',
    image: 'https://i.pravatar.cc/150?img=32',
  },
  {
    name: 'Aman Verma',
    city: 'Delhi',
    status: 'Ready to dispatch',
    phone: '+91 98123 45678',
    image: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'Nisha Rao',
    city: 'Bengaluru',
    status: 'Emergency support',
    phone: '+91 99000 11223',
    image: 'https://i.pravatar.cc/150?img=44',
  },
  {
    name: 'Priya Mukherjee',
    city: 'Kolkata',
    status: 'Volunteer online',
    phone: '+91 98300 66771',
    image: 'https://i.pravatar.cc/150?img=56',
  },
]

function getCategoryIcon(category) {
  return categoryIcons[category] || Sparkles
}

function getStatusBadge(quantity, isEmergency) {
  if (isEmergency) {
    return { label: 'Critical', className: 'badge badge-red' }
  }
  if (quantity <= 5) {
    return { label: 'Low stock', className: 'badge badge-amber' }
  }
  if (quantity <= 15) {
    return { label: 'Limited', className: 'badge badge-yellow' }
  }
  return { label: 'In stock', className: 'badge badge-green' }
}

export default function MedicinesPage() {
  const [sourceMedicines, setSourceMedicines] = useState(defaultMedicines)
  const [filteredMedicines, setFilteredMedicines] = useState(defaultMedicines)
  const [search, setSearch] = useState('')
  const [locationSearch, setLocationSearch] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(defaultMedicines.length)
  const [pages, setPages] = useState(1)
  const [loading, setLoading] = useState(false)

  const fetchMedicines = async () => {
    setLoading(true)
    try {
      const { data } = await api.get(`/medicines?status=approved&search=${search}&category=${category}&city=${city}&page=${page}&limit=12`)
      if (Array.isArray(data.medicines) && data.medicines.length > 0) {
        setSourceMedicines(data.medicines)
        setTotal(data.total || data.medicines.length)
        setPages(data.pages || 1)
      } else {
        setSourceMedicines(defaultMedicines)
        setTotal(defaultMedicines.length)
        setPages(1)
      }
    } catch {
      setSourceMedicines(defaultMedicines)
      setTotal(defaultMedicines.length)
      setPages(1)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setPage(1)
  }, [search, category, city, locationSearch])

  useEffect(() => {
    const query = search.trim().toLowerCase()
    const locationQuery = locationSearch.trim().toLowerCase()
    const result = sourceMedicines.filter(med => {
      const matchName = med.name.toLowerCase().includes(query) || med.description?.toLowerCase().includes(query)
      const matchCategory = category ? med.category === category : true
      const matchCity = city ? med.city === city : true
      const matchLocation = locationQuery ? med.volunteerLocation.toLowerCase().includes(locationQuery) : true
      return matchName && matchCategory && matchCity && matchLocation
    })
    setFilteredMedicines(result)
    setTotal(result.length)
    setPages(1)
  }, [search, category, city, locationSearch, sourceMedicines])

  useEffect(() => {
    fetchMedicines()
  }, [])

  const visibleMedicines = useMemo(() => filteredMedicines, [filteredMedicines])

  return (
    <div className="min-h-screen bg-slate-950 py-24 px-4 sm:px-6 text-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            Available <span className="text-teal-300">Medicines</span>
          </h1>
          <p className="text-slate-400 max-w-2xl leading-7">
            Access verified stock, volunteer support and city-level delivery details from MedShare’s health network.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 backdrop-blur-2xl p-6 shadow-2xl shadow-teal-500/10 mb-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-teal-300/80">Volunteer quick access</p>
              <h2 className="text-2xl font-semibold text-white mt-2">Trusted helpers across India</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-800/90 px-4 py-3 border border-slate-700 shadow-sm">
              <Filter size={18} className="text-teal-300" />
              <span className="text-sm text-slate-300">Smart search, emergency-ready support</span>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-4">
            {volunteerProfiles.map(vol => (
              <motion.article
                key={vol.phone}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 shadow-lg shadow-black/10 hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center gap-4">
                  <img src={vol.image} alt={`${vol.name} avatar`} className="h-14 w-14 rounded-2xl object-cover border border-teal-400/20" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Volunteer</p>
                    <h3 className="font-semibold text-white">{vol.name}</h3>
                    <p className="text-sm text-slate-400">{vol.city}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-3">
                  <div className="rounded-2xl bg-slate-900/90 p-3 border border-white/5">
                    <p className="text-xs uppercase text-slate-500">Status</p>
                    <p className="text-sm text-teal-200">{vol.status}</p>
                  </div>
                  <a
                    href={`tel:${vol.phone.replace(/\s+/g, '')}`}
                    className="btn-primary w-full text-sm py-2"
                    aria-label={`Call volunteer ${vol.name}`}
                  >
                    Quick Contact
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] mb-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="relative flex-1 min-w-56">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Search medicines"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search medicines..."
                className="input pl-9 py-3 text-sm bg-slate-900/80 border border-slate-700 text-slate-100"
              />
            </div>
            <div className="relative flex-1 min-w-56">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                aria-label="Search volunteer location"
                value={locationSearch}
                onChange={e => setLocationSearch(e.target.value)}
                placeholder="Search volunteer location..."
                className="input pl-9 py-3 text-sm bg-slate-900/80 border border-slate-700 text-slate-100"
              />
            </div>
            <select
              aria-label="Filter by category"
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="input py-3 text-sm bg-slate-900/80 border border-slate-700 text-slate-100"
            >
              <option value="">All Categories</option>
              {categories.slice(1).map(c => (
                <option key={c} value={c} className="capitalize">
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="relative min-w-56">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select
              aria-label="Filter by city"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="input pl-9 py-3 w-full text-sm bg-slate-900/80 border border-slate-700 text-slate-100"
            >
              <option value="">All Cities</option>
              {cities.map(cityName => (
                <option key={cityName} value={cityName} className="capitalize">
                  {cityName || 'All Cities'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3 items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing <span className="font-semibold text-white">{visibleMedicines.length}</span> medicines from our network.
          </p>
          <p className="text-sm text-slate-500">Live filters: category, city, medicine name, volunteer location.</p>
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-72 rounded-[2rem] bg-slate-900/80 animate-pulse" />
            ))}
          </div>
        ) : visibleMedicines.length === 0 ? (
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-16 text-center shadow-xl shadow-black/20">
            <Package size={64} className="mx-auto mb-4 text-teal-300/80" />
            <h3 className="text-2xl font-semibold text-white mb-2">No medicines match your search</h3>
            <p className="text-slate-400 max-w-xl mx-auto">Try a broader city, a different category, or remove the volunteer location filter.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visibleMedicines.map((med, i) => {
              const Icon = getCategoryIcon(med.category)
              const status = getStatusBadge(med.quantity, med.isEmergency)

              return (
                <motion.article
                  key={med.id || med._id || i}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className="group rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-teal-400/40"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-teal-500 via-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/20">
                        <Icon size={24} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{med.category}</p>
                        <h3 className="text-xl font-semibold text-white leading-tight">{med.name}</h3>
                      </div>
                    </div>
                    <span className={`${status.className} text-[11px] uppercase tracking-[0.2em]`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="space-y-3 text-sm text-slate-300 mb-6">
                    <div className="flex items-center justify-between gap-3 rounded-3xl bg-white/5 px-4 py-3">
                      <span className="text-slate-400">Expiry</span>
                      <span className="font-medium text-white">{new Date(med.expiryDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 rounded-3xl bg-white/5 px-4 py-3">
                      <span className="text-slate-400">Available</span>
                      <span className="font-medium text-white">{med.quantity} {med.unit}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3 rounded-3xl bg-white/5 px-4 py-3">
                      <div>
                        <span className="text-slate-400">Donor</span>
                        <p className="text-white font-medium mt-1">{med.donorName}</p>
                      </div>
                    </div>
                    <div className="grid gap-3 rounded-3xl bg-white/5 px-4 py-3">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Phone size={14} />
                        <span>Volunteer</span>
                      </div>
                      <p className="text-white font-medium">{med.volunteerName}</p>
                      <p className="text-slate-400 text-sm">{med.volunteerLocation}</p>
                      <a
                        href={`tel:${med.volunteerContact.replace(/\s+/g, '')}`}
                        className="text-teal-300 text-sm hover:text-teal-100"
                      >
                        {med.volunteerContact}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`tel:${med.volunteerContact.replace(/\s+/g, '')}`}
                      className="btn-secondary w-full py-3 text-sm"
                      aria-label={`Contact volunteer ${med.volunteerName}`}
                    >
                      Contact Volunteer
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(med.volunteerLocation)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary w-full py-3 text-sm"
                      aria-label={`View volunteer location for ${med.volunteerLocation}`}
                    >
                      View Location
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}

        {pages > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mt-10">
            {[...Array(pages)].map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`w-11 h-11 rounded-2xl font-semibold transition ${page === i + 1 ? 'bg-teal-500 text-slate-950' : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800'}`}
                aria-label={`Go to page ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
