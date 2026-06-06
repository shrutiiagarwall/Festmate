const mongoose = require('mongoose')

const packageSchema = new mongoose.Schema({
  name:        { type: String },
  price:       { type: String },
  description: { type: String },
}, { _id: false })

const vendorSchema = new mongoose.Schema({
  id:          { type: String, required: true, unique: true },  // slug e.g. 'inv-001'
  name:        { type: String, required: true },
  category:    { type: String, required: true },
  rating:      { type: Number, default: 0 },
  reviews:     { type: Number, default: 0 },
  verified:    { type: Boolean, default: false },
  priceRange:  { type: String, default: '' },
  city:        { type: String, default: '' },
  description: { type: String, default: '' },
  image:       { type: String, default: '' },
  portfolio:   [{ type: String }],
  availability: {
    bookedDates: [{ type: String }],
  },
  packages: [packageSchema],
})

// Indexes for filtering
vendorSchema.index({ category: 1 })
vendorSchema.index({ city: 1 })
vendorSchema.index({ name: 'text', description: 'text' })

module.exports = mongoose.model('Vendor', vendorSchema)
