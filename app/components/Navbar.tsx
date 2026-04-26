"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";



const navLinks = [
  { label: "Home", href: "/Home", active: true },
  { label: "Products", href: "/Products", active: false },
  { label: "Shop", href: "/Shop", active: false },
  { label: "Our Story", href: "/Story", active: false },
  { label: "Contact Us", href: "/contact", active: false },
];

const Navbar: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
    const pathname = usePathname();


  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&display=swap');

        * { box-sizing: border-box; }

        .loop-navbar {
          background-color: #F7F4EE;
          width: 100%;
          padding: 28px 0 0;
          border-bottom: 0.5px solid #DDD9D0;
          font-family: 'Righteous', sans-serif;
          position: relative;
        }

        .loop-navbar-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          margin-bottom: 22px;
        }

        /* ── Left: Search ── */
        .loop-search-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
        }

        .loop-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #5A5650;
          transition: background 0.2s, color 0.2s;
        }

        .loop-icon-btn:hover {
          background: #EDE9E1;
          color: #1A1614;
        }

        .loop-search-input {
          border: none;
          border-bottom: 1.5px solid #C0392B;
          background: transparent;
          font-family: 'Righteous', sans-serif;
          font-size: 13px;
          color: #1A1614;
          outline: none;
          width: 0;
          opacity: 0;
          transition: width 0.3s ease, opacity 0.3s ease;
          padding: 4px 2px;
          letter-spacing: 0.04em;
        }

        .loop-search-input.open {
          width: 160px;
          opacity: 1;
        }

        .loop-search-input::placeholder {
          color: #A09890;
        }

        /* ── Center: Brand ── */
        .loop-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          flex: 1;
        }

        .loop-logo-bar {
          width: 56px;
          height: 7px;
          border-radius: 4px;
          background: linear-gradient(90deg, #8B0000, #C0392B 40%, #E05050 70%, #9B2020);
          box-shadow:
            0 2px 0px #6B0000,
            0 4px 0px #4A0000,
            0 5px 8px rgba(0, 0, 0, 0.3);
        }

        .loop-wordmark {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          font-weight: 400;
          letter-spacing: 0.18em;
          color: #1A1614;
          line-height: 1;
          text-shadow:
            1px 1px 0px #B5B0A8,
            2px 2px 0px #9E998F,
            3px 3px 0px #88837A,
            4px 4px 0px #726E66,
            5px 5px 0px #5E5A53,
            6px 6px 12px rgba(0, 0, 0, 0.18);
        }

        /* ── Right: Cart + Profile ── */
        .loop-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex: 1;
          justify-content: flex-end;
        }

        .loop-cart-btn {
          position: relative;
        }

        .loop-cart-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 14px;
          height: 14px;
          background: #C0392B;
          border-radius: 50%;
          font-size: 9px;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: sans-serif;
          font-weight: 700;
          pointer-events: none;
        }

        /* ── Nav links ── */
        .loop-nav-links {
          display: flex;
          justify-content: center;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .loop-nav-links li a {
          display: block;
          padding: 13px 22px;
          font-family: 'Righteous', sans-serif;
          font-size: 13.5px;
          color: #5A5650;
          text-decoration: none;
          letter-spacing: 0.05em;
          position: relative;
          transition: color 0.2s ease;
        }

        .loop-nav-links li a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2.5px;
          background: linear-gradient(90deg, #B22222, #E05252);
          border-radius: 2px;
          transition: width 0.25s ease;
        }

        .loop-nav-links li a:hover { color: #1A1614; }
        .loop-nav-links li a:hover::after { width: 55%; }
        .loop-nav-links li a.active { color: #B22222; }
        .loop-nav-links li a.active::after { width: 55%; }
      `}</style>

      <nav className="loop-navbar" aria-label="Loop Coffee navigation">
        <div className="loop-navbar-top">

          {/* Left — Search */}
          <div className="loop-search-wrapper">
            <button
              className="loop-icon-btn"
              aria-label="Toggle search"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <input
              className={`loop-search-input${searchOpen ? " open" : ""}`}
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search"
            />
          </div>

          {/* Center — Brand */}
          <div className="loop-brand">
            <div className="loop-logo-bar" aria-hidden="true" />
            <span className="loop-wordmark">Loop</span>
          </div>

          {/* Right — Cart + Profile */}
          <div className="loop-actions">
            {/* Cart */}
            <div className="loop-cart-btn">
              <button className="loop-icon-btn" aria-label="Cart (2 items)" onClick={() => router.push("/cart")}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </button>
              <span className="loop-cart-badge" aria-hidden="true">2</span>
            </div>

            {/* Profile */}
            <button className="loop-icon-btn" aria-label="Profile" onClick={() => router.push("/profile")}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>

        </div>

        <ul className="loop-nav-links" role="list">
  {navLinks.map((link, i) => (
    <li key={i}>
      <Link href={link.href}>
        <span
          className={`nav-link ${
            pathname === link.href ? "active" : ""
          }`}
        >
          {link.label}
        </span>
      </Link>
    </li>
  ))}
</ul>
      </nav>
    </>
  );
};

export default Navbar;