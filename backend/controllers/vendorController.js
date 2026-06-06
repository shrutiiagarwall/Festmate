const Vendor = require('../models/Vendor')
const { vendorData } = require('../seeds/vendorData')

// Helper: parse minimum price from priceRange string for budget filtering
const parsePriceMin = (priceRange = '') => {
  const match = priceRange.match(/[\d,]+/)
  if (!match) return 0
  return parseInt(match[0].replace(/,/g, ''), 10)
}

// GET /api/vendors
const getAllVendors = async (req, res) => {
  try {
    const { category, city, q, budget } = req.query
    const filter = {}

    if (category && category !== 'all') filter.category = category
    if (city && city !== 'all')         filter.city = new RegExp(city, 'i')

    let vendors = await Vendor.find(filter).lean()

    // Text search on name/description
    if (q) {
      const regex = new RegExp(q, 'i')
      vendors = vendors.filter(
        (v) => regex.test(v.name) || regex.test(v.description) || regex.test(v.city)
      )
    }

    // Budget filter
    if (budget && budget !== 'all') {
      vendors = vendors.filter((v) => {
        const min = parsePriceMin(v.priceRange)
        switch (budget) {
          case 'under5k':  return min < 5000
          case '5k-20k':   return min >= 5000  && min < 20000
          case '20k-50k':  return min >= 20000 && min < 50000
          case '50k+':     return min >= 50000
          default:         return true
        }
      })
    }

    res.json({ success: true, data: vendors })
  } catch (err) {
    console.error('getAllVendors error:', err)
    res.status(500).json({ success: false, message: 'Server error fetching vendors.' })
  }
}

// GET /api/vendors/seed  [dev — seeds vendors from hardcoded data]
const seedVendors = async (req, res) => {
  try {
    await Vendor.deleteMany({})
    const inserted = await Vendor.insertMany(vendorData)
    res.json({ success: true, data: { seeded: inserted.length } })
  } catch (err) {
    console.error('seedVendors error:', err)
    res.status(500).json({ success: false, message: 'Seed failed: ' + err.message })
  }
}

// GET /api/vendors/category/:cat
const getVendorsByCategory = async (req, res) => {
  try {
    const { cat } = req.params
    const filter = (!cat || cat === 'all') ? {} : { category: cat }
    const vendors = await Vendor.find(filter).lean()
    res.json({ success: true, data: vendors })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// GET /api/vendors/:vendorId
const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ id: req.params.vendorId }).lean()
    if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found.' })
    res.json({ success: true, data: vendor })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { getAllVendors, getVendorById, getVendorsByCategory, seedVendors }
