import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { occasions, categoryDisplayNames } from '../data/occasions.js'
import * as vendorAPI from '../api/vendorAPI.js'
import { filterVendors } from '../utils/filters.js'
import VendorCard from '../components/VendorCard.jsx'
import PortfolioModal from '../components/PortfolioModal.jsx'

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'rating', label: 'Rating (High→Low)' },
  { value: 'price-asc', label: 'Price (Low→High)' },
  { value: 'price-desc', label: 'Price (High→Low)' },
  { value: 'reviews', label: 'Most Reviewed' },
]
const CITIES = ['all','Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Jaipur','Jamshedpur','Ranchi']
const BUDGETS = [
  { value: 'all', label: 'Any Budget' },
  { value: 'under5k', label: 'Under ₹5,000' },
  { value: '5k-20k', label: '₹5,000 – ₹20,000' },
  { value: '20k-50k', label: '₹20,000 – ₹50,000' },
  { value: '50k+', label: '₹50,000+' },
]

export default function VendorList() {
  const { occasionId, category } = useParams()
  const [searchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('relevance')
  const [city, setCity] = useState(searchParams.get('city') || 'all')
  const [budget, setBudget] = useState(searchParams.get('budget') || 'all')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [portfolioVendor, setPortfolioVendor] = useState(null)
  const [baseVendors, setBaseVendors] = useState([])
  const [loading, setLoading] = useState(true)

  const occasion = occasions.find((o) => o.id === occasionId)
  const categoryName = categoryDisplayNames[category] || category || 'All Vendors'

  useEffect(() => {
    setLoading(true)
    vendorAPI.getVendorsByCategory(category || 'all')
      .then((data) => setBaseVendors(data || []))
      .catch(() => setBaseVendors([]))
      .finally(() => setLoading(false))
  }, [category])

  const filtered = useMemo(() => {
    return filterVendors(baseVendors, {
      city,
      budget,
      verifiedOnly,
      sortBy,
      query: searchParams.get('q') || '',
    })
  }, [baseVendors, city, budget, verifiedOnly, sortBy, searchParams])

  const activeFilters = [
    city !== 'all' && { key: 'city', label: `📍 ${city}`, clear: () => setCity('all') },
    budget !== 'all' && { key: 'budget', label: `💰 ${BUDGETS.find((b) => b.value === budget)?.label}`, clear: () => setBudget('all') },
    verifiedOnly && { key: 'verified', label: '✅ Verified Only', clear: () => setVerifiedOnly(false) },
  ].filter(Boolean)

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 flex-wrap">
            <Link to="/" className="hover:text-[#4f46e5] transition-colors">Home</Link>
            {occasion && (
              <>
                <ChevronRight className="w-3 h-3" />
                <Link to={`/occasion/${occasionId}`} className="hover:text-[#4f46e5] transition-colors capitalize">{occasion.name}</Link>
              </>
            )}
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900 font-semibold">{categoryName}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{categoryName}</h1>
          <p className="text-gray-500 text-sm mt-1">{loading ? 'Loading...' : `${filtered.length} vendor${filtered.length !== 1 ? 's' : ''} found`}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            id="vendor-sort"
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] bg-white"
          >
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          {/* City */}
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            id="vendor-city"
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] bg-white"
          >
            {CITIES.map((c) => <option key={c} value={c}>{c === 'all' ? 'All Cities' : c}</option>)}
          </select>

          {/* Budget */}
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            id="vendor-budget"
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] bg-white"
          >
            {BUDGETS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </select>

          {/* Verified toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <div
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              id="verified-toggle"
              className={`w-10 h-5 rounded-full transition-colors duration-200 relative ${verifiedOnly ? 'bg-[#4f46e5]' : 'bg-gray-300'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all duration-200 ${verifiedOnly ? 'left-5' : 'left-0.5'}`} />
            </div>
            <span className="text-sm font-medium text-gray-700">Verified Only</span>
          </label>
        </div>

        {/* Active filter chips */}
        {activeFilters.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <button
                key={f.key}
                onClick={f.clear}
                className="filter-chip hover:bg-indigo-200 transition-colors"
              >
                {f.label}
                <X className="w-3 h-3 ml-1" />
              </button>
            ))}
            {activeFilters.length > 1 && (
              <button
                onClick={() => { setCity('all'); setBudget('all'); setVerifiedOnly(false) }}
                className="text-xs text-red-500 hover:underline font-medium"
              >
                Clear all
              </button>
            )}
          </div>
        )}
      </div>

      {/* Vendor List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#4f46e5] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-5xl mb-4">🔍</p>
            <h2 className="text-xl font-bold text-gray-700 mb-2">No vendors found</h2>
            <p className="text-gray-400 mb-4">Try changing your filters</p>
            <button
              onClick={() => { setCity('all'); setBudget('all'); setVerifiedOnly(false) }}
              className="btn-primary px-6 py-2.5"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                onPortfolioClick={setPortfolioVendor}
              />
            ))}
          </div>
        )}
      </div>

      {portfolioVendor && (
        <PortfolioModal vendor={portfolioVendor} onClose={() => setPortfolioVendor(null)} />
      )}
    </main>
  )
}
