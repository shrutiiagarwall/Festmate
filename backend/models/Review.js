const mongoose = require('mongoose')

const reviewSchema = new mongoose.Schema({
  vendorId: { type: String, required: true },
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, default: 'Anonymous' },
  rating:   { type: Number, required: true, min: 1, max: 5 },
  comment:  { type: String, required: true, trim: true },
  createdAt:{ type: Date, default: Date.now },
})

// One review per user per vendor
reviewSchema.index({ vendorId: 1, userId: 1 }, { unique: true })

module.exports = mongoose.model('Review', reviewSchema)
