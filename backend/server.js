require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

// Route imports
const authRoutes     = require('./routes/auth')
const vendorRoutes   = require('./routes/vendors')
const cartRoutes     = require('./routes/cart')
const wishlistRoutes = require('./routes/wishlist')
const bookingRoutes  = require('./routes/bookings')
const reviewRoutes   = require('./routes/reviews')

// Connect to MongoDB
connectDB()

const app = express()

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'FestMate API is running 🚀', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth',     authRoutes)
app.use('/api/vendors',  vendorRoutes)
app.use('/api/cart',     cartRoutes)
app.use('/api/wishlist', wishlistRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/reviews',  reviewRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error.',
  })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 FestMate backend running on http://localhost:${PORT}`)
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`)
})
