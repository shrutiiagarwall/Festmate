import React, { useState } from 'react'
import { X, CreditCard, Smartphone, Building2, MapPin, Check, Download, ArrowRight } from 'lucide-react'
import * as bookingAPI from '../api/bookingAPI.js'
import * as cartAPI from '../api/cartAPI.js'
import { useToast } from '../context/ToastContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

const BANKS = ['State Bank of India','HDFC Bank','ICICI Bank','Axis Bank','Kotak Mahindra Bank','Punjab National Bank','Bank of Baroda','Canara Bank']

export default function PaymentModal({ vendor, selectedPackage, selectedDate, cartItems, onClose }) {
  const { currentUser } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolder, setCardHolder] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [upiId, setUpiId] = useState('')
  const [bank, setBank] = useState('')
  const [eventDate, setEventDate] = useState(selectedDate || '')
  const [booking, setBooking] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [errors, setErrors] = useState({})

  // Build items list
  const items = cartItems && cartItems.length > 0
    ? cartItems
    : vendor
      ? [{ vendorName: vendor.name, selectedPackage: selectedPackage || vendor.packages?.[0], price: selectedPackage?.price || vendor.priceRange }]
      : []

  const totalAmount = items.reduce((sum, item) => {
    const priceStr = item.selectedPackage?.price || item.price || '₹0'
    const num = parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0
    return sum + num
  }, 0)

  const formatAmount = (amt) => `₹${amt.toLocaleString('en-IN')}`

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length > 2) return `${digits.slice(0,2)}/${digits.slice(2)}`
    return digits
  }

  // Step 3 — Process payment
  const processPayment = async () => {
    const newErrors = {}
    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 16) newErrors.card = 'Enter a valid 16-digit card number.'
      if (!cardHolder.trim()) newErrors.holder = 'Cardholder name is required.'
      if (expiry.length < 5) newErrors.expiry = 'Enter valid expiry MM/YY.'
      if (cvv.length < 3) newErrors.cvv = 'Enter valid CVV.'
    } else if (paymentMethod === 'upi') {
      if (!upiId.includes('@')) newErrors.upi = 'Enter a valid UPI ID (e.g. name@upi).'
    } else if (paymentMethod === 'netbanking') {
      if (!bank) newErrors.bank = 'Please select a bank.'
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setProcessing(true)
    try {
      // Simulate payment delay for UX
      await new Promise((r) => setTimeout(r, 1800))

      const bk = await bookingAPI.createBooking({
        vendorId: vendor?.id || items[0]?.vendorId,
        vendorName: vendor?.name || items[0]?.vendorName,
        packageName: selectedPackage?.name || items[0]?.selectedPackage?.name,
        eventDate,
        totalAmount,
        paymentMethod,
        items: items.map((i) => ({
          vendorId: i.vendorId || vendor?.id,
          vendorName: i.vendorName || vendor?.name,
          packageName: i.selectedPackage?.name || selectedPackage?.name,
          price: i.selectedPackage?.price || i.price || selectedPackage?.price,
        })),
      })

      // Clear cart after checkout
      if (cartItems && cartItems.length > 0) {
        try { await cartAPI.clearCart() } catch {}
        window.dispatchEvent(new CustomEvent('festmate-storage-update'))
      }

      setBooking(bk)
      setStep(4)
      showToast('Booking confirmed! 🎉', 'success')
    } catch (err) {
      showToast(err.message || 'Payment failed. Please try again.', 'error')
    } finally {
      setProcessing(false)
    }
  }

  const handlePrint = () => window.print()

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[95vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {step === 4 ? 'Booking Confirmed! 🎉' : 'Complete Booking'}
            </h2>
            {step < 4 && (
              <div className="flex items-center gap-1 mt-1">
                {[1,2,3].map((s) => (
                  <React.Fragment key={s}>
                    <div className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${step >= s ? 'bg-[#4f46e5] text-white' : 'bg-gray-200 text-gray-400'}`}>{s}</div>
                    {s < 3 && <div className={`h-0.5 w-8 ${step > s ? 'bg-[#4f46e5]' : 'bg-gray-200'}`} />}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
          {step !== 4 && (
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500" id="payment-modal-close">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-5">
          {/* ── STEP 1: Order Summary ─────────────────────────── */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Order Summary</h3>
              <div className="bg-gray-50 rounded-xl divide-y divide-gray-100">
                {items.map((item, i) => (
                  <div key={i} className="px-4 py-3 flex justify-between gap-2">
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.vendorName}</p>
                      <p className="text-xs text-gray-500">{item.selectedPackage?.name || 'Package'} — {item.selectedPackage?.description || ''}</p>
                    </div>
                    <span className="text-sm font-bold text-[#10b981] flex-shrink-0">{item.selectedPackage?.price || item.price}</span>
                  </div>
                ))}
              </div>

              {/* Event Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Event Date *</label>
                <input
                  type="date"
                  id="event-date-input"
                  value={eventDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Total */}
              <div className="flex justify-between items-center bg-indigo-50 rounded-xl px-4 py-3">
                <span className="font-semibold text-gray-800">Total Amount</span>
                <span className="text-xl font-extrabold text-[#4f46e5]">{formatAmount(totalAmount)}</span>
              </div>

              <button
                onClick={() => { if (!eventDate) { showToast('Please select an event date.', 'error'); return } setStep(2) }}
                id="proceed-to-payment-btn"
                className="w-full btn-primary py-3 text-base flex items-center justify-center gap-2"
              >
                Proceed to Payment
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ── STEP 2: Payment Method ───────────────────────── */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Select Payment Method</h3>
              <div className="space-y-3">
                {[
                  { id: 'card', icon: <CreditCard className="w-5 h-5" />, label: 'Credit / Debit Card' },
                  { id: 'upi', icon: <Smartphone className="w-5 h-5" />, label: 'UPI' },
                  { id: 'netbanking', icon: <Building2 className="w-5 h-5" />, label: 'Net Banking' },
                  { id: 'venue', icon: <MapPin className="w-5 h-5" />, label: 'Pay at Venue' },
                ].map((m) => (
                  <label
                    key={m.id}
                    htmlFor={`pay-method-${m.id}`}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      paymentMethod === m.id ? 'border-[#4f46e5] bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      id={`pay-method-${m.id}`}
                      name="payment-method"
                      value={m.id}
                      checked={paymentMethod === m.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="sr-only"
                    />
                    <span className={paymentMethod === m.id ? 'text-[#4f46e5]' : 'text-gray-500'}>{m.icon}</span>
                    <span className="font-medium text-gray-800">{m.label}</span>
                    {paymentMethod === m.id && <Check className="w-4 h-4 text-[#4f46e5] ml-auto" />}
                  </label>
                ))}
              </div>
              {/* Extra fields inline */}
              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">UPI ID</label>
                  <input type="text" id="upi-id-step2" placeholder="yourname@upi" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="input-field" />
                </div>
              )}
              {paymentMethod === 'netbanking' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Bank</label>
                  <select id="bank-select-step2" value={bank} onChange={(e) => setBank(e.target.value)} className="input-field">
                    <option value="">-- Choose Bank --</option>
                    {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(1)} className="flex-1 btn-outline py-3">Back</button>
                <button
                  onClick={() => { if (!paymentMethod) { showToast('Please select a payment method.', 'error'); return } setStep(3) }}
                  id="payment-continue-btn"
                  className="flex-1 btn-primary py-3 flex items-center justify-center gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Payment Details ──────────────────────── */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">
                {paymentMethod === 'card' && 'Card Details'}
                {paymentMethod === 'upi' && 'UPI Payment'}
                {paymentMethod === 'netbanking' && 'Net Banking'}
                {paymentMethod === 'venue' && 'Pay at Venue'}
              </h3>

              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Card Number</label>
                    <input
                      type="text"
                      id="card-number"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCard(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className={`input-field font-mono ${errors.card ? 'border-red-400' : ''}`}
                    />
                    {errors.card && <p className="text-xs text-red-500 mt-1">{errors.card}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      id="card-holder"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Full name on card"
                      className={`input-field ${errors.holder ? 'border-red-400' : ''}`}
                    />
                    {errors.holder && <p className="text-xs text-red-500 mt-1">{errors.holder}</p>}
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        id="card-expiry"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        maxLength={5}
                        className={`input-field font-mono ${errors.expiry ? 'border-red-400' : ''}`}
                      />
                      {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">CVV</label>
                      <input
                        type="password"
                        id="card-cvv"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="•••"
                        maxLength={4}
                        className={`input-field ${errors.cvv ? 'border-red-400' : ''}`}
                      />
                      {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">UPI ID</label>
                  <input
                    type="text"
                    id="upi-id"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className={`input-field ${errors.upi ? 'border-red-400' : ''}`}
                  />
                  {errors.upi && <p className="text-xs text-red-500 mt-1">{errors.upi}</p>}
                  <p className="text-xs text-gray-400 mt-2">Enter any UPI ID format: name@ybl, name@ok, etc.</p>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Bank</label>
                  <select id="bank-select" value={bank} onChange={(e) => setBank(e.target.value)} className={`input-field ${errors.bank ? 'border-red-400' : ''}`}>
                    <option value="">-- Select Your Bank --</option>
                    {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  {errors.bank && <p className="text-xs text-red-500 mt-1">{errors.bank}</p>}
                </div>
              )}

              {paymentMethod === 'venue' && (
                <div className="bg-yellow-50 rounded-xl p-4 text-sm text-yellow-800">
                  <p className="font-semibold mb-1">Pay at Venue</p>
                  <p>Your booking will be confirmed. Please carry this booking ID and pay the full amount at the venue on the event day.</p>
                </div>
              )}

              {/* Total summary */}
              <div className="flex justify-between items-center bg-indigo-50 rounded-xl px-4 py-3">
                <span className="font-semibold text-gray-800">Total to Pay</span>
                <span className="text-xl font-extrabold text-[#4f46e5]">{formatAmount(totalAmount)}</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep(2)} className="flex-1 btn-outline py-3">Back</button>
                <button
                  onClick={processPayment}
                  id="pay-now-btn"
                  disabled={processing}
                  className="flex-1 btn-primary py-3 flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {processing ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {paymentMethod === 'venue' ? 'Confirm Booking' : `Pay ${formatAmount(totalAmount)}`}
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 4: Booking Confirmation ─────────────────── */}
          {step === 4 && booking && (
            <div className="text-center space-y-5">
              {/* Animated checkmark */}
              <div className="flex justify-center">
                <div className="circle-scale w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 52 52" className="w-14 h-14" fill="none" stroke="#10b981" strokeWidth="3">
                    <circle cx="26" cy="26" r="25" fill="#d1fae5" />
                    <path d="M14 27l8 8 16-16" className="checkmark-path" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-gray-900">Booking Confirmed!</h3>
                <p className="text-gray-500 mt-1">Your booking is all set. 🎊</p>
              </div>

              {/* Booking details */}
              <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Booking ID</span>
                  <span className="font-bold text-[#4f46e5]">{booking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Vendor</span>
                  <span className="font-semibold text-gray-800">{booking.vendorName}</span>
                </div>
                {booking.packageName && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Package</span>
                    <span className="font-semibold text-gray-800">{booking.packageName}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Event Date</span>
                  <span className="font-semibold text-gray-800">{booking.eventDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Amount Paid</span>
                  <span className="font-bold text-[#10b981]">{formatAmount(booking.totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Payment Method</span>
                  <span className="font-semibold text-gray-800 capitalize">{booking.paymentMethod}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handlePrint}
                  id="download-receipt-btn"
                  className="flex-1 btn-outline py-3 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Receipt
                </button>
                <button
                  onClick={() => { onClose(); navigate('/profile') }}
                  id="go-to-bookings-btn"
                  className="flex-1 btn-primary py-3"
                >
                  My Bookings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
