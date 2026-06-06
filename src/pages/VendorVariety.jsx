import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { occasions, occasionCategories, categoryDisplayNames, categoryIcons } from '../data/occasions.js'
import { ChevronRight } from 'lucide-react'

export default function VendorVariety() {
  const { occasionId } = useParams()
  const navigate = useNavigate()

  const occasion = occasions.find((o) => o.id === occasionId)
  const categories = occasionCategories[occasionId] || []

  if (!occasion) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Occasion not found</h1>
          <Link to="/" className="btn-primary px-6 py-2.5">Back to Home</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header with occasion image */}
      <div
        className="relative flex items-end px-6 py-8"
        style={{
          height: '220px',
          backgroundImage: `url(${occasion.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.55)' }} />
        <div className="relative z-10 w-full max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white font-semibold">{occasion.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow">
            {occasion.name}
          </h1>
          <p className="text-white/80 mt-1 text-sm">Choose a vendor category to get started</p>
        </div>
      </div>

      {/* Categories grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <p className="text-sm text-gray-500 mb-5 font-medium">
          {categories.length} vendor categor{categories.length !== 1 ? 'ies' : 'y'} available
        </p>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          onMouseLeave={(e) => {
            // Reset all buttons opacity on leave
            e.currentTarget.querySelectorAll('button').forEach((b) => { b.style.opacity = '' })
          }}
          onMouseEnter={(e) => {
            // Dim non-hovered siblings is handled inline
          }}
        >
          {categories.map((cat) => {
            const icon = categoryIcons[cat] || '📋'
            const name = categoryDisplayNames[cat] || cat
            return (
              <button
                key={cat}
                id={`category-btn-${cat}`}
                onClick={() => navigate(`/occasion/${occasionId}/${cat}`)}
                className="group flex items-center gap-4 bg-white border-2 border-transparent hover:border-[#4f46e5] rounded-2xl px-5 py-4 text-left shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                onMouseEnter={(e) => {
                  const siblings = e.currentTarget.parentElement.querySelectorAll('button')
                  siblings.forEach((b) => {
                    if (b !== e.currentTarget) b.style.opacity = '0.6'
                  })
                }}
                onMouseLeave={(e) => {
                  const siblings = e.currentTarget.parentElement.querySelectorAll('button')
                  siblings.forEach((b) => { b.style.opacity = '' })
                }}
              >
                <span className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  {icon}
                </span>
                <div className="flex-1 min-w-0">
                  <span className="font-semibold text-gray-800 text-sm group-hover:text-[#4f46e5] transition-colors">
                    {name}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#4f46e5] flex-shrink-0 transition-colors group-hover:translate-x-1 duration-200" />
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}
