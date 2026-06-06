import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, Users, Target, CheckCircle } from 'lucide-react'

const WHAT_WE_OFFER = [
  '📬 Invitation Card Vendors', '⛺ Tent Vendors', '🎀 Event Decorators', '🍽️ Food Caterers',
  '📸 Photographers & Videographers', '🔒 Security Guards', '🍬 Sweet Vendors', '💐 Flower Vendors',
  '🎵 Singers & Orchestras', '👗 Attire Renting', '🛍️ Attire Buying', '📍 Event Venues & Locations',
  '💄 Makeup Artists', '🙏 Priests & Pandits', '💍 Gold Jewellery', '✨ Artificial Jewellery',
  '🛋️ Furniture Hire', '📺 Electronics & AV Hire',
]

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">About FestMate</h1>
          <p className="text-xl text-white/90 leading-relaxed">
            India's premier event planning marketplace — connecting you with trusted vendors for every occasion.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* Welcome */}
        <section className="text-center max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Heart className="w-8 h-8 text-[#4f46e5]" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Welcome to FestMate</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            FestMate is your one-stop destination for planning unforgettable events. Whether it's a grand wedding, 
            an intimate birthday celebration, a corporate gala, or a joyful get-together — we bring the best vendors 
            right to your fingertips, making event planning stress-free and enjoyable.
          </p>
        </section>

        {/* Our Story */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              FestMate was born out of a simple frustration — the chaos of finding reliable vendors for a family wedding. 
              Hours of phone calls, unverified reviews, and last-minute cancellations inspired our founders to build something better.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Founded in 2022 by a team of event enthusiasts and technology experts, FestMate has grown into a trusted marketplace 
              with thousands of verified vendors across India. We've helped over 50,000 families plan their perfect events, and we're 
              just getting started.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '50,000+', label: 'Events Planned', icon: '🎉' },
              { number: '5,000+', label: 'Verified Vendors', icon: '✅' },
              { number: '25+', label: 'Cities Covered', icon: '🏙️' },
              { number: '4.8★', label: 'Average Rating', icon: '⭐' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-5 text-center shadow-sm border border-gray-100">
                <p className="text-3xl mb-1">{stat.icon}</p>
                <p className="text-2xl font-extrabold text-[#4f46e5]">{stat.number}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Offer */}
        <section>
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">What We Offer</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {WHAT_WE_OFFER.map((item) => (
              <span
                key={item}
                className="bg-white border border-indigo-100 text-gray-700 text-sm font-medium px-4 py-2 rounded-full shadow-sm hover:border-[#4f46e5] hover:text-[#4f46e5] transition-all duration-200 cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Our Vision */}
        <section className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 sm:p-12 text-center">
          <div className="w-16 h-16 bg-[#4f46e5] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            We envision a future where every celebration in India — big or small — is planned with ease, confidence, and joy. 
            Our goal is to become the most trusted event planning platform in South Asia, empowering local vendors and delighting 
            families with seamless, transparent, and affordable event planning solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              { icon: <CheckCircle className="w-5 h-5 text-green-500" />, text: 'Verified Vendors Only' },
              { icon: <CheckCircle className="w-5 h-5 text-green-500" />, text: 'Transparent Pricing' },
              { icon: <CheckCircle className="w-5 h-5 text-green-500" />, text: '100% Satisfaction' },
              { icon: <CheckCircle className="w-5 h-5 text-green-500" />, text: 'Pan-India Coverage' },
            ].map((v) => (
              <div key={v.text} className="flex items-center gap-2 text-gray-700 font-semibold text-sm">
                {v.icon}
                {v.text}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Ready to plan your event?</h2>
          <p className="text-gray-500 mb-5">Join thousands of happy customers who've planned unforgettable events with FestMate.</p>
          <Link to="/" id="about-cta" className="btn-primary px-10 py-4 text-base inline-flex items-center gap-2">
            Get Started Today ✨
          </Link>
        </section>
      </div>
    </main>
  )
}
