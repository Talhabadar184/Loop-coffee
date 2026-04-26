'use client'

import React from 'react'

export default function OurStoryPage() {
  return (
    <div className="bg-[#030712] text-white min-h-screen">

      {/* ================= HERO TEAM IMAGE ================= */}
      <section className="px-6 py-16 text-center">

        <div className="max-w-6xl flex justify-center mx-auto rounded-2xl overflow-hidden border border-red-900/30 shadow-lg">

          {/* TODO: Team image */}
          <img
            src="/11.jpg"
            alt="Our Team"
            className="w-[450px] h-[600px] object-fill"
          />
           <img
            src="/9.jpg"
            alt="Our Team"
            className="w-[500px] h-[600px] object-fit"
          />

        </div>

        <div className="max-w-3xl mx-auto mt-10">
          <h1 className="text-4xl font-bold">
            The People Behind the <span style={{ color: '#780909' }}>Coffee</span>
          </h1>

          <p className="text-gray-400 mt-5 leading-relaxed">
            Our café is built on passion, teamwork, and dedication.  
            Every member of our team shares one goal — to create a coffee experience
            that feels warm, welcoming, and unforgettable.
          </p>
        </div>

      </section>

      {/* ================= VIDEO LEFT / TEXT RIGHT ================= */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* Video */}
          <div className="rounded-2xl overflow-hidden border border-red-900/30">
            <video autoPlay
  loop
  muted
  playsInline className="w-[700px] h-[600px] rounded-2xl object-fit">
              {/* TODO: coffee making video */}
              <source src="/coffee-making.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl font-semibold">
              Crafting Every Cup with <span style={{ color: '#780909' }}>Care</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-relaxed">
              From selecting the finest beans to perfecting every pour,
              our baristas treat coffee as an art. Each cup is carefully crafted
              to bring consistency, aroma, and rich flavor that defines our brand.
            </p>
          </div>

        </div>
      </section>

      {/* ================= TEXT LEFT / VIDEO RIGHT ================= */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* Text */}
          <div>
            <h2 className="text-3xl font-semibold">
              A Space Made for <span style={{ color: '#780909' }}>Connection</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-relaxed">
              Our café isn’t just about coffee — it’s about people.
              Whether you’re working, relaxing, or meeting friends,
              we’ve designed our spaces to feel warm, modern, and comfortable.
            </p>
          </div>

          {/* Video */}
          <div className="rounded-2xl overflow-hidden border border-red-900/30">
            <video autoPlay
  loop
  muted
  playsInline className="w-full h-[500px] object-cover">
              {/* TODO: ambience / second video */}
              <source src="/bukhari-loop.mp4" type="video/mp4" />
            </video>
          </div>

        </div>
      </section>

      {/* ================= FINAL MESSAGE ================= */}
      <section className="text-center py-20 px-6">
        <h2 className="text-3xl font-semibold">
          This is more than coffee — it’s a <span style={{ color: '#780909' }}>culture</span>
        </h2>

        <p className="text-gray-400 mt-5">
          Built with passion, served with love.
        </p>

        <button
          className="mt-8 px-6 py-3 rounded-lg font-medium text-white transition hover:scale-105"
          style={{ backgroundColor: '#780909' }}
        >
          Visit Our Shops
        </button>
      </section>

    </div>
  )
}