const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const cartItemSchema = new mongoose.Schema({
  vendorId:        { type: String, required: true },
  vendorName:      { type: String },
  category:        { type: String },
  image:           { type: String },
  selectedPackage: {
    name:        String,
    price:       String,
    description: String,
  },
  price:   { type: String },
  addedAt: { type: Date, default: Date.now },
}, { _id: false })

const wishlistItemSchema = new mongoose.Schema({
  vendorId:   { type: String, required: true },
  vendorName: String,
  category:   String,
  image:      String,
  rating:     Number,
  priceRange: String,
  city:       String,
  verified:   Boolean,
  addedAt:    { type: Date, default: Date.now },
}, { _id: false })

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  contact:  { type: String, default: '' },
  address:  { type: String, default: '' },
  city:     { type: String, default: '' },
  role:     { type: String, enum: ['user', 'vendor'], default: 'user' },
  cart:     [cartItemSchema],
  wishlist: [wishlistItemSchema],
  joinedAt: { type: Date, default: Date.now },
})

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

// Compare plain password with hash
userSchema.methods.matchPassword = async function (plain) {
  return bcrypt.compare(plain, this.password)
}

// Never send password in JSON responses
userSchema.methods.toJSON = function () {
  const obj = this.toObject()
  delete obj.password
  return obj
}

module.exports = mongoose.model('User', userSchema)
