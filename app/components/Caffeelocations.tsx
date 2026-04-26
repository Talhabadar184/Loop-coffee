"use client";

import React from "react";
import { useRouter } from "next/navigation";

const CoffeeLocation: React.FC = () => {
  const router = useRouter();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&family=DM+Sans:wght@300;400&display=swap');

        .cl-section {
          background: #F7F4EE;
          padding: 100px 32px;
        }

        .cl-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .cl-inner {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }

        /* Left Content */
        .cl-content {
          max-width: 480px;
        }

        .cl-eyebrow {
          font-family: 'Righteous', sans-serif;
          font-size: 12px;
          letter-spacing: 0.3em;
          color: #C0392B;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .cl-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(42px, 5vw, 72px);
          letter-spacing: 0.1em;
          color: #1A1614;
          line-height: 0.95;
          margin-bottom: 20px;
        }

        .cl-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 300;
          color: #6A6460;
          line-height: 1.8;
          margin-bottom: 32px;
        }

        .cl-btn {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.14em;
          color: #fff;
          background: #C0392B;
          border: none;
          border-radius: 6px;
          padding: 14px 36px;
          cursor: pointer;
          box-shadow: 0 4px 0 #8B0000, 0 10px 25px rgba(192,57,43,0.25);
          transition: all 0.2s ease;
        }

        .cl-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 0 #8B0000, 0 14px 30px rgba(192,57,43,0.35);
        }

        /* Right Image */
        .cl-image-wrapper {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.15);
        }

        .cl-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* subtle warm overlay */
        .cl-image-wrapper::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(26,22,20,0.15),
            transparent
          );
        }
      `}</style>

      <section className="cl-section">
        <div className="cl-inner">

          {/* Left */}
          <div className="cl-content">
            <p className="cl-eyebrow">Visit Us</p>

            <h2 className="cl-title">
              Find Loop Coffee,<br />
              cold brews,<br />
              and cafes.
            </h2>

            <p className="cl-desc">
              Discover spaces designed for comfort, conversation, and a refined coffee experience.
            </p>

            <button
              className="cl-btn"
              onClick={() => router.push("/locations")}
            >
              Cafe Locations
            </button>
          </div>

          {/* Right */}
          <div className="cl-image-wrapper">
            <img src="/4.jpg" alt="Cafe interior" />
          </div>

        </div>
      </section>
    </>
  );
};

export default CoffeeLocation;