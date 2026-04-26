"use client";

import React, { useState } from "react";

const menu = [
  {
    category: "Coffees",
    items: [
      { name: "Espresso", hot: 150 },
      { name: "Latte", hot: 300, iced: 320 },
      { name: "Cappuccino", hot: 300, iced: 320, blended: 500 },
      { name: "Loop Latte", hot: 350, iced: 380, blended: 500 },
      { name: "Very Vanilla", hot: 350, iced: 380, blended: 500 },
      { name: "Caramel Macchiato", hot: 350, iced: 380, blended: 500 },
      { name: "Hazelnut Heaven", hot: 350, iced: 380, blended: 500 },
      { name: "Coconut Crème", hot: 350, iced: 380, blended: 500 },
      { name: "Caramel Popcorn", hot: 350, iced: 380, blended: 500 },
      { name: "Mad Mocha", hot: 420, iced: 450, blended: 550 },
    ],
  },
  {
    category: "Americano Refreshers",
    items: [
      { name: "Classic", hot: 200, iced: 250 },
      { name: "Peach Pulse", iced: 380 },
      { name: "Crisp Apple", iced: 380 },
      { name: "Kinu Zest", iced: 380 },
      { name: "Sunset Fusion", iced: 400 },
    ],
  },
  {
    category: "Iced Matcha",
    items: [
      { name: "Plain", iced: 550 }, 
      { name: "Vanilla", iced: 550 },
      { name: "Strawberry", iced: 550 },
      { name: "Coconut", iced: 550 },
      { name: "Loop", iced: 550 },
    ],
  },
  {
    category: "Iced Tea",
    items: [
      { name: "Peach", iced: 300 },
      { name: "Passion Fruit", iced: 300 },
      { name: "Red Berries", iced: 300 },
    ],
  },
  {
    category: "Hot Chocolate",
    items: [
      { name: "Belgian", hot: 500 },
      { name: "Nutella", hot: 500 },
    ],
  },
];

const ProductsPage = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400&display=swap');

        .menu-page {
          background: #1A1A1A;
          color: #EDEDED;
          padding: 80px 20px;
        }

        .menu-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .menu-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 64px;
          letter-spacing: 0.1em;
          margin-bottom: 40px;
        }

        .category {
          margin-bottom: 60px;
        }

        .category-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          margin-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding-bottom: 10px;
        }

        .menu-header {
          display: grid;
          grid-template-columns: 1fr 80px 80px 100px;
          font-size: 12px;
          color: #999;
          margin-bottom: 10px;
        }

        .menu-item {
          display: grid;
          grid-template-columns: 1fr 80px 80px 100px;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          align-items: center;
        }

        .item-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
        }

        .price {
          text-align: center;
          font-size: 14px;
          color: #ccc;
        }

        @media (max-width: 600px) {
          .menu-header,
          .menu-item {
            grid-template-columns: 1fr 60px 60px 70px;
          }

          .menu-title {
            font-size: 42px;
          }
        }
      `}</style>

      <div className="menu-page">
        <div className="menu-container">

          <div className="menu-title">Menu</div>

          {menu.map((section, i) => (
            <div className="category" key={i}>

              <div className="category-title">{section.category}</div>

              <div className="menu-header">
                <div></div>
                <div>Hot</div>
                <div>Iced</div>
                <div>Blended</div>
              </div>

              {section.items.map((item, idx) => (
                <div className="menu-item" key={idx}>
                  <div className="item-name">{item.name}</div>
                  <div className="price">{item.hot || "-"}</div>
                  <div className="price">{item.iced || "-"}</div>
                  {/* <div className="price">{item.blended || "-"}</div> */}
                </div>
              ))}

            </div>
          ))}

        </div>
      </div>
    </>
  );
};

export default ProductsPage;