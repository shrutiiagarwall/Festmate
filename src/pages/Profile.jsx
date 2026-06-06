import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import * as bookingAPI from '../api/bookingAPI.js'
import * as reviewAPI from '../api/reviewAPI.js'
import { User, MapPin, Phone, Mail, LogOut, Edit3, Star, Calendar, Package, ExternalLink } from 'lucide-react'

const CITIES = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Jaipur','Jamshedpur','Ranchi']

function getInitials(name) {
  if (!name) return 'U'
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function Profile() {
  const { currentUser, updateUser, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    address: '',
    city: '',
  })
  const [bookings, setBookings] = useState([])
  const [reviews, setReviews] = useState([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!currentUser) { navigate('/auth'); return }
    setFormData({
      name: currentUser.name || '',
      email: currentUser.email || '',
      contact: currentUser.contact || '',
      address: currentUser.address || '',
      city: currentUser.city || '',
    })
  }, [currentUser, navigate])

  useEffect(() => {
    const loadData = async () => {
      if (!currentUser) return
      try {
        const [bData, rData] = await Promise.all([
          bookingAPI.getBookings(),
          reviewAPI.getMyReviews(), // fetch only this user's reviews
        ])
        setBookings(bData)
        setReviews(rData)
      } catch {
        // Non-critical: user just won't see bookings/reviews
      }
    }
    loadData()
  }, [currentUser])

  const handleUpdate = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateUser({
        name: formData.name,
        contact: formData.contact,
        address: formData.address,
        city: formData.city,
      })
      showToast('Profile updated successfully!', 'success')
    } catch (err) {
      showToast(err.message || 'Failed to update profile.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    showToast('Signed out successfully.', 'info')
  }

  if (!currentUser) return null

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Avatar card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="w-20 h-20 bg-[#4f46e5] rounded-full flex items-center justify-center text-white text-2xl font-extrabold mx-auto mb-3 shadow-lg">
                {getInitials(currentUser.name)}
              </div>
              <h2 className="font-bold text-gray-900 text-lg">{currentUser.name}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{currentUser.email}</p>
              {currentUser.city && (
                <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3" />{currentUser.city}
                </p>
              )}
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-2 flex flex-col gap-1">
              {[
                { id: 'profile', label: 'Edit Profile', icon: <Edit3 className="w-4 h-4" /> },
                { id: 'bookings', label: 'My Bookings', icon: <Calendar className="w-4 h-4" /> },
                { id: 'reviews', label: 'My Reviews', icon: <Star className="w-4 h-4" /> },
              ].map((t) => (
                <button
                  key={t.id}
                  id={`profile-tab-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    tab === t.id
                      ? 'bg-[#4f46e5] text-white shadow'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
              <Link
                to="/vendor-dashboard"
                id="vendor-dashboard-link"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                Vendor Dashboard
              </Link>
              <button
                onClick={handleLogout}
                id="profile-logout-btn"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-all duration-200 mt-1"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Edit Profile */}
            {tab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Edit Profile</h2>
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="profile-name">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="profile-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="input-field pl-9"
                          placeholder="Full Name"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="profile-email">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="profile-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="input-field pl-9"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="profile-contact">Contact Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          id="profile-contact"
                          type="tel"
                          value={formData.contact}
                          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                          className="input-field pl-9"
                          placeholder="10-digit number"
                          maxLength={10}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="profile-city">City</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select
                          id="profile-city"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="input-field pl-9 appearance-none"
                        >
                          <option value="">-- Select City --</option>
                          {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="profile-address">Address</label>
                    <textarea
                      id="profile-address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      rows={2}
                      placeholder="Your full address"
                      className="input-field resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    id="profile-save-btn"
                    disabled={saving}
                    className="btn-primary px-8 py-3 flex items-center gap-2 disabled:opacity-60"
                  >
                    {saving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                    {saving ? 'Saving...' : 'Update Profile'}
                  </button>
                </form>
              </div>
            )}

            {/* My Bookings */}
            {tab === 'bookings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">My Bookings</h2>
                {bookings.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">
                    <Calendar className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p className="font-semibold text-gray-500">No bookings yet</p>
                    <Link to="/" className="text-sm text-[#4f46e5] hover:underline mt-2 inline-block">Browse Vendors →</Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bookings.map((b, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-900 text-sm">{b.id}</span>
                            <span className={b.status === 'Confirmed' ? 'badge-status-confirmed' : 'badge-status-pending'}>
                              {b.status || 'Confirmed'}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-gray-700 mt-1">{b.vendorName}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {b.packageName && <span>{b.packageName} • </span>}
                            {b.eventDate && <span>📅 {b.eventDate}</span>}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-extrabold text-[#10b981]">₹{(b.totalAmount || 0).toLocaleString('en-IN')}</p>
                          <p className="text-xs text-gray-400 mt-1 capitalize">{b.paymentMethod}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* My Reviews */}
            {tab === 'reviews' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-5">My Reviews</h2>
                {reviews.length === 0 ? (
                  <div className="text-center py-10 text-gray-400">
                    <Star className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p className="font-semibold text-gray-500">No reviews written yet</p>
                    <p className="text-sm mt-1">Visit a vendor page to write a review</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((r, i) => (
                      <div key={i} className="border border-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-gray-800 text-sm">{r.vendorName}</p>
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map((s) => (
                              <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{r.text}</p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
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
