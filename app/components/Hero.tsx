"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const slides = [
  {
    src: "/hero1.jpg",
    alt: "Loop Coffee iced pour",
  },
  {
    src: "/hero2.jpg",
    alt: "Loop Coffee neon sign",
  },
];

const HeroSection: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimating(false);
      }, 800);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&family=DM+Sans:wght@300;400&display=swap');

        .hero-section {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
        }

        .hero-slide {
          position: absolute;
          inset: 0;
          transition: opacity 0.8s ease, transform 0.8s ease;
          opacity: 1;
          transform: scale(1);
        }

        .hero-slide.fade-out {
          opacity: 0;
          transform: scale(1.04);
        }

        .hero-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        /* Dark overlay */
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0, 0, 0, 0.25) 0%,
            rgba(0, 0, 0, 0.55) 50%,
            rgba(0, 0, 0, 0.72) 100%
          );
          z-index: 1;
        }

        /* Center content */
        .hero-content {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 24px;
        }

        .hero-eyebrow {
          font-family: 'Righteous', sans-serif;
          font-size: 13px;
          letter-spacing: 0.28em;
          color: #C0392B;
          text-transform: uppercase;
          margin-bottom: 16px;
          opacity: 0;
          animation: fadeUp 0.8s ease 0.3s forwards;
        }

        .hero-tagline {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(56px, 10vw, 110px);
          letter-spacing: 0.1em;
          color: #FFFFFF;
          line-height: 0.92;
          margin-bottom: 20px;
          text-shadow:
            2px 2px 0px rgba(0,0,0,0.4),
            4px 4px 20px rgba(0,0,0,0.5);
          opacity: 0;
          animation: fadeUp 0.9s ease 0.5s forwards;
        }

        .hero-tagline span {
          color: #C0392B;
          display: block;
        }

        .hero-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.78);
          letter-spacing: 0.04em;
          max-width: 420px;
          line-height: 1.65;
          margin-bottom: 40px;
          opacity: 0;
          animation: fadeUp 1s ease 0.7s forwards;
        }

        .hero-buttons {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          justify-content: center;
          opacity: 0;
          animation: fadeUp 1s ease 0.9s forwards;
        }

        .btn-shop {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.14em;
          color: #fff;
          background: #C0392B;
          border: none;
          border-radius: 6px;
          padding: 14px 36px;
          cursor: pointer;
          box-shadow: 0 3px 0 #8B0000, 0 6px 20px rgba(192,57,43,0.4);
          transition: transform 0.15s, box-shadow 0.15s, background 0.2s;
        }

        .btn-shop:hover {
          background: #A93226;
          transform: translateY(-2px);
          box-shadow: 0 5px 0 #8B0000, 0 10px 24px rgba(192,57,43,0.45);
        }

        .btn-shop:active {
          transform: translateY(1px);
          box-shadow: 0 1px 0 #8B0000;
        }

        .btn-find {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.14em;
          color: #fff;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.6);
          border-radius: 6px;
          padding: 14px 36px;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
          backdrop-filter: blur(4px);
        }

        .btn-find:hover {
          background: rgba(255,255,255,0.12);
          border-color: #fff;
          transform: translateY(-2px);
        }

        .btn-find:active { transform: translateY(1px); }

        /* Slide dots */
        .hero-dots {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          gap: 8px;
        }

        .hero-dot {
          width: 28px;
          height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          transition: background 0.3s, width 0.3s;
          padding: 0;
        }

        .hero-dot.active {
          background: #C0392B;
          width: 44px;
        }

        /* Red bar accent top-center */
        .hero-bar {
          width: 48px;
          height: 5px;
          border-radius: 3px;
          background: linear-gradient(90deg, #8B0000, #C0392B, #E05050);
          box-shadow: 0 2px 0 #6B0000, 0 4px 12px rgba(192,57,43,0.5);
          margin-bottom: 18px;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.2s forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section className="hero-section" aria-label="Loop Coffee hero">

        Background slides
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide${i === current && animating ? " fade-out" : ""}`}
            style={{
              opacity: i === current ? 1 : 0,
              zIndex: i === current ? 0 : -1,
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              priority={i === 0}
            />
          </div>
        ))}

        {/* Overlay */}
        <div className="hero-overlay" />

        {/* Content */}
        <div className="hero-content">
          <div className="hero-bar" aria-hidden="true" />
          <p className="hero-eyebrow">Est. 2019 · Lahore, Pakistan</p>
          <h1 className="hero-tagline">
            Fuel Your
            <span>Loop.</span>
          </h1>
          <p className="hero-sub">
            Crafted with intention, served with soul. Every cup is a moment worth savoring — find your rhythm at Loop Coffee.
          </p>
          <div className="hero-buttons">
            <button className="btn-shop" onClick={() => router.push("/shops")}>
              Shop Now
            </button>
            <button className="btn-find" onClick={() => router.push("/contact")}>
              Find Us
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="hero-dots" role="tablist" aria-label="Slide indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot${i === current ? " active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              role="tab"
              aria-selected={i === current}
            />
          ))}
        </div>

      </section>
    </>
  );
};

export default HeroSection;