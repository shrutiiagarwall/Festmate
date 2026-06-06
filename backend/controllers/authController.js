const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator')
const User = require('../models/User')

const generateToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  )

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg })
    }

    const { name, email, password, contact } = req.body

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' })
    }

    const user = await User.create({ name, email, password, contact: contact || '' })
    const token = generateToken(user)

    res.status(201).json({
      success: true,
      data: { token, user: user.toJSON() },
    })
  } catch (err) {
    console.error('register error:', err)
    res.status(500).json({ success: false, message: 'Server error during registration.' })
  }
}

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: errors.array()[0].msg })
    }

    const { email, password } = req.body

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' })
    }

    const isMatch = await user.matchPassword(password)
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' })
    }

    const token = generateToken(user)
    res.json({
      success: true,
      data: { token, user: user.toJSON() },
    })
  } catch (err) {
    console.error('login error:', err)
    res.status(500).json({ success: false, message: 'Server error during login.' })
  }
}

// GET /api/auth/me  [protected]
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' })
    res.json({ success: true, data: user })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

// PUT /api/auth/profile  [protected]
const updateProfile = async (req, res) => {
  try {
    const { name, contact, address, city } = req.body
    const update = {}
    if (name)    update.name    = name.trim()
    if (contact !== undefined) update.contact = contact
    if (address !== undefined) update.address = address
    if (city    !== undefined) update.city    = city

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: update },
      { new: true, runValidators: true }
    ).select('-password')

    if (!user) return res.status(404).json({ success: false, message: 'User not found.' })
    res.json({ success: true, data: user })
  } catch (err) {
    console.error('updateProfile error:', err)
    res.status(500).json({ success: false, message: 'Server error.' })
  }
}

module.exports = { register, login, getMe, updateProfile }
