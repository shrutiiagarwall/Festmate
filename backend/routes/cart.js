const express = require('express')
const { getCart, addToCart, removeFromCart, clearCart } = require('../controllers/cartController')
const { protectRoute } = require('../middleware/auth')

const router = express.Router()

// IMPORTANT: /clear must come before /:vendorId
router.get('/', protectRoute, getCart)
router.post('/add', protectRoute, addToCart)
router.delete('/clear', protectRoute, clearCart)
router.delete('/:vendorId', protectRoute, removeFromCart)

module.exports = router
