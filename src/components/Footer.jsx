import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1f2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Col 1 — Brand */}
          <div>
            <h2 className="text-2xl font-extrabold mb-3">
              Fest<span className="text-[#818cf8]">Mate</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop solution for all event planning needs. We connect you with the best vendors,
              caterers, photographers, and more for every special occasion.
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3 className="text-base font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Services' },
                { to: '/contact', label: 'Contact' },
                { to: '/auth', label: 'Sign In / Sign Up' },
                { to: '/vendor-dashboard', label: 'Vendor Dashboard' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Social */}
          <div>
            <h3 className="text-base font-semibold mb-4 text-white">Follow Us</h3>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full overflow-hidden hover:scale-110 transition-transform duration-200 bg-gray-700 flex items-center justify-center"
                aria-label="Facebook"
                id="footer-facebook"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Facebook_logo_%28square%29.png/800px-Facebook_logo_%28square%29.png"
                  alt="Facebook"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </a>
              <a
                href="https://www.instagram.com/somesneakpeak/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full overflow-hidden hover:scale-110 transition-transform duration-200 bg-gray-700"
                aria-label="Instagram"
                id="footer-instagram"
              >
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK5zQ42vVBoRGGYD7A6pKnIIRAT_G-cFVZbA&s"
                  alt="Instagram"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </a>
              <a
                href="https://x.com/Shruti_1312"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full overflow-hidden hover:scale-110 transition-transform duration-200 bg-gray-700 flex items-center justify-center"
                aria-label="X (Twitter)"
                id="footer-twitter"
              >
                <img
                  src="https://cdn.icon-icons.com/icons2/4029/PNG/512/twitter_x_new_logo_square_x_icon_256075.png"
                  alt="X"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full overflow-hidden hover:scale-110 transition-transform duration-200 bg-gray-700"
                aria-label="Threads"
                id="footer-threads"
              >
                <img
                  src="https://i.pinimg.com/originals/9f/ce/f7/9fcef7b1abac126b507befcc77a0c277.png"
                  alt="Threads"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-5 leading-relaxed">
              Stay updated with the latest event planning tips and vendor highlights on our social channels.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">© 2024 EventPro. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <Link to="/about" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
