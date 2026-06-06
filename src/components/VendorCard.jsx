import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, MapPin, BadgeCheck, Heart, ShoppingCart, Eye } from 'lucide-react'
import * as cartAPI from '../api/cartAPI.js'
import * as wishlistAPI from '../api/wishlistAPI.js'
import { useToast } from '../context/ToastContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function StarRating({ rating, small = false }) {
  const size = small ? 'w-3.5 h-3.5' : 'w-4 h-4'
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${size} ${
            s <= Math.round(rating)
              ? 'text-yellow-400 fill-yellow-400'
              : 'text-gray-300 fill-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

export default function VendorCard({ vendor, onPortfolioClick }) {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { currentUser } = useAuth()

  const handleAddToCart = async (e) => {
    e.stopPropagation()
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
      showToast(err.message || `${vendor.name} is already in your cart.`, 'info')
    }
  }

  const handleWishlist = async (e) => {
    e.stopPropagation()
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
      showToast('Already in wishlist.', 'info')
    }
  }

  const handleViewDetails = () => {
    navigate(`/vendor/${vendor.id}`)
  }

  return (
    <div className="card vendor-card-hover flex flex-col sm:flex-row gap-4 p-4">
      {/* Image */}
      <div
        className="flex-shrink-0 w-full sm:w-36 h-36 rounded-xl overflow-hidden cursor-pointer"
        onClick={handleViewDetails}
      >
        <img
          src={vendor.image}
          alt={vendor.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 min-w-0">
          {/* Name + Verified */}
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-gray-900 text-base leading-tight">{vendor.name}</h3>
            {vendor.verified && (
              <span className="badge-verified">
                <BadgeCheck className="w-3 h-3" />
                Verified
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={vendor.rating} small />
            <span className="text-sm font-semibold text-gray-800">{vendor.rating}</span>
            <span className="text-xs text-gray-500">({(vendor.reviews || 0).toLocaleString()} reviews)</span>
          </div>

          {/* City + Price */}
          <div className="flex items-center gap-4 mt-1.5 flex-wrap">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin className="w-3 h-3" />
              {vendor.city}
            </span>
            <span className="price-range text-sm font-semibold">{vendor.priceRange}</span>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">{vendor.description}</p>

          {/* Portfolio link */}
          {onPortfolioClick && (
            <button
              onClick={(e) => { e.stopPropagation(); onPortfolioClick(vendor) }}
              className="text-xs text-[#4f46e5] hover:underline font-medium mt-2 inline-flex items-center gap-1"
              id={`portfolio-btn-${vendor.id}`}
            >
              <Eye className="w-3 h-3" />
              View Portfolio
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-row sm:flex-col items-start gap-2 flex-shrink-0">
          <button
            onClick={handleWishlist}
            id={`wishlist-btn-${vendor.id}`}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-gray-300 text-gray-600 hover:border-rose-400 hover:text-rose-500 transition-all duration-200"
          >
            <Heart className="w-3.5 h-3.5" />
            Wishlist
          </button>
          <button
            onClick={handleAddToCart}
            id={`cart-btn-${vendor.id}`}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-[#4f46e5] hover:bg-[#4338ca] text-white transition-all duration-200"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </button>
          <button
            onClick={handleViewDetails}
            id={`details-btn-${vendor.id}`}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-[#4f46e5] text-[#4f46e5] hover:bg-[#4f46e5] hover:text-white transition-all duration-200"
          >
            <Eye className="w-3.5 h-3.5" />
            Details
          </button>
        </div>
      </div>
    </div>
  )
}
