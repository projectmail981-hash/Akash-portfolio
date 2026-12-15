import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROFIT_CARDS } from '../data/profitProofs';

function ProfitCard({ card, onSelect }) {
  return (
    <article
      className="card-3d profit-card profit-card-clickable"
      role="button"
      tabIndex={0}
      aria-label={`View ${card.firm} payout certificate for ${card.profit}`}
      onClick={() => onSelect(card)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(card);
        }
      }}
    >
      <div className="profit-card-head">
        <div>
          <h3 className="profit-pair">{card.firm}</h3>
          <p className="profit-session">{card.type}</p>
        </div>
        <span className="profit-badge">{card.badge}</span>
      </div>

      <div className="profit-cert-frame">
        <img
          src={card.image}
          alt={`${card.firm} ${card.type} certificate (${card.profit})`}
          className="profit-cert-img"
          loading="lazy"
        />
        <span className="profit-cert-zoom">Click to view</span>
      </div>

      <div className="profit-amount">{card.profit}</div>

      <div className="profit-stats">
        <div>
          <div className="profit-stat-label">Account</div>
          <div className="profit-stat-val">{card.accountSize}</div>
        </div>
        <div>
          <div className="profit-stat-label">{card.detailLabel}</div>
          <div className="profit-stat-val">{card.detailValue}</div>
        </div>
        <div>
          <div className="profit-stat-label">Date</div>
          <div className="profit-stat-val">{card.date}</div>
        </div>
      </div>
    </article>
  );
}

export default function ProfitsProofSection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const marqueeCards = [...PROFIT_CARDS, ...PROFIT_CARDS];
  const selectedCard = selectedIndex !== null ? PROFIT_CARDS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('proof-modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('proof-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const handleSelectCard = (card) => {
    const idx = PROFIT_CARDS.findIndex((item) => item.id === card.id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  return (
    <section id="profits" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Verified Track Record
          </span>
          <h2 className="section-title">Profits Proof</h2>
          <p className="section-subtitle">
            Verified proprietary firm payout certificates across funded trading accounts, driven by strict risk-per-trade discipline.
          </p>
        </div>
      </div>

      <div className="marquee-viewport" aria-label="Auto-scrolling profit proof certificates">
        <div className="marquee-track">
          {marqueeCards.map((card, idx) => (
            <ProfitCard key={`${card.id}-${idx}`} card={card} onSelect={handleSelectCard} />
          ))}
        </div>
      </div>

      {selectedCard &&
        createPortal(
          <div
            className="proof-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.firm} payout certificate`}
            onClick={() => setSelectedIndex(null)}
          >
            <div className="proof-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="proof-modal-header">
                <div>
                  <h3 className="proof-modal-title">{selectedCard.firm}</h3>
                  <p className="proof-modal-sub">
                    {selectedCard.type} • {selectedCard.date}
                  </p>
                </div>
                <div className="proof-modal-actions">
                  <span className="proof-modal-amount">{selectedCard.profit}</span>
                  <button
                    type="button"
                    className="proof-modal-close"
                    aria-label="Close certificate preview"
                    onClick={() => setSelectedIndex(null)}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="proof-modal-image-wrap">
                <img
                  src={selectedCard.image}
                  alt={`${selectedCard.firm} ${selectedCard.type} certificate (${selectedCard.profit})`}
                  className="proof-modal-img"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
