import { useState } from 'react';
import CandlestickBackdrop from './CandlestickBackdrop';
import akashPortrait from '../assets/akash-portrait.png';

export default function HeroSection({ onNavigate, revealReady = true }) {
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
      className={`hero-section${revealReady ? ' hero-revealed' : ' hero-pre-reveal'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div className="hero-spotlight" aria-hidden="true" />
      <CandlestickBackdrop />
      <div className="light-streak streak-1" aria-hidden="true" />
      <div className="light-streak streak-2" aria-hidden="true" />
      <svg
        className="hero-bottom-waves"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waveCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 213, 242, 0)" />
            <stop offset="22%" stopColor="rgba(0, 213, 242, 0.85)" />
            <stop offset="50%" stopColor="rgba(8, 117, 201, 0.5)" />
            <stop offset="82%" stopColor="rgba(0, 213, 242, 0.65)" />
            <stop offset="100%" stopColor="rgba(0, 213, 242, 0)" />
          </linearGradient>
          <linearGradient id="waveGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(245, 185, 66, 0)" />
            <stop offset="28%" stopColor="rgba(245, 185, 66, 0.72)" />
            <stop offset="55%" stopColor="rgba(245, 185, 66, 0.2)" />
            <stop offset="84%" stopColor="rgba(245, 185, 66, 0.9)" />
            <stop offset="100%" stopColor="rgba(245, 185, 66, 0)" />
          </linearGradient>
          <filter id="waveGlow" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M-40,128 C210,192 430,176 720,148 C1010,120 1220,188 1480,104"
          fill="none"
          stroke="url(#waveCyan)"
          strokeWidth="2.4"
          filter="url(#waveGlow)"
        />
        <path
          d="M-40,172 C240,108 500,198 760,166 C1040,132 1240,172 1480,82"
          fill="none"
          stroke="url(#waveGold)"
          strokeWidth="2.2"
          filter="url(#waveGlow)"
        />
      </svg>

      <div className="container hero-container">
        <div
          className="hero-stage-3d"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Giant Editorial Backdrop Wordmark */}
          <div className="hero-bg-wordmark" aria-hidden="true">
            <span className="hero-bg-wordmark-inner">PORTFOLIO</span>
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

              <h1 className="hero-stacked-name" aria-label="AKASH CHINNADURAI">
                <span>AKASH CHINNADURAI</span>
              </h1>

              <div className="hero-domain-role">FOREX TRADER</div>

              <div className="hero-lines">
                <p>
                  Funded proprietary trader executing disciplined strategies and strict risk management across{' '}
                  <span className="hero-highlight-gold">$10K–$50K+</span> accounts with verified payouts on IQ Capital, Blue Guardian, and forAxis.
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
