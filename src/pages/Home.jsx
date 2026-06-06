import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import VendorCard from '../components/VendorCard.jsx'
import PortfolioModal from '../components/PortfolioModal.jsx'
import { occasions } from '../data/occasions.js'
import { searchAllVendors } from '../utils/filters.js'
import { Hotel, Train, Plane, Car } from 'lucide-react'

export default function Home() {
  const [searchResults, setSearchResults] = useState(null)
  const [portfolioVendor, setPortfolioVendor] = useState(null)

  const handleSearch = ({ query, city, category, budget }) => {
    const results = searchAllVendors(query, city, budget)
    setSearchResults(results)
    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero */}
      <section
        className="relative flex items-center justify-center text-white"
        style={{
          height: '60vh',
          backgroundImage: 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Plan Your <span className="text-[#a78bfa]">Perfect Event</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8">
            Find the best vendors and services for any occasion
          </p>
          <a
            href="#occasions"
            id="hero-cta"
            className="inline-flex items-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-200 hover:scale-105 shadow-xl"
          >
            Get Started ✨
          </a>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-white shadow-sm py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Search Results (inline) */}
      {searchResults !== null && (
        <section id="search-results" className="py-8 px-4 sm:px-6 max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
            </h2>
            <button
              onClick={() => setSearchResults(null)}
              className="text-sm text-[#4f46e5] hover:underline"
            >
              Clear results
            </button>
          </div>
          {searchResults.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-semibold text-gray-600">No vendors found</p>
              <p className="text-sm mt-1">Try different keywords or filters</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {searchResults.slice(0, 12).map((v) => (
                <VendorCard key={v.id} vendor={v} onPortfolioClick={setPortfolioVendor} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Occasions Grid */}
      <section id="occasions" className="py-14 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Choose Your <span className="text-[#4f46e5]">Occasion</span>
            </h2>
            <p className="text-gray-500 text-lg">Select your event type to find the perfect vendors</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {occasions.map((occ) => (
              <Link
                key={occ.id}
                to={occ.path}
                id={`occasion-${occ.id}`}
                className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                style={{ height: '180px' }}
              >
                <img
                  src={occ.image}
                  alt={occ.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 occasion-overlay" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-base leading-tight drop-shadow">{occ.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Travel & Accommodation */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
              Travel & <span className="text-[#4f46e5]">Accommodation</span>
            </h2>
            <p className="text-gray-500 text-lg">Complete your event with seamless travel arrangements</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Hotel, label: 'Hotels & Resorts', desc: 'Find the perfect stay for your event', color: 'bg-blue-50 text-blue-600', id: 'travel-hotels' },
              { icon: Train, label: 'Train Bookings', desc: 'Convenient travel arrangements', color: 'bg-green-50 text-green-600', id: 'travel-train' },
              { icon: Plane, label: 'Flight Bookings', desc: 'Reach your destination hassle-free', color: 'bg-purple-50 text-purple-600', id: 'travel-flight' },
              { icon: Car, label: 'Car Bookings', desc: 'Pickup and drop your relatives', color: 'bg-orange-50 text-orange-600', id: 'travel-car' },
            ].map(({ icon: Icon, label, desc, color, id }) => (
              <div
                key={id}
                id={id}
                className="bg-[#eeeded] rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              >
                <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{label}</h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">{desc}</p>
                <button className="text-sm font-semibold text-[#4f46e5] hover:underline">Explore →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio modal */}
      {portfolioVendor && (
        <PortfolioModal vendor={portfolioVendor} onClose={() => setPortfolioVendor(null)} />
      )}
    </main>
  )
}
