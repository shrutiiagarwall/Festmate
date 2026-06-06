import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import * as wishlistAPI from '../api/wishlistAPI.js'
import * as cartAPI from '../api/cartAPI.js'
import { useToast } from '../context/ToastContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { Heart, Trash2, ShoppingCart, MapPin, Star, BadgeCheck } from 'lucide-react'

export default function Wishlist() {
  const { showToast } = useToast()
  const { currentUser } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const loadWishlist = async () => {
    if (!currentUser) { setLoading(false); return }
    try {
      const data = await wishlistAPI.getWishlist()
      setItems(data)
    } catch (err) {
      showToast('Failed to load wishlist.', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadWishlist() }, [currentUser])

  const handleRemove = async (vendorId, vendorName) => {
    try {
      const updated = await wishlistAPI.removeFromWishlist(vendorId)
      setItems(updated)
      window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      showToast(`${vendorName} removed from wishlist.`, 'info')
    } catch (err) {
      showToast(err.message || 'Failed to remove.', 'error')
    }
  }

  const handleMoveToCart = async (item) => {
    try {
      await cartAPI.addToCart({
        vendorId: item.vendorId,
        vendorName: item.vendorName,
        category: item.category,
        image: item.image,
        price: item.priceRange,
      })
      const updated = await wishlistAPI.removeFromWishlist(item.vendorId)
      setItems(updated)
      window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      showToast(`${item.vendorName} moved to cart!`, 'success')
    } catch (err) {
      showToast(err.message || 'Failed to move to cart.', 'error')
    }
  }

  if (!currentUser) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h2 className="text-xl font-bold text-gray-700 mb-2">Sign in to view your wishlist</h2>
          <Link to="/auth" className="btn-primary px-8 py-3 inline-flex items-center gap-2 mt-3">Sign In</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
          <Heart className="w-8 h-8 text-rose-500" />
          My Wishlist
        </h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-400 mb-6">Save vendors you love to your wishlist</p>
            <Link to="/" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
              Browse Vendors
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
              <div key={item.vendorId} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200">
                {/* Image */}
                <div className="h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.vendorName}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">{item.vendorName}</h3>
                    {item.verified && (
                      <span className="badge-verified flex-shrink-0">
                        <BadgeCheck className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} className={`w-3 h-3 ${s <= Math.round(item.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-600 font-semibold">{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.city}</span>
                    <span className="price-range text-xs font-semibold">{item.priceRange}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRemove(item.vendorId, item.vendorName)}
                      id={`wishlist-remove-${item.vendorId}`}
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border border-red-300 text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                    <button
                      onClick={() => handleMoveToCart(item)}
                      id={`wishlist-to-cart-${item.vendorId}`}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-3 py-2 rounded-lg transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Move to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
