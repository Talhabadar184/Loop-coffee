"use client";
import React, { useState } from "react";

const ProfilePage: React.FC = () => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex@loopcoffee.com");
  const [phone, setPhone] = useState("+1 (555) 012-3456");

  const orders = [
    { id: "#L-1042", item: "Oat Flat White", date: "Apr 24, 2026", status: "Delivered" },
    { id: "#L-1039", item: "Cold Brew + Almond", date: "Apr 20, 2026", status: "Delivered" },
    { id: "#L-1031", item: "Espresso Tonic", date: "Apr 14, 2026", status: "Delivered" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .profile-page {
          background: #F7F4EE;
          min-height: 100vh;
          font-family: 'Righteous', sans-serif;
          padding: 48px 24px;
        }

        .profile-container {
          max-width: 680px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .profile-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, #C0392B, #8B0000);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 0.1em;
          color: #fff;
          flex-shrink: 0;
          box-shadow: 0 4px 0px #6B0000, 0 6px 16px rgba(0,0,0,0.2);
        }

        .profile-title h1 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          letter-spacing: 0.14em;
          color: #1A1614;
          text-shadow: 1px 1px 0 #B5B0A8, 2px 2px 0 #9E998F, 3px 3px 8px rgba(0,0,0,0.12);
        }

        .profile-title p {
          font-size: 13px;
          color: #9A938C;
          margin-top: 2px;
          letter-spacing: 0.04em;
        }

        .profile-card {
          background: #FFFFFF;
          border: 0.5px solid #DDD9D0;
          border-radius: 14px;
          padding: 24px;
        }

        .profile-card h2 {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.12em;
          color: #1A1614;
          margin-bottom: 18px;
          border-bottom: 0.5px solid #EDE9E1;
          padding-bottom: 10px;
        }

        .profile-field {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 16px;
        }

        .profile-field:last-child { margin-bottom: 0; }

        .profile-field label {
          font-size: 11px;
          color: #9A938C;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .profile-field input {
          font-family: 'Righteous', sans-serif;
          font-size: 14px;
          color: #1A1614;
          background: transparent;
          border: none;
          border-bottom: 1px solid transparent;
          padding: 4px 2px;
          outline: none;
          transition: border-color 0.2s;
          letter-spacing: 0.03em;
        }

        .profile-field input:disabled {
          color: #3A3632;
          cursor: default;
        }

        .profile-field input:enabled {
          border-bottom-color: #C0392B;
          background: #FDF8F5;
          border-radius: 4px 4px 0 0;
          padding: 4px 8px;
        }

        .profile-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .btn-primary {
          font-family: 'Righteous', sans-serif;
          font-size: 13px;
          letter-spacing: 0.06em;
          color: #fff;
          background: linear-gradient(135deg, #C0392B, #8B0000);
          border: none;
          border-radius: 8px;
          padding: 10px 24px;
          cursor: pointer;
          box-shadow: 0 2px 0 #6B0000;
          transition: opacity 0.2s, transform 0.1s;
        }

        .btn-primary:hover { opacity: 0.9; }
        .btn-primary:active { transform: translateY(1px); box-shadow: 0 1px 0 #6B0000; }

        .btn-secondary {
          font-family: 'Righteous', sans-serif;
          font-size: 13px;
          letter-spacing: 0.06em;
          color: #5A5650;
          background: transparent;
          border: 0.5px solid #DDD9D0;
          border-radius: 8px;
          padding: 10px 24px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-secondary:hover { background: #EDE9E1; }

        .order-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 0.5px solid #EDE9E1;
          font-size: 13px;
        }

        .order-row:last-child { border-bottom: none; }

        .order-id { color: #C0392B; font-size: 12px; letter-spacing: 0.05em; }
        .order-item { color: #1A1614; margin-top: 2px; }
        .order-date { color: #9A938C; font-size: 12px; }

        .order-status {
          font-size: 11px;
          padding: 3px 10px;
          border-radius: 20px;
          background: #EAF5EE;
          color: #2E7D4F;
          letter-spacing: 0.04em;
        }

        .loyalty-bar-wrap {
          margin-top: 8px;
        }

        .loyalty-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #9A938C;
          margin-bottom: 8px;
        }

        .loyalty-bar-bg {
          background: #EDE9E1;
          border-radius: 99px;
          height: 8px;
          overflow: hidden;
        }

        .loyalty-bar-fill {
          height: 100%;
          width: 68%;
          background: linear-gradient(90deg, #8B0000, #C0392B, #E05050);
          border-radius: 99px;
          box-shadow: 0 0 8px rgba(192,57,43,0.4);
        }

        .loyalty-note {
          font-size: 12px;
          color: #9A938C;
          margin-top: 8px;
          letter-spacing: 0.03em;
        }
      `}</style>

      <div className="profile-page">
        <div className="profile-container">

          {/* Header */}
          <div className="profile-header">
            <div className="profile-avatar">AR</div>
            <div className="profile-title">
              <h1>My Profile</h1>
              <p>Loop Coffee Member since 2023</p>
            </div>
          </div>

          {/* Personal Info */}
          <div className="profile-card">
            <h2>Personal Info</h2>
            <div className="profile-field">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                disabled={!editing}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="profile-field">
              <label>Email</label>
              <input
                type="email"
                value={email}
                disabled={!editing}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="profile-field">
              <label>Phone</label>
              <input
                type="tel"
                value={phone}
                disabled={!editing}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="profile-actions">
              {editing ? (
                <>
                  <button className="btn-primary" onClick={() => setEditing(false)}>Save Changes</button>
                  <button className="btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                </>
              ) : (
                <button className="btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
              )}
            </div>
          </div>

          {/* Loyalty */}
          <div className="profile-card">
            <h2>Loyalty Beans</h2>
            <div className="loyalty-bar-wrap">
              <div className="loyalty-meta">
                <span>680 / 1000 beans</span>
                <span>Gold Tier</span>
              </div>
              <div className="loyalty-bar-bg">
                <div className="loyalty-bar-fill" />
              </div>
              <p className="loyalty-note">320 more beans to unlock Platinum rewards ☕</p>
            </div>
          </div>

          {/* Order History */}
          <div className="profile-card">
            <h2>Recent Orders</h2>
            {orders.map((order) => (
              <div className="order-row" key={order.id}>
                <div>
                  <div className="order-id">{order.id}</div>
                  <div className="order-item">{order.item}</div>
                </div>
                <div className="order-date">{order.date}</div>
                <span className="order-status">{order.status}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default ProfilePage;