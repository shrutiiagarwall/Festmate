const User = require('../models/User')

// GET /api/wishlist  [protected]
const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('wishlist')
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' })
    res.json({ success: true, data: user.wishlist })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// POST /api/wishlist/add  [protected]
const addToWishlist = async (req, res) => {
  try {
    const { vendorId, vendorName, category, image, rating, priceRange, city, verified } = req.body
    if (!vendorId) return res.status(400).json({ success: false, message: 'vendorId is required.' })

    const user = await User.findById(req.user.id)
    const alreadyIn = user.wishlist.some((item) => item.vendorId === vendorId)
    if (alreadyIn) {
      return res.status(400).json({ success: false, message: 'Vendor is already in your wishlist.' })
    }

    user.wishlist.push({ vendorId, vendorName, category, image, rating, priceRange, city, verified, addedAt: new Date() })
    await user.save()

    res.status(201).json({ success: true, data: user.wishlist })
  } catch (err) {
    console.error('addToWishlist error:', err)
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// DELETE /api/wishlist/:vendorId  [protected]
const removeFromWishlist = async (req, res) => {
  try {
    const { vendorId } = req.params
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { wishlist: { vendorId } },
    })
    const user = await User.findById(req.user.id).select('wishlist')
    res.json({ success: true, data: user.wishlist })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// GET /api/wishlist/check/:vendorId  [protected]
const checkWishlist = async (req, res) => {
  try {
    const { vendorId } = req.params
    const user = await User.findById(req.user.id).select('wishlist')
    const inWishlist = user.wishlist.some((item) => item.vendorId === vendorId)
    res.json({ success: true, data: { inWishlist } })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { getWishlist, addToWishlist, removeFromWishlist, checkWishlist }
