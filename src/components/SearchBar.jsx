import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Tag, DollarSign } from 'lucide-react'

const CITIES = ['All Cities','Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Jaipur','Jamshedpur','Ranchi']
const CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'invitation-cards', label: 'Invitation Card Vendors' },
  { value: 'tent-vendors', label: 'Tent Vendors' },
  { value: 'event-decorators', label: 'Event Decorators' },
  { value: 'caterers', label: 'Caterers' },
  { value: 'photographers-videographers', label: 'Photographers & Videographers' },
  { value: 'security-guards', label: 'Security Guards' },
  { value: 'sweet-vendors', label: 'Sweet Vendors' },
  { value: 'flower-vendors', label: 'Flower Vendors' },
  { value: 'singers-orchestras-bands', label: 'Singers / Bands / Orchestras' },
  { value: 'attire-renting', label: 'Attire Renting Shops' },
  { value: 'attire-buying', label: 'Attire Buying Shops' },
  { value: 'event-locations', label: 'Event Locations & Venues' },
  { value: 'makeup-artists', label: 'Makeup Artists' },
  { value: 'priest-rituals', label: 'Priest for Sacred Rituals' },
  { value: 'gold-jewellery', label: 'Gold Jewellery Shops' },
  { value: 'artificial-jewellery', label: 'Artificial Jewellery Shops' },
]
const BUDGETS = [
  { value: 'all', label: 'Any Budget' },
  { value: 'under5k', label: 'Under ₹5,000' },
  { value: '5k-20k', label: '₹5,000 – ₹20,000' },
  { value: '20k-50k', label: '₹20,000 – ₹50,000' },
  { value: '50k+', label: '₹50,000+' },
]

export default function SearchBar({ onSearch }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('all')
  const [category, setCategory] = useState('all')
  const [budget, setBudget] = useState('all')

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch({ query, city, category, budget })
      return
    }
    const cat = category !== 'all' ? category : 'all'
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (city !== 'all') params.set('city', city)
    if (budget !== 'all') params.set('budget', budget)
    navigate(`/occasion/all/${cat}?${params.toString()}`)
  }

  const selectClass =
    'flex-1 min-w-0 border-0 bg-transparent text-sm text-gray-700 focus:outline-none focus:ring-0 cursor-pointer py-2 pl-2 pr-8 appearance-none'

  return (
    <form
      onSubmit={handleSearch}
      className="w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-3 flex flex-col md:flex-row gap-3"
    >
      {/* Text search */}
      <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-xl px-4 py-2.5">
        <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <input
          type="text"
          id="search-input"
          placeholder="Search vendors, categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* City dropdown */}
      <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-xl px-4 py-1.5 relative">
        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          id="search-city"
          className={selectClass}
        >
          {CITIES.map((c) => (
            <option key={c} value={c === 'All Cities' ? 'all' : c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Category dropdown */}
      <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-xl px-4 py-1.5 relative">
        <Tag className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          id="search-category"
          className={selectClass}
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* Budget dropdown */}
      <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-xl px-4 py-1.5 relative">
        <DollarSign className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          id="search-budget"
          className={selectClass}
        >
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>{b.label}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        id="search-btn"
        className="bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold px-8 py-3 rounded-xl text-sm transition-all duration-200 flex-shrink-0 flex items-center gap-2"
      >
        <Search className="w-4 h-4" />
        Search
      </button>
    </form>
  )
}
