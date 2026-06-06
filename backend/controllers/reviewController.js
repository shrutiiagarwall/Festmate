const Review = require('../models/Review')
const User = require('../models/User')

// GET /api/reviews/vendor/:vendorId  [public]
const getReviewsByVendor = async (req, res) => {
  try {
    const reviews = await Review.find({ vendorId: req.params.vendorId }).sort({ createdAt: -1 })
    res.json({ success: true, data: reviews })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// POST /api/reviews  [protected]
const submitReview = async (req, res) => {
  try {
    const { vendorId, rating, comment } = req.body
    if (!vendorId) return res.status(400).json({ success: false, message: 'vendorId is required.' })
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' })
    if (!comment || comment.trim().length < 3) return res.status(400).json({ success: false, message: 'Comment must be at least 3 characters.' })

    // Get user name
    const user = await User.findById(req.user.id).select('name')
    const userName = user ? user.name : 'Anonymous'

    // Upsert — replace existing review for same vendor+user if any
    const review = await Review.findOneAndUpdate(
      { vendorId, userId: req.user.id },
      { rating, comment: comment.trim(), userName, createdAt: new Date() },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )

    res.status(201).json({ success: true, data: review })
  } catch (err) {
    console.error('submitReview error:', err)
    res.status(500).json({ success: false, message: 'Server error submitting review.' })
  }
}

// GET /api/reviews/my  [protected]
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json({ success: true, data: reviews })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { getReviewsByVendor, submitReview, getMyReviews }
