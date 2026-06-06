import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { getBookings, getReviews, getVendorProfile, saveVendorProfile, getVendorAvailability, saveVendorAvailability } from '../utils/storage.js'
import AvailabilityCalendar from '../components/AvailabilityCalendar.jsx'
import { categoryDisplayNames } from '../data/occasions.js'
import { Store, Calendar, Star, ClipboardList, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = Object.entries(categoryDisplayNames).map(([value, label]) => ({ value, label }))

export default function VendorDashboard() {
  const { currentUser } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [vendorProfile, setVendorProfile] = useState({
    name: '',
    category: '',
    city: '',
    description: '',
    priceRange: '',
  })
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [unavailDates, setUnavailDates] = useState([])

  useEffect(() => {
    const saved = getVendorProfile()
    if (saved) setVendorProfile(saved)
    setBookings(getBookings())
    setReviews(getReviews())
    setUnavailDates(getVendorAvailability())
  }, [])

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    await new Promise((r) => setTimeout(r, 500))
    saveVendorProfile(vendorProfile)
    showToast('Vendor profile saved!', 'success')
    setSaving(false)
  }

  const handleToggleDate = (dateStr) => {
    const newDates = unavailDates.includes(dateStr)
      ? unavailDates.filter((d) => d !== dateStr)
      : [...unavailDates, dateStr]
    setUnavailDates(newDates)
    saveVendorAvailability(newDates)
    showToast(unavailDates.includes(dateStr) ? 'Date marked as available.' : 'Date marked as unavailable.', 'info')
  }

  const TABS = [
    { id: 'profile', label: 'My Profile', icon: <Store className="w-4 h-4" /> },
    { id: 'bookings', label: 'My Bookings', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'availability', label: 'Availability Manager', icon: <Calendar className="w-4 h-4" /> },
    { id: 'reviews', label: 'My Reviews', icon: <Star className="w-4 h-4" /> },
  ]

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Vendor Dashboard</h1>
            <p className="text-gray-500 mt-1 text-sm">Manage your vendor profile, bookings, and availability</p>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="btn-outline py-2.5 text-sm"
          >
            ← Back to Profile
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-2 flex flex-row lg:flex-col gap-1 h-fit overflow-x-auto lg:overflow-x-visible">
            {TABS.map((t) => (
              <button
                key={t.id}
                id={`dashboard-tab-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  tab === t.id ? 'bg-[#4f46e5] text-white' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {t.icon}
                <span className="hidden lg:inline">{t.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Profile tab */}
            {tab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Vendor Profile</h2>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Business Name *</label>
                      <input
                        id="vendor-name"
                        type="text"
                        value={vendorProfile.name}
                        onChange={(e) => setVendorProfile({ ...vendorProfile, name: e.target.value })}
                        placeholder="Your business name"
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
                      <select
                        id="vendor-category"
                        value={vendorProfile.category}
                        onChange={(e) => setVendorProfile({ ...vendorProfile, category: e.target.value })}
                        className="input-field"
                        required
                      >
                        <option value="">-- Select Category --</option>
                        {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                      <input
                        id="vendor-city"
                        type="text"
                        value={vendorProfile.city}
                        onChange={(e) => setVendorProfile({ ...vendorProfile, city: e.target.value })}
                        placeholder="e.g. Mumbai"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price Range</label>
                      <input
                        id="vendor-price"
                        type="text"
                        value={vendorProfile.priceRange}
                        onChange={(e) => setVendorProfile({ ...vendorProfile, priceRange: e.target.value })}
                        placeholder="e.g. ₹5,000 – ₹50,000"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
                    <textarea
                      id="vendor-desc"
                      value={vendorProfile.description}
                      onChange={(e) => setVendorProfile({ ...vendorProfile, description: e.target.value })}
                      rows={3}
                      placeholder="Describe your services..."
                      className="input-field resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    id="save-vendor-profile-btn"
                    disabled={saving}
                    className="btn-primary flex items-center gap-2 px-8 py-3 disabled:opacity-60"
                  >
                    {saving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
                    {saving ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              </div>
            )}

            {/* Bookings tab */}
            {tab === 'bookings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Bookings ({bookings.length})</h2>
                {bookings.length === 0 ? (
                  <p className="text-gray-400 text-center py-10">No bookings yet.</p>
                ) : (
                  <div className="space-y-3">
                    {bookings.map((b, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#4f46e5]">{b.id}</span>
                            <span className={b.status === 'Confirmed' ? 'badge-status-confirmed' : 'badge-status-pending'}>
                              {b.status || 'Confirmed'}
                            </span>
                          </div>
                          <p className="font-semibold text-gray-800 text-sm mt-1">Client: {b.userName || b.userEmail || 'Guest'}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {b.packageName && <span>Package: {b.packageName} • </span>}
                            {b.eventDate && <span>📅 {b.eventDate}</span>}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-[#10b981] text-sm">₹{(b.totalAmount || 0).toLocaleString('en-IN')}</p>
                          <p className="text-xs text-gray-400 capitalize mt-1">{b.paymentMethod}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Availability tab */}
            {tab === 'availability' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Availability Manager</h2>
                <p className="text-sm text-gray-500 mb-5">Click dates to mark them as unavailable (red) or available (green).</p>
                <AvailabilityCalendar
                  bookedDates={[]}
                  markedDates={unavailDates}
                  interactive={true}
                  onToggleDate={handleToggleDate}
                />
                {unavailDates.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Unavailable dates ({unavailDates.length})</p>
                    <div className="flex flex-wrap gap-2">
                      {unavailDates.map((d) => (
                        <span key={d} className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-lg font-medium">{d}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Reviews tab */}
            {tab === 'reviews' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Customer Reviews ({reviews.length})</h2>
                {reviews.length === 0 ? (
                  <p className="text-gray-400 text-center py-10">No reviews yet.</p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((r, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{r.userName}</p>
                            <p className="text-xs text-gray-400">For: {r.vendorName}</p>
                          </div>
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map((s) => (
                              <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{r.text}</p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(r.createdAt).toLocaleDateString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
