const User = require('../models/User')

// GET /api/cart  [protected]
const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('cart')
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' })
    res.json({ success: true, data: user.cart })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// POST /api/cart/add  [protected]
const addToCart = async (req, res) => {
  try {
    const { vendorId, vendorName, category, image, selectedPackage, price } = req.body
    if (!vendorId) return res.status(400).json({ success: false, message: 'vendorId is required.' })

    const user = await User.findById(req.user.id)
    const alreadyInCart = user.cart.some((item) => item.vendorId === vendorId)
    if (alreadyInCart) {
      return res.status(400).json({ success: false, message: 'Vendor is already in your cart.' })
    }

    user.cart.push({ vendorId, vendorName, category, image, selectedPackage, price, addedAt: new Date() })
    await user.save()

    res.status(201).json({ success: true, data: user.cart })
  } catch (err) {
    console.error('addToCart error:', err)
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// DELETE /api/cart/clear  [protected]
const clearCart = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { $set: { cart: [] } })
    res.json({ success: true, data: [] })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// DELETE /api/cart/:vendorId  [protected]
const removeFromCart = async (req, res) => {
  try {
    const { vendorId } = req.params
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { cart: { vendorId } },
    })
    const user = await User.findById(req.user.id).select('cart')
    res.json({ success: true, data: user.cart })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { getCart, addToCart, removeFromCart, clearCart }
