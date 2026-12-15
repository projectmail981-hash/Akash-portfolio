import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import foraxis1200 from '../assets/proofs/foraxis-1200-dec01.jpg';
import blueGuardian960 from '../assets/proofs/blue-guardian-960-oct13.jpg';
import blueGuardian225 from '../assets/proofs/blue-guardian-225-jul02.jpg';
import iqCapital630 from '../assets/proofs/iq-capital-630-lifetime.jpg';
import iqCapital495 from '../assets/proofs/iq-capital-495-oct03.jpg';
import iqCapital180Sep23 from '../assets/proofs/iq-capital-180-sep23.jpg';
import iqCapital180Sep12 from '../assets/proofs/iq-capital-180-sep12.jpg';
import iqCapital135 from '../assets/proofs/iq-capital-135-aug23.jpg';
import goatFundedTrader194 from '../assets/proofs/goat-funded-trader-194-dec15.jpg';

const PROFIT_CARDS = [
  {
    id: 'foraxis-1200',
    firm: 'forAxis',
    type: 'Certificate of Payout',
    badge: 'Verified Payout',
    profit: '+$1,200.00',
    image: foraxis1200,
    accountSize: '$25,000',
    detailLabel: 'Split',
    detailValue: '80 / 20',
    date: '01/12/2026',
  },
  {
    id: 'blue-guardian-960',
    firm: 'Blue Guardian',
    type: 'Payout Certificate',
    badge: 'Verified Payout',
    profit: '+$960.64',
    image: blueGuardian960,
    accountSize: 'Funded',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: '13/10/2026',
  },
  {
    id: 'iq-capital-630',
    firm: 'IQ Capital',
    type: 'Overall Lifetime Payout',
    badge: 'Lifetime Proof',
    profit: '+$630.00',
    image: iqCapital630,
    accountSize: 'Multi-Acct',
    detailLabel: 'Tier',
    detailValue: 'Lifetime',
    date: '2026',
  },
  {
    id: 'iq-capital-495',
    firm: 'IQ Capital',
    type: 'Legionär Payout',
    badge: 'Verified Payout',
    profit: '+$495.00',
    image: iqCapital495,
    accountSize: '$50,000',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: 'Oct 03, 2026',
  },
  {
    id: 'goat-funded-trader-194',
    firm: 'Goat Funded Trader',
    type: 'Payout Certificate',
    badge: 'Verified Payout',
    profit: '+$194.00',
    image: goatFundedTrader194,
    accountSize: 'Funded',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: '15/12/2026',
  },
  {
    id: 'iq-capital-180-sep23',
    firm: 'IQ Capital',
    type: 'Legionär Payout',
    badge: 'Verified Payout',
    profit: '+$180.00',
    image: iqCapital180Sep23,
    accountSize: '$10,000',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: 'Sep 23, 2026',
  },
  {
    id: 'iq-capital-180-sep12',
    firm: 'IQ Capital',
    type: 'Legionär Payout',
    badge: 'Verified Payout',
    profit: '+$180.00',
    image: iqCapital180Sep12,
    accountSize: '$10,000',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: 'Sep 12, 2026',
  },
  {
    id: 'blue-guardian-225',
    firm: 'Blue Guardian',
    type: 'Payout Certificate',
    badge: 'Verified Payout',
    profit: '+$225.09',
    image: blueGuardian225,
    accountSize: 'Funded',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: '02/07/2026',
  },
  {
    id: 'iq-capital-135',
    firm: 'IQ Capital',
    type: 'Legionnaire Payout',
    badge: 'Verified Payout',
    profit: '+$135.00',
    image: iqCapital135,
    accountSize: '$10,000',
    detailLabel: 'Status',
    detailValue: 'Settled',
    date: 'Aug 23, 2026',
  },
];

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
