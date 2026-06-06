import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import * as cartAPI from '../api/cartAPI.js'
import { useToast } from '../context/ToastContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import PaymentModal from '../components/PaymentModal.jsx'
import { ShoppingCart, Trash2, Package, ArrowRight } from 'lucide-react'

export default function Cart() {
  const { showToast } = useToast()
  const { currentUser } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [paymentModal, setPaymentModal] = useState(null) // 'all' | vendorId

  const loadCart = async () => {
    if (!currentUser) { setLoading(false); return }
    try {
      const data = await cartAPI.getCart()
      setItems(data)
    } catch (err) {
      showToast('Failed to load cart.', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadCart() }, [currentUser])

  const handleRemove = async (vendorId, vendorName) => {
    try {
      const updated = await cartAPI.removeFromCart(vendorId)
      setItems(updated)
      window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      showToast(`${vendorName} removed from cart.`, 'info')
    } catch (err) {
      showToast(err.message || 'Failed to remove item.', 'error')
    }
  }

  const total = items.reduce((sum, item) => {
    const num = parseInt((item.selectedPackage?.price || item.price || '0').replace(/[^0-9]/g, ''), 10) || 0
    return sum + num
  }, 0)

  if (!currentUser) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h2 className="text-xl font-bold text-gray-700 mb-2">Sign in to view your cart</h2>
          <Link to="/auth" className="btn-primary px-8 py-3 inline-flex items-center gap-2 mt-3">Sign In</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
          <ShoppingCart className="w-8 h-8 text-[#4f46e5]" />
          My Cart
        </h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">Browse vendors and add them to your cart</p>
            <Link to="/" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
              Browse Vendors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.vendorId} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.vendorName} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-sm">{item.vendorName}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 capitalize">{item.category?.replace(/-/g, ' ')}</p>
                    {item.selectedPackage && (
                      <div className="flex items-center gap-2 mt-1.5">
                        <Package className="w-3 h-3 text-[#4f46e5]" />
                        <span className="text-xs font-semibold text-gray-700">{item.selectedPackage.name}</span>
                        <span className="text-xs text-[#10b981] font-bold">{item.selectedPackage.price}</span>
                      </div>
                    )}
                  </div>
                  {/* Actions */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleRemove(item.vendorId, item.vendorName)}
                      id={`remove-cart-${item.vendorId}`}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPaymentModal(item.vendorId)}
                      id={`book-now-${item.vendorId}`}
                      className="text-xs font-semibold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  {items.map((item) => (
                    <div key={item.vendorId} className="flex justify-between text-sm">
                      <span className="text-gray-600 truncate max-w-[150px]">{item.vendorName}</span>
                      <span className="text-gray-800 font-semibold flex-shrink-0 ml-2">{item.selectedPackage?.price || item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-5">
                  <span className="font-bold text-gray-800">Total</span>
                  <span className="text-xl font-extrabold text-[#4f46e5]">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <button
                  onClick={() => setPaymentModal('all')}
                  id="checkout-btn"
                  className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
                <Link to="/" className="block text-center text-sm text-[#4f46e5] hover:underline mt-3">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Payment modals */}
      {paymentModal === 'all' && (
        <PaymentModal
          cartItems={items}
          onClose={() => { setPaymentModal(null); loadCart(); window.dispatchEvent(new Event('festmate-storage-update')) }}
        />
      )}
      {paymentModal && paymentModal !== 'all' && (() => {
        const item = items.find((i) => i.vendorId === paymentModal)
        return item ? (
          <PaymentModal
            vendor={{ id: item.vendorId, name: item.vendorName }}
            selectedPackage={item.selectedPackage}
            cartItems={[item]}
            onClose={() => { setPaymentModal(null); loadCart(); window.dispatchEvent(new Event('festmate-storage-update')) }}
          />
        ) : null
      })()}
    </main>
  )
}
