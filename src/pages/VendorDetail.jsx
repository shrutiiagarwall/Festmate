import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, BadgeCheck, Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react'
import * as vendorAPI from '../api/vendorAPI.js'
import * as cartAPI from '../api/cartAPI.js'
import * as wishlistAPI from '../api/wishlistAPI.js'
import * as reviewAPI from '../api/reviewAPI.js'
import { useToast } from '../context/ToastContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import AvailabilityCalendar from '../components/AvailabilityCalendar.jsx'
import ReviewModal from '../components/ReviewModal.jsx'
import PaymentModal from '../components/PaymentModal.jsx'

function StarDisplay({ rating, large = false }) {
  const size = large ? 'w-5 h-5' : 'w-4 h-4'
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <Star key={s} className={`${size} ${s <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />
      ))}
    </div>
  )
}

function getInitials(name) {
  if (!name) return 'U'
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

export default function VendorDetail() {
  const { vendorId } = useParams()
  const { showToast } = useToast()
  const { currentUser } = useAuth()

  const [vendor, setVendor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('overview')
  const [selectedDate, setSelectedDate] = useState('')
  const [dateStatus, setDateStatus] = useState(null)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [reviews, setReviews] = useState([])
  const [lightboxIndex, setLightboxIndex] = useState(null)

  // Load vendor and reviews on mount
  useEffect(() => {
    const load = async () => {
      try {
        const [v, r] = await Promise.all([
          vendorAPI.getVendorById(vendorId),
          reviewAPI.getReviewsByVendor(vendorId),
        ])
        setVendor(v)
        setReviews(r)
      } catch (err) {
        showToast('Failed to load vendor details.', 'error')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [vendorId])

  const loadReviews = async () => {
    try {
      const r = await reviewAPI.getReviewsByVendor(vendorId)
      setReviews(r)
    } catch {}
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  if (!vendor) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Vendor not found</h1>
          <Link to="/" className="btn-primary px-6 py-2.5">Back to Home</Link>
        </div>
      </main>
    )
  }

  const bookedDates = vendor.availability?.bookedDates || []

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setDateStatus(bookedDates.includes(date) ? 'booked' : 'available')
  }

  const handleAddToCart = async () => {
    if (!currentUser) { showToast('Please sign in to add to cart.', 'error'); return }
    try {
      await cartAPI.addToCart({
        vendorId: vendor.id,
        vendorName: vendor.name,
        category: vendor.category,
        image: vendor.image,
        selectedPackage: vendor.packages?.[0] || null,
        price: vendor.packages?.[0]?.price || vendor.priceRange,
      })
      window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      showToast(`${vendor.name} added to cart!`, 'success')
    } catch (err) {
      showToast(err.message || 'Failed to add to cart.', 'error')
    }
  }

  const handleWishlist = async () => {
    if (!currentUser) { showToast('Please sign in to save to wishlist.', 'error'); return }
    try {
      await wishlistAPI.addToWishlist({
        vendorId: vendor.id,
        vendorName: vendor.name,
        category: vendor.category,
        image: vendor.image,
        rating: vendor.rating,
        priceRange: vendor.priceRange,
        city: vendor.city,
        verified: vendor.verified,
      })
      window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      showToast(`${vendor.name} added to wishlist!`, 'success')
    } catch (err) {
      showToast(err.message || 'Already in wishlist.', 'info')
    }
  }

  const handleBookPackage = (pkg) => {
    setSelectedPackage(pkg)
    setShowPaymentModal(true)
  }

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'availability', label: 'Availability' },
    { id: 'reviews', label: `Reviews (${reviews.length})` },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="w-full h-64 sm:h-72 overflow-hidden relative">
        <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {/* Back button */}
        <button
          onClick={() => window.history.back()}
          id="vendor-back-btn"
          className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/90 hover:bg-white text-gray-800 text-sm font-semibold px-3 py-2 rounded-xl transition-all shadow"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Vendor header info */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{vendor.name}</h1>
                {vendor.verified && (
                  <span className="badge-verified text-sm">
                    <BadgeCheck className="w-4 h-4" />
                    Verified
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <StarDisplay rating={vendor.rating} />
                  <span className="font-bold text-gray-800">{vendor.rating}</span>
                  <span className="text-sm text-gray-500">({(vendor.reviews || 0).toLocaleString()} reviews)</span>
                </div>
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <MapPin className="w-3.5 h-3.5" />{vendor.city}
                </span>
                <span className="price-range font-bold text-base">{vendor.priceRange}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button onClick={handleWishlist} id="detail-wishlist-btn" className="btn-outline flex items-center gap-2 py-2.5">
                <Heart className="w-4 h-4" />
                Wishlist
              </button>
              <button onClick={handleAddToCart} id="detail-cart-btn" className="btn-primary flex items-center gap-2 py-2.5">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex overflow-x-auto scrollbar-none border-t border-gray-100">
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`vendor-tab-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`tab-btn flex-shrink-0 ${tab === t.id ? 'tab-btn-active' : 'tab-btn-inactive'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-3">About {vendor.name}</h2>
              <p className="text-gray-600 leading-relaxed">{vendor.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Packages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(vendor.packages || []).map((pkg, i) => (
                  <div
                    key={i}
                    className={`bg-white rounded-2xl shadow-sm border-2 p-5 transition-all duration-200 ${
                      i === 1 ? 'border-[#4f46e5] shadow-md' : 'border-gray-100 hover:border-indigo-200'
                    }`}
                  >
                    {i === 1 && (
                      <span className="inline-block bg-[#4f46e5] text-white text-xs font-bold px-2.5 py-0.5 rounded-full mb-3">
                        Most Popular
                      </span>
                    )}
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{pkg.name}</h3>
                    <p className="text-2xl font-extrabold text-[#4f46e5] mb-2">{pkg.price}</p>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">{pkg.description}</p>
                    <button
                      onClick={() => handleBookPackage(pkg)}
                      id={`book-package-${i}`}
                      className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                        i === 1
                          ? 'bg-[#4f46e5] hover:bg-[#4338ca] text-white'
                          : 'border-2 border-[#4f46e5] text-[#4f46e5] hover:bg-[#4f46e5] hover:text-white'
                      }`}
                    >
                      Book This Package
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PORTFOLIO */}
        {tab === 'portfolio' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-5">Portfolio Gallery</h2>
            {(vendor.portfolio || []).length === 0 ? (
              <p className="text-gray-400 text-center py-10">No portfolio images available.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vendor.portfolio.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    id={`portfolio-detail-${idx}`}
                    className="aspect-square rounded-2xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                  >
                    <img
                      src={img}
                      alt={`Portfolio ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AVAILABILITY */}
        {tab === 'availability' && (
          <div className="max-w-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-5">Check Availability</h2>
            <AvailabilityCalendar
              bookedDates={bookedDates}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
            />

            {selectedDate && (
              <div className="mt-4">
                {dateStatus === 'booked' ? (
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-semibold text-sm">
                    ❌ Not available on {selectedDate}
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <p className="text-green-700 font-semibold text-sm">✅ Available on {selectedDate}! Book now.</p>
                    <button
                      onClick={() => setShowPaymentModal(true)}
                      id="availability-book-btn"
                      className="mt-3 btn-primary py-2.5 flex items-center gap-2"
                    >
                      Book Now for {selectedDate}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* REVIEWS */}
        {tab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>
              {currentUser ? (
                <button
                  onClick={() => setShowReviewModal(true)}
                  id="write-review-btn"
                  className="btn-primary py-2.5 flex items-center gap-2"
                >
                  <Star className="w-4 h-4" />
                  Write a Review
                </button>
              ) : (
                <Link to="/auth" className="btn-outline py-2.5">Sign In to Review</Link>
              )}
            </div>

            {reviews.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Star className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="font-semibold text-gray-600 text-lg">Be the first to review!</p>
                <p className="text-gray-400 text-sm mt-1">Share your experience with {vendor.name}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#4f46e5] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {getInitials(r.userName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="font-bold text-gray-900 text-sm">{r.userName}</span>
                          <StarDisplay rating={r.rating} />
                          <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        </div>
                        <p className="text-gray-600 text-sm mt-2 leading-relaxed">{r.comment || r.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && vendor.portfolio && (
        <div
          className="lightbox-overlay animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i - 1 + vendor.portfolio.length) % vendor.portfolio.length) }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] mx-8" onClick={(e) => e.stopPropagation()}>
            <img src={vendor.portfolio[lightboxIndex]} alt="Portfolio" className="w-full h-full object-contain rounded-xl" />
            <p className="text-white text-center text-sm mt-3 opacity-70">{lightboxIndex + 1} / {vendor.portfolio.length}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i + 1) % vendor.portfolio.length) }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Modals */}
      {showReviewModal && (
        <ReviewModal vendor={vendor} onClose={() => setShowReviewModal(false)} onReviewSaved={loadReviews} />
      )}
      {showPaymentModal && (
        <PaymentModal
          vendor={vendor}
          selectedPackage={selectedPackage}
          selectedDate={selectedDate}
          onClose={() => { setShowPaymentModal(false); setSelectedPackage(null) }}
        />
      )}
    </main>
  )
}
