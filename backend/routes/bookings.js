const express = require('express')
const { createBooking, getBookings, getBookingById } = require('../controllers/bookingController')
const { protectRoute } = require('../middleware/auth')

const router = express.Router()

router.post('/', protectRoute, createBooking)
router.get('/', protectRoute, getBookings)
router.get('/:bookingId', protectRoute, getBookingById)

module.exports = router
