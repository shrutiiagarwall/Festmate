import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, User, Menu, X, LogIn } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import * as cartAPI from '../api/cartAPI.js'
import * as wishlistAPI from '../api/wishlistAPI.js'

export default function Navbar() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  const refreshCounts = useCallback(async () => {
    if (!currentUser) { setCartCount(0); setWishlistCount(0); return }
    try {
      const [cart, wishlist] = await Promise.all([
        cartAPI.getCart(),
        wishlistAPI.getWishlist(),
      ])
      setCartCount(cart.length)
      setWishlistCount(wishlist.length)
    } catch {
      // Silently fail — badges just won't update
    }
  }, [currentUser])

  useEffect(() => {
    refreshCounts()
    window.addEventListener('festmate-storage-update', refreshCounts)
    window.addEventListener('festmate-auth-change', refreshCounts)
    return () => {
      window.removeEventListener('festmate-storage-update', refreshCounts)
      window.removeEventListener('festmate-auth-change', refreshCounts)
    }
  }, [refreshCounts])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const getInitials = (name) => {
    if (!name) return 'U'
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-[#4f46e5] tracking-tight hover:opacity-90 transition-opacity"
          >
            Fest<span className="text-gray-800">Mate</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-gray-600 hover:text-[#4f46e5] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              id="nav-wishlist"
              className="relative p-2 rounded-lg text-gray-600 hover:text-[#4f46e5] hover:bg-indigo-50 transition-all duration-200"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              id="nav-cart"
              className="relative p-2 rounded-lg text-gray-600 hover:text-[#4f46e5] hover:bg-indigo-50 transition-all duration-200"
              title="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#4f46e5] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-2 ml-1">
                <span className="text-sm text-gray-600 hidden lg:block">
                  Hi, <span className="font-semibold text-gray-800">{currentUser.name?.split(' ')[0]}</span>
                </span>
                <Link
                  to="/profile"
                  id="nav-profile"
                  className="w-9 h-9 rounded-full bg-[#4f46e5] text-white text-sm font-bold flex items-center justify-center hover:bg-[#4338ca] transition-colors"
                  title="Profile"
                >
                  {getInitials(currentUser.name)}
                </Link>
              </div>
            ) : (
              <Link
                to="/auth"
                id="nav-signin"
                className="ml-1 flex items-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="nav-mobile-toggle"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block py-2 px-3 text-sm font-medium text-gray-700 hover:text-[#4f46e5] hover:bg-indigo-50 rounded-lg transition-all"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="relative flex items-center gap-2 text-sm text-gray-700 hover:text-[#4f46e5]"
              >
                <Heart className="w-4 h-4" />
                Wishlist
                {wishlistCount > 0 && (
                  <span className="bg-rose-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="relative flex items-center gap-2 text-sm text-gray-700 hover:text-[#4f46e5]"
              >
                <ShoppingCart className="w-4 h-4" />
                Cart
                {cartCount > 0 && (
                  <span className="bg-[#4f46e5] text-white text-xs px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
            {currentUser ? (
              <div className="pt-2 space-y-1">
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 px-3 text-sm font-medium text-gray-700 hover:text-[#4f46e5] hover:bg-indigo-50 rounded-lg transition-all"
                >
                  <User className="w-4 h-4 inline mr-2" />
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 px-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center bg-[#4f46e5] text-white text-sm font-semibold py-2.5 rounded-lg mt-2 hover:bg-[#4338ca] transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
