"use client";

import React, { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const CoffeeQuality: React.FC = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          videoRef.current?.play();
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Righteous&family=DM+Sans:wght@300;400&display=swap');

        .cq-section {
  background: linear-gradient(
    180deg,
    #02040b 0%,
    #1B263B 100%
  );
  padding: 100px 32px;
  overflow: hidden;
}

        .cq-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        @media (max-width: 900px) {
          .cq-inner {
            grid-template-columns: 1fr;
            gap: 52px;
          }
        }

        /* Left: Video */
        .cq-video-col {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 1s ease, transform 1s ease;
          position: relative;
        }

        .cq-video-col.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .cq-video-frame {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 9/16;
          max-height: 680px;
          background: #1A1614;
          box-shadow:
            6px 6px 0 #C0392B,
            12px 12px 0 rgba(192,57,43,0.2),
            0 24px 60px rgba(0,0,0,0.3);
        }

        .cq-video-frame video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .cq-video-frame::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 20px;
          border: 1.5px solid rgba(192,57,43,0.3);
          z-index: 2;
          pointer-events: none;
        }

        .cq-video-tag {
          position: absolute;
          bottom: 20px;
          left: 20px;
          z-index: 3;
          background: rgba(10, 7, 5, 0.75);
          backdrop-filter: blur(8px);
          border: 0.5px solid rgba(192,57,43,0.4);
          border-radius: 8px;
          padding: 10px 16px;
        }

        .cq-video-tag-label {
          font-family: 'Righteous', sans-serif;
          font-size: 10px;
          letter-spacing: 0.18em;
          color: #C0392B;
          text-transform: uppercase;
        }

        .cq-video-tag-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.12em;
          color: #F7F4EE;
        }

        .cq-deco-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px solid rgba(192,57,43,0.15);
          pointer-events: none;
        }

        .cq-deco-ring-1 { width: 100px; height: 100px; top: -30px; right: -30px; }
        .cq-deco-ring-2 { width: 60px; height: 60px; top: -10px; right: -10px; }

        /* Right Content */
        .cq-content-col {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 1s ease 0.2s, transform 1s ease 0.2s;
        }

        .cq-content-col.visible {
          opacity: 1;
          transform: translateX(0);
        }

        .cq-bar {
          width: 40px;
          height: 5px;
          border-radius: 3px;
          background: linear-gradient(90deg, #8B0000, #C0392B, #E05050);
          margin-bottom: 18px;
          box-shadow: 0 2px 0 #6B0000;
        }

        .cq-eyebrow {
          font-family: 'Righteous', sans-serif;
          font-size: 12px;
          letter-spacing: 0.3em;
          color: #C0392B;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .cq-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(42px, 5vw, 70px);
          letter-spacing: 0.1em;
          color: #F7F4EE;
          line-height: 0.92;
          margin-bottom: 18px;
        }

        .cq-title span { color: #C0392B; }

        .cq-intro {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 300;
          color: #A8A19C;
          line-height: 1.8;
          margin-bottom: 36px;
          max-width: 420px;
        }

        /* Buttons */
        .cq-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .cq-btn-primary {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.14em;
          color: #fff;
          background: #C0392B;
          border: none;
          border-radius: 6px;
          padding: 13px 32px;
          cursor: pointer;
          box-shadow: 0 3px 0 #8B0000, 0 6px 20px rgba(192,57,43,0.3);
        }

        .cq-btn-secondary {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 0.14em;
          color: #F7F4EE;
          background: transparent;
          border: 1.5px solid rgba(247,244,238,0.25);
          border-radius: 6px;
          padding: 13px 32px;
          cursor: pointer;
        }
      `}</style>

      <section className="cq-section" ref={sectionRef}>
        <div className="cq-inner">

          {/* Video */}
          <div className={`cq-video-col${visible ? " visible" : ""}`}>
            <div className="cq-deco-ring cq-deco-ring-1" />
            <div className="cq-deco-ring cq-deco-ring-2" />

            <div className="cq-video-frame">
              <video
                ref={videoRef}
                src="/bukhari-loop.mp4"
                muted
                loop
                playsInline
              />
              <div className="cq-video-tag">
                <div className="cq-video-tag-label">Behind the Brew</div>
                <div className="cq-video-tag-name">Bukhari is in the Loop</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`cq-content-col${visible ? " visible" : ""}`}>
            <div className="cq-bar" />
            <p className="cq-eyebrow">Our Craft</p>

            <h2 className="cq-title">
              Quality in<br />Every <span>Seed.</span>
            </h2>

            <p className="cq-intro">
              Crafted with intention at every step — from origin to roast — delivering a balanced, refined coffee experience in every cup.
            </p>

            <div className="cq-actions">
              <button onClick={() => router.push("/shops")} className="cq-btn-primary">
                Shop Our Beans
              </button>
              <button onClick={() => router.push("/story")} className="cq-btn-secondary">
                Our Story
              </button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default CoffeeQuality;