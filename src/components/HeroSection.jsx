import { useState } from 'react';
import CandlestickName from './CandlestickName';
import CandlestickDomain from './CandlestickDomain';

const TICKER_CARDS = [
  {
    pair: 'BLUE GUARDIAN',
    tag: 'Funded Account',
    value: '$960.64',
    change: 'Verified',
    isUp: true,
    meta: 'Payout Certificate • 13/10/2026',
    elevated: false,
  },
  {
    pair: 'FORAXIS',
    tag: '$25,000 Funded',
    value: '$1,200.00',
    change: '80/20 Split',
    isUp: false,
    meta: 'Paid in 56s • 01/12/2026',
    elevated: true,
  },
  {
    pair: 'IQ CAPITAL',
    tag: 'Lifetime Payout',
    value: '$630.00',
    change: 'Verified',
    isUp: true,
    meta: 'Multi-Account • Prop Firm Desk',
    elevated: false,
  },
];

export default function HeroSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 6).toFixed(2)),
      ry: Number((x * 7).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="home"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="light-streak streak-1" aria-hidden="true" />
      <div className="light-streak streak-2" aria-hidden="true" />
      <div className="hero-horizon-orb" aria-hidden="true" />

      <div className="container">
        <div
          className="hero-stage-3d"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <div className="hero-badge">
            <span className="hero-badge-pill">● FUNDED TRADER</span>
            <span>Proprietary Trading &amp; Verified Payouts</span>
          </div>

          <CandlestickName />

          <h1 className="sr-only-domain">FOREX TRADER</h1>
          <CandlestickDomain />

          <div className="hero-lines">
            <p>
              Funded proprietary trader executing disciplined strategies across $10K–$50K+ evaluation and live capital accounts.
            </p>
            <p>
              Turning strict risk management into verified profit-share payouts across IQ Capital, Blue Guardian, and forAxis.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#profits" className="btn-primary-orange">
              View Profits Proof
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="hero-floating-grid">
            {TICKER_CARDS.map((card) => (
              <div
                key={card.pair}
                className={`hero-float-card ${card.elevated ? 'center-elevated' : ''}`}
              >
                <div className="ticker-top">
                  <span className="ticker-pair">{card.pair}</span>
                  <span className={`ticker-change ${card.isUp ? 'up' : 'orange'}`}>
                    {card.change}
                  </span>
                </div>
                <div className="ticker-value">{card.value}</div>
                <div className="ticker-meta">{card.tag} · {card.meta}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
