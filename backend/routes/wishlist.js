const express = require('express')
const { getWishlist, addToWishlist, removeFromWishlist, checkWishlist } = require('../controllers/wishlistController')
const { protectRoute } = require('../middleware/auth')

const router = express.Router()

router.get('/', protectRoute, getWishlist)
router.post('/add', protectRoute, addToWishlist)
router.get('/check/:vendorId', protectRoute, checkWishlist)
router.delete('/:vendorId', protectRoute, removeFromWishlist)

module.exports = router
