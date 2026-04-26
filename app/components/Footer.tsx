"use client";

import React from "react";

const Footer: React.FC = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&family=DM+Sans:wght@300;400&display=swap');

        .footer {
          background: #303030;
          color: #EDEDED;
          padding: 80px 32px 40px;
        }

        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 50px;
        }

        @media (max-width: 900px) {
          .footer-inner {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .footer-inner {
            grid-template-columns: 1fr;
          }
        }

        .footer-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          letter-spacing: 0.1em;
          margin-bottom: 16px;
          color: #ffffff;
        }

        .footer-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #BFBFBF;
          margin-bottom: 10px;
          cursor: pointer;
          transition: color 0.2s;
        }

        .footer-link:hover {
          color: #C0392B;
        }

        .footer-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #BFBFBF;
          line-height: 1.7;
          margin-bottom: 10px;
        }

        .footer-phone {
          font-family: 'Righteous', sans-serif;
          font-size: 16px;
          color: #ffffff;
          margin-bottom: 8px;
        }

        .footer-bottom {
          margin-top: 60px;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          text-align: center;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #9A9A9A;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-inner">

          {/* Explore */}
          <div>
            <div className="footer-title">Explore</div>
            <div className="footer-link">Home</div>
            <div className="footer-link">Shop</div>
            <div className="footer-link">Our Story</div>
            <div className="footer-link">Contact</div>
          </div>

          {/* Links */}
          <div>
            <div className="footer-title">Links</div>
            <div className="footer-link">Search</div>
            <div className="footer-link">FAQs</div>
            <div className="footer-link">Menu</div>
            <div className="footer-link">Locations</div>
            <div className="footer-link">All our Links</div>
          </div>

          {/* Learn */}
          <div>
            <div className="footer-title">Learn</div>
            <div className="footer-link">Brew Guides</div>
            <div className="footer-link">Serve Loop Coffee</div>
            <div className="footer-link">Get Secret Notes</div>
          </div>

          {/* Contact */}
          <div>
            <div className="footer-title">Contact</div>
            <div className="footer-text">Call us at</div>

            <div className="footer-phone">111-TCC-TCC</div>
            <div className="footer-phone">111-822-822</div>

            <div className="footer-text" style={{ marginTop: "12px" }}>
              Monday – Friday<br />
              8:00 am – 4:00 pm
            </div>

            <div className="footer-link" style={{ marginTop: "12px" }}>
              Facebook
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 Loop Coffee. All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;