const express = require('express')
const { body } = require('express-validator')
const { register, login, getMe, updateProfile } = require('../controllers/authController')
const { protectRoute } = require('../middleware/auth')

const router = express.Router()

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required.'),
    body('email').isEmail().withMessage('Please enter a valid email.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
  ],
  register
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please enter a valid email.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  login
)

router.get('/me', protectRoute, getMe)
router.put('/profile', protectRoute, updateProfile)

module.exports = router
