"use client";
import React, { useState } from "react";

interface CartItem {
  id: number;
  name: string;
  variant: string;
  price: number;
  qty: number;
}

const CartPage: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>([
    { id: 1, name: "Oat Flat White", variant: "Medium · Hot", price: 5.5, qty: 1 },
    { id: 2, name: "Cold Brew", variant: "Large · Almond Milk", price: 6.0, qty: 2 },
  ]);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cart-page {
          background: #F7F4EE;
          min-height: 100vh;
          font-family: 'Righteous', sans-serif;
          padding: 48px 24px;
        }

        .cart-container {
          max-width: 680px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 38px;
          letter-spacing: 0.16em;
          color: #1A1614;
          text-shadow: 1px 1px 0 #B5B0A8, 2px 2px 0 #9E998F, 3px 3px 8px rgba(0,0,0,0.12);
        }

        .cart-card {
          background: #FFFFFF;
          border: 0.5px solid #DDD9D0;
          border-radius: 14px;
          padding: 20px 24px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 0;
          border-bottom: 0.5px solid #EDE9E1;
          gap: 12px;
        }

        .cart-item:last-child { border-bottom: none; }

        .cart-item-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: linear-gradient(135deg, #C0392B22, #8B000022);
          border: 0.5px solid #C0392B44;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 20px;
        }

        .cart-item-info {
          flex: 1;
        }

        .cart-item-name {
          font-size: 14px;
          color: #1A1614;
          letter-spacing: 0.03em;
        }

        .cart-item-variant {
          font-size: 11px;
          color: #9A938C;
          margin-top: 2px;
          letter-spacing: 0.04em;
        }

        .cart-item-price {
          font-size: 14px;
          color: #C0392B;
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 0.08em;
          font-size: 16px;
          min-width: 52px;
          text-align: right;
        }

        .qty-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .qty-btn {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 0.5px solid #DDD9D0;
          background: #F7F4EE;
          color: #1A1614;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          transition: background 0.15s, border-color 0.15s;
          font-family: sans-serif;
        }

        .qty-btn:hover { background: #EDE9E1; border-color: #C0392B; }

        .qty-num {
          font-size: 14px;
          color: #1A1614;
          min-width: 16px;
          text-align: center;
        }

        /* Summary */
        .cart-summary {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #5A5650;
          letter-spacing: 0.03em;
        }

        .summary-row.total {
          font-size: 16px;
          color: #1A1614;
          padding-top: 12px;
          border-top: 0.5px solid #DDD9D0;
          margin-top: 4px;
        }

        .summary-row.total span:last-child {
          color: #C0392B;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          letter-spacing: 0.08em;
        }

        .checkout-btn {
          width: 100%;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          letter-spacing: 0.14em;
          color: #fff;
          background: linear-gradient(135deg, #C0392B, #8B0000);
          border: none;
          border-radius: 10px;
          padding: 14px;
          cursor: pointer;
          box-shadow: 0 3px 0 #6B0000, 0 6px 16px rgba(0,0,0,0.15);
          transition: opacity 0.2s, transform 0.1s;
          margin-top: 4px;
        }

        .checkout-btn:hover { opacity: 0.92; }
        .checkout-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #6B0000; }

        .empty-cart {
          text-align: center;
          padding: 48px 0;
          color: #9A938C;
          font-size: 14px;
          letter-spacing: 0.04em;
        }

        .empty-cart svg {
          opacity: 0.3;
          margin-bottom: 12px;
        }
      `}</style>

      <div className="cart-page">
        <div className="cart-container">
          <h1 className="cart-title">Your Cart</h1>

          {/* Items */}
          <div className="cart-card">
            {items.length === 0 ? (
              <div className="empty-cart">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#5A5650" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" display="block" style={{ margin: "0 auto 12px" }}>
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Your cart is empty
              </div>
            ) : (
              items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-icon">☕</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-variant">{item.variant}</div>
                  </div>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateQty(item.id, -1)} aria-label="Decrease">−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.id, 1)} aria-label="Increase">+</button>
                  </div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          {items.length > 0 && (
            <div className="cart-card">
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery</span>
                  <span style={{ color: "#2E7D4F" }}>Free</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default CartPage;