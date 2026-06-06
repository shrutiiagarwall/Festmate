import { vendors } from '../data/vendors.js'

// Parse price range string to get minimum price for comparison
export const parsePriceMin = (priceRange) => {
  if (!priceRange) return 0
  const match = priceRange.match(/₹([\d,]+)/)
  if (match) return parseInt(match[1].replace(/,/g, ''), 10)
  return 0
}

// Filter and sort vendors
export const filterVendors = (vendorList, { city, budget, verifiedOnly, sortBy, query }) => {
  let filtered = [...vendorList]

  // Text search
  if (query) {
    const q = query.toLowerCase()
    filtered = filtered.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q)
    )
  }

  // City filter
  if (city && city !== 'all') {
    filtered = filtered.filter((v) => v.city.toLowerCase() === city.toLowerCase())
  }

  // Budget filter
  if (budget && budget !== 'all') {
    filtered = filtered.filter((v) => {
      const min = parsePriceMin(v.priceRange)
      switch (budget) {
        case 'under5k': return min < 5000
        case '5k-20k': return min >= 5000 && min < 20000
        case '20k-50k': return min >= 20000 && min < 50000
        case '50k+': return min >= 50000
        default: return true
      }
    })
  }

  // Verified filter
  if (verifiedOnly) {
    filtered = filtered.filter((v) => v.verified)
  }

  // Sorting
  switch (sortBy) {
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating)
      break
    case 'price-asc':
      filtered.sort((a, b) => parsePriceMin(a.priceRange) - parsePriceMin(b.priceRange))
      break
    case 'price-desc':
      filtered.sort((a, b) => parsePriceMin(b.priceRange) - parsePriceMin(a.priceRange))
      break
    case 'reviews':
      filtered.sort((a, b) => b.reviews - a.reviews)
      break
    default:
      break // relevance — keep original order
  }

  return filtered
}

// Search across ALL vendors
export const searchAllVendors = (query, city, budget) => {
  return filterVendors(vendors, { query, city, budget, verifiedOnly: false, sortBy: 'relevance' })
}
