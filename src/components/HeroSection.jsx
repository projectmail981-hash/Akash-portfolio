import { useState } from 'react';
import CandlestickBackdrop from './CandlestickBackdrop';
import akashPortrait from '../assets/akash-portrait.png';

export default function HeroSection({ onNavigate }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 5).toFixed(2)),
      ry: Number((x * 6).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleViewProfits = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate('profits');
  };

  return (
    <section
      id="home"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div className="hero-spotlight" aria-hidden="true" />
      <CandlestickBackdrop />
      <div className="light-streak streak-1" aria-hidden="true" />
      <div className="light-streak streak-2" aria-hidden="true" />

      <div className="container hero-container">
        <div
          className="hero-stage-3d"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Giant Editorial Backdrop Wordmark */}
          <div className="hero-bg-wordmark" aria-hidden="true">
            PORTFOLIO
          </div>

          {/* Centered Hero Portrait */}
          <div className="hero-center-portrait">
            <img
              src={akashPortrait}
              alt="Akash A.C"
              className="hero-portrait-img"
            />
          </div>

          {/* Hero Content: Left Intro */}
          <div className="hero-main-grid">
            {/* Left: Hello, Neon-Blue Name, Designation, Single Intro Paragraph, CTA */}
            <div className="hero-left-intro">
              <span className="hero-hello">Hello, I&apos;m</span>

              <h1 className="hero-stacked-name" aria-label="AKASH A. C">
                <span>AKASH</span>
                {/* <span>
                  A.C<span className="hero-name-dot" aria-hidden="true" />
                </span> */}
              </h1>

              <div className="hero-domain-role">FOREX TRADER</div>

              <div className="hero-lines">
                <p>
                  Funded proprietary trader executing disciplined strategies and strict risk management across $10K–$50K+ accounts with verified payouts on IQ Capital, Blue Guardian, and forAxis.
                </p>
              </div>

              <div className="hero-actions">
                <a href="#profits" className="btn-primary-neon" onClick={handleViewProfits}>
                  View Profits Proof
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div className="hero-sub-meta">
                FUNDED PROP TRADER · VERIFIED PAYOUTS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
