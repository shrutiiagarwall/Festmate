import React from 'react'
import { useNavigate } from 'react-router-dom'

const SERVICES = [
  { emoji: '📬', name: 'Invitation Card Vendors', desc: 'Custom designed cards for every occasion', cat: 'invitation-cards' },
  { emoji: '⛺', name: 'Tent Vendors', desc: 'Elegant canopies and shamiana setups', cat: 'tent-vendors' },
  { emoji: '🎀', name: 'Event Decorators', desc: 'Transform any venue into a dream setting', cat: 'event-decorators' },
  { emoji: '🍽️', name: 'Food Catering Vendors', desc: 'Delicious menus for every palate', cat: 'caterers' },
  { emoji: '📸', name: 'Photographers & Videographers', desc: 'Capture every precious moment', cat: 'photographers-videographers' },
  { emoji: '🔒', name: 'Security Guards', desc: 'Professional security for your events', cat: 'security-guards' },
  { emoji: '🍬', name: 'Sweet Vendors', desc: 'Traditional mithai and dessert spreads', cat: 'sweet-vendors' },
  { emoji: '💐', name: 'Flower Vendors', desc: 'Fresh floral arrangements and mandap décor', cat: 'flower-vendors' },
  { emoji: '🎵', name: 'Singers / Bands / Orchestras', desc: 'Live music for the perfect ambience', cat: 'singers-orchestras-bands' },
  { emoji: '👗', name: 'Attire Renting', desc: 'Rent designer outfits for any occasion', cat: 'attire-renting' },
  { emoji: '🛍️', name: 'Attire Buying', desc: 'Purchase from curated ethnic collections', cat: 'attire-buying' },
  { emoji: '📍', name: 'Event Venues', desc: 'Find the perfect hall, resort or open ground', cat: 'event-locations' },
  { emoji: '💄', name: 'Makeup Artists', desc: 'Bridal and party makeup by professionals', cat: 'makeup-artists' },
  { emoji: '🙏', name: 'Priests & Pandits', desc: 'Trained priests for all sacred rituals', cat: 'priest-rituals' },
  { emoji: '💍', name: 'Gold Jewellery', desc: 'Trusted jewellers for weddings and ceremonies', cat: 'gold-jewellery' },
  { emoji: '✨', name: 'Artificial Jewellery', desc: 'Trendy imitation jewellery at great prices', cat: 'artificial-jewellery' },
  { emoji: '🛋️', name: 'Furniture Shops', desc: 'Tables, chairs, sofas for event hire', cat: null },
  { emoji: '📺', name: 'Electronics Shops', desc: 'Projectors, sound systems, lighting hire', cat: null },
]

export default function Services() {
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-violet-600 to-indigo-600 text-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Our Services</h1>
          <p className="text-xl text-white/90">
            Everything you need to plan and execute a flawless event — all in one place.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <p className="text-center text-gray-500 mb-10 text-lg">
          Browse our comprehensive range of event services. Click any card to explore vendors.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <div
              key={svc.name}
              id={`service-${svc.cat || svc.name.toLowerCase().replace(/\s+/g,'-')}`}
              onClick={() => svc.cat && navigate(`/occasion/all/${svc.cat}`)}
              className={`bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group ${svc.cat ? 'cursor-pointer hover:border-indigo-200' : 'cursor-default'}`}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {svc.emoji}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight group-hover:text-[#4f46e5] transition-colors">
                {svc.name}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{svc.desc}</p>
              {svc.cat && (
                <p className="text-xs text-[#4f46e5] font-semibold mt-3 group-hover:underline">Explore Vendors →</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
