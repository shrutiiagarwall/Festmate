const Booking = require('../models/Booking')

// POST /api/bookings  [protected]
const createBooking = async (req, res) => {
  try {
    const { vendorId, vendorName, packageName, packagePrice, eventDate, paymentMethod, totalAmount } = req.body

    if (!eventDate) {
      return res.status(400).json({ success: false, message: 'Event date is required.' })
    }
    if (!paymentMethod) {
      return res.status(400).json({ success: false, message: 'Payment method is required.' })
    }

    const booking = await Booking.create({
      userId:        req.user.id,
      vendorId:      vendorId || '',
      vendorName:    vendorName || '',
      packageName:   packageName || '',
      packagePrice:  packagePrice || '',
      eventDate,
      paymentMethod,
      paymentStatus: 'paid',
      totalAmount:   Number(totalAmount) || 0,
    })

    res.status(201).json({ success: true, data: booking })
  } catch (err) {
    console.error('createBooking error:', err)
    res.status(500).json({ success: false, message: 'Server error creating booking.' })
  }
}

// GET /api/bookings  [protected]
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json({ success: true, data: bookings })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// GET /api/bookings/:bookingId  [protected]
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId, userId: req.user.id })
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' })
    res.json({ success: true, data: booking })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { createBooking, getBookings, getBookingById }
