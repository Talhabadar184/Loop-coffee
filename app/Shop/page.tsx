'use client'

import React from 'react'

const shops = [
  {
    id: 1,
    name: 'Bukhari Branch',
    location: 'DHA Phase 6, Bukhari Commercial',
    description:
      'Our flagship coffee spot with a warm, cozy vibe perfect for work and meetups.',
    image: '/5.jpg', // TODO: add Bukhari image path
  },
  {
    id: 2,
    name: 'Phase 8 Branch',
    location: 'DHA Phase 8, Commercial Area',
    description:
      'A modern café experience with specialty brews and a relaxing ambiance.',
    image: '/8.JPG', // TODO: add Phase 8 image path
  },
]

export default function ShopsPage() {
  return (
    <div className="bg-[#030712] min-h-screen text-white px-6 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-bold">
          Our <span style={{ color: '#780909' }}>Coffee Shops</span>
        </h1>
        <p className="text-gray-400 mt-3">
          Visit our branches and experience premium coffee culture
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {shops.map((shop) => (
          <div
            key={shop.id}
            className="bg-[#0b0f19] border rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_0_25px_rgba(120,9,9,0.4)] hover:scale-[1.02] transition duration-300"
            style={{ borderColor: 'rgba(120,9,9,0.3)' }}
          >
            {/* Image */}
            <div className="h-64 bg-[#111827]">
              <img
                src={shop.image}
                alt={shop.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h2
                className="text-2xl font-semibold"
                style={{ color: '#780909' }}
              >
                {shop.name}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                {shop.location}
              </p>

              <p className="text-gray-300 mt-4 leading-relaxed">
                {shop.description}
              </p>

              <button
                className="mt-6 px-5 py-2 rounded-lg font-medium transition text-white"
                style={{ backgroundColor: '#780909' }}
              >
                Visit Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}