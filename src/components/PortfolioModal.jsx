import React, { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PortfolioModal({ vendor, onClose }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  if (!vendor) return null

  const images = vendor.portfolio || []

  const openLightbox = (index) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length)
  const nextImage = () => setLightboxIndex((i) => (i + 1) % images.length)

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowLeft') prevImage()
    if (e.key === 'ArrowRight') nextImage()
  }

  return (
    <>
      {/* Portfolio Modal */}
      <div
        className="modal-overlay"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${vendor.name} Portfolio`}
      >
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{vendor.name}</h2>
              <p className="text-sm text-gray-500">Portfolio Gallery</p>
            </div>
            <button
              onClick={onClose}
              id="portfolio-modal-close"
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
              aria-label="Close portfolio"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Grid */}
          <div className="p-5">
            {images.length === 0 ? (
              <p className="text-center text-gray-400 py-10">No portfolio images available.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => openLightbox(idx)}
                    id={`portfolio-img-${idx}`}
                    className="aspect-square rounded-xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
                  >
                    <img
                      src={img}
                      alt={`${vendor.name} portfolio ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay animate-fade-in"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            id="lightbox-prev"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightboxIndex]}
              alt={`Portfolio ${lightboxIndex + 1}`}
              className="w-full h-full object-contain rounded-xl"
            />
            <p className="text-white text-center text-sm mt-3 opacity-70">
              {lightboxIndex + 1} / {images.length}
            </p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            id="lightbox-next"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            onClick={closeLightbox}
            id="lightbox-close"
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </>
  )
}
