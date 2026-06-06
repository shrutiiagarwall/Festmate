const express = require('express')
const { getAllVendors, getVendorById, getVendorsByCategory, seedVendors } = require('../controllers/vendorController')

const router = express.Router()

// IMPORTANT: /seed and /category/:cat must come BEFORE /:vendorId
// to avoid Express matching 'seed' as a vendorId param
router.get('/seed', seedVendors)
router.get('/category/:cat', getVendorsByCategory)
router.get('/', getAllVendors)
router.get('/:vendorId', getVendorById)

module.exports = router
