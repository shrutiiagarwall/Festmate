const express = require('express')
const { getReviewsByVendor, submitReview, getMyReviews } = require('../controllers/reviewController')
const { protectRoute } = require('../middleware/auth')

const router = express.Router()

router.get('/my', protectRoute, getMyReviews)              // protected - must be before :vendorId
router.get('/vendor/:vendorId', getReviewsByVendor)        // public
router.post('/', protectRoute, submitReview)               // protected

module.exports = router
