// ── CART ──────────────────────────────────────────────────────
export const getCart = () => JSON.parse(localStorage.getItem('festmate_cart') || '[]')

export const addToCart = (vendor, pkg) => {
  const cart = getCart()
  const existing = cart.find((item) => item.vendorId === vendor.id)
  if (!existing) {
    cart.push({
      vendorId: vendor.id,
      vendorName: vendor.name,
      category: vendor.category,
      image: vendor.image,
      selectedPackage: pkg || vendor.packages[0],
      price: pkg?.price || vendor.packages[0]?.price || vendor.priceRange,
      addedAt: new Date().toISOString(),
    })
    localStorage.setItem('festmate_cart', JSON.stringify(cart))
    return true
  }
  return false // already in cart
}

export const removeFromCart = (vendorId) => {
  const cart = getCart().filter((item) => item.vendorId !== vendorId)
  localStorage.setItem('festmate_cart', JSON.stringify(cart))
}

export const clearCart = () => {
  localStorage.setItem('festmate_cart', '[]')
}

// ── WISHLIST ──────────────────────────────────────────────────
export const getWishlist = () => JSON.parse(localStorage.getItem('festmate_wishlist') || '[]')

export const addToWishlist = (vendor) => {
  const wishlist = getWishlist()
  const existing = wishlist.find((item) => item.vendorId === vendor.id)
  if (!existing) {
    wishlist.push({
      vendorId: vendor.id,
      vendorName: vendor.name,
      category: vendor.category,
      image: vendor.image,
      rating: vendor.rating,
      priceRange: vendor.priceRange,
      city: vendor.city,
      verified: vendor.verified,
      addedAt: new Date().toISOString(),
    })
    localStorage.setItem('festmate_wishlist', JSON.stringify(wishlist))
    return true
  }
  return false
}

export const removeFromWishlist = (vendorId) => {
  const wishlist = getWishlist().filter((item) => item.vendorId !== vendorId)
  localStorage.setItem('festmate_wishlist', JSON.stringify(wishlist))
}

export const isInWishlist = (vendorId) => {
  return getWishlist().some((item) => item.vendorId === vendorId)
}

// ── BOOKINGS ──────────────────────────────────────────────────
export const getBookings = () => JSON.parse(localStorage.getItem('festmate_bookings') || '[]')

export const saveBooking = (booking) => {
  const bookings = getBookings()
  bookings.push({
    ...booking,
    id: 'FM-' + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toISOString(),
  })
  localStorage.setItem('festmate_bookings', JSON.stringify(bookings))
  return bookings[bookings.length - 1]
}

// ── REVIEWS ───────────────────────────────────────────────────
export const getReviews = () => JSON.parse(localStorage.getItem('festmate_reviews') || '[]')

export const saveReview = (review) => {
  const reviews = getReviews()
  reviews.push({
    ...review,
    id: 'rev-' + Date.now(),
    createdAt: new Date().toISOString(),
  })
  localStorage.setItem('festmate_reviews', JSON.stringify(reviews))
}

export const getReviewsByVendor = (vendorId) =>
  getReviews().filter((r) => r.vendorId === vendorId)

// ── VENDOR PROFILE ─────────────────────────────────────────────
export const getVendorProfile = () =>
  JSON.parse(localStorage.getItem('festmate_vendor_profile') || 'null')

export const saveVendorProfile = (profile) => {
  localStorage.setItem('festmate_vendor_profile', JSON.stringify(profile))
}

export const getVendorAvailability = () =>
  JSON.parse(localStorage.getItem('festmate_vendor_availability') || '[]')

export const saveVendorAvailability = (dates) => {
  localStorage.setItem('festmate_vendor_availability', JSON.stringify(dates))
}
