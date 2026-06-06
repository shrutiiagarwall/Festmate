const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
  bookingId:     { type: String, unique: true },
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vendorId:      { type: String },
  vendorName:    { type: String },
  packageName:   { type: String },
  packagePrice:  { type: String },
  eventDate:     { type: String },
  paymentMethod: { type: String, enum: ['card', 'upi', 'netbanking', 'venue'], default: 'card' },
  paymentStatus: { type: String, default: 'paid' },
  totalAmount:   { type: Number, default: 0 },
  createdAt:     { type: Date, default: Date.now },
})

// Auto-generate bookingId before save
bookingSchema.pre('save', function (next) {
  if (!this.bookingId) {
    this.bookingId = 'FM-' + Math.floor(100000 + Math.random() * 900000)
  }
  next()
})

module.exports = mongoose.model('Booking', bookingSchema)
