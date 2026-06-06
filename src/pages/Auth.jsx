import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { validateEmail, validatePassword } from '../utils/auth.js'
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react'

export default function Auth() {
  const { login, register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [mode, setMode] = useState('signin')
  const [showPass, setShowPass] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [contact, setContact] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (mode === 'signup' && !name.trim()) errs.name = 'Full name is required.'
    if (!validateEmail(email)) errs.email = 'Enter a valid email address.'
    if (!validatePassword(password)) errs.password = 'Password must be at least 6 characters.'
    if (mode === 'signup' && contact && !/^\d{10}$/.test(contact)) errs.contact = 'Enter a valid 10-digit phone number.'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setSubmitting(true)
    try {
      if (mode === 'signup') {
        await register(name.trim(), email.trim().toLowerCase(), password, contact.trim())
        showToast('Account created! Welcome to FestMate 🎉', 'success')
      } else {
        await login(email.trim().toLowerCase(), password)
        showToast('Welcome back! 👋', 'success')
      }
      navigate('/')
    } catch (err) {
      showToast(err.message || 'Something went wrong. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const toggleMode = () => {
    setMode(mode === 'signin' ? 'signup' : 'signin')
    setErrors({})
    setName(''); setEmail(''); setContact(''); setPassword('')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Brand header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-extrabold text-[#4f46e5]">
            Fest<span className="text-gray-800">Mate</span>
          </Link>
          <p className="text-gray-500 mt-2 text-sm">Plan your perfect event with the best vendors</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
            <button
              onClick={() => { setMode('signin'); setErrors({}) }}
              id="tab-signin"
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${mode === 'signin' ? 'bg-white shadow text-[#4f46e5]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setErrors({}) }}
              id="tab-signup"
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${mode === 'signup' ? 'bg-white shadow text-[#4f46e5]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="auth-name">Full Name *</label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Amit Sharma"
                  className={`input-field ${errors.name ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="auth-email">Email Address *</label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`input-field ${errors.email ? 'border-red-400 ring-1 ring-red-400' : ''}`}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="auth-contact">Contact Number</label>
                <input
                  id="auth-contact"
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`input-field ${errors.contact ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                />
                {errors.contact && <p className="text-xs text-red-500 mt-1">{errors.contact}</p>}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="auth-password">Password *</label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className={`input-field pr-10 ${errors.password ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  id="toggle-password"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              id="auth-submit-btn"
              disabled={submitting}
              className="w-full btn-primary py-3 text-base flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              {submitting ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : mode === 'signin' ? (
                <><LogIn className="w-4 h-4" /> Sign In</>
              ) : (
                <><UserPlus className="w-4 h-4" /> Create Account</>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={toggleMode}
              id="auth-toggle-link"
              className="text-[#4f46e5] font-semibold hover:underline"
            >
              {mode === 'signin' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </main>
  )
}
