require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') })
const mongoose = require('mongoose')
const Vendor = require('../models/Vendor')
const { vendorData } = require('./vendorData')

const seedVendors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB')

    await Vendor.deleteMany({})
    console.log('🗑️  Cleared existing vendors')

    const inserted = await Vendor.insertMany(vendorData)
    console.log(`✅ Seeded ${inserted.length} vendors successfully!`)

    const categories = [...new Set(vendorData.map((v) => v.category))]
    console.log(`   Categories: ${categories.join(', ')}`)

    await mongoose.disconnect()
    console.log('🔌 Disconnected from MongoDB')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seedVendors()
