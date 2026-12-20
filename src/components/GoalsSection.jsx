import { useEffect, useState } from 'react';
import { PROFIT_CARDS } from '../data/profitProofs';

// Goal tracking settings: only payouts dated on or after 01-01-2027 count toward the 2027 goal
const GOAL_TRACKING_START_DATE = new Date(2027, 0, 1); // 01-01-2027
const USD_TO_INR_RATE = 85;

function parseProofDate(dateStr) {
  if (!dateStr) return null;
  const trimmed = String(dateStr).trim();

  const ddmmyyyy = trimmed.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (ddmmyyyy) {
    const [, day, month, year] = ddmmyyyy;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const yyyymmdd = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (yyyymmdd) {
    const [, year, month, day] = yyyymmdd;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  if (/^\d{4}$/.test(trimmed)) {
    return new Date(Number(trimmed), 0, 1);
  }

  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function parseProfitToINR(profitStr) {
  if (!profitStr) return 0;
  const numeric = Number(String(profitStr).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(numeric)) return 0;
  if (String(profitStr).includes('₹')) return numeric;
  return numeric * USD_TO_INR_RATE;
}

function calculateObtainedFromProofs(startDate) {
  return Math.round(
    PROFIT_CARDS.reduce((total, card) => {
      if (card.badge === 'Lifetime Proof' || card.detailValue === 'Lifetime') {
        return total;
      }
      const cardDate = parseProofDate(card.date);
      if (!cardDate || cardDate < startDate) {
        return total;
      }
      return total + parseProfitToINR(card.profit);
    }, 0)
  );
}

const TARGET_AMOUNT = 2000000;
// Set to null to use live payout calculations from 2027 proofs
const DEMO_OBTAINED_AMOUNT = 1500000;

const MILESTONES = [
  { label: '0', amount: 0 },
  { label: '1 Lakh', amount: 100000 },
  { label: '5 Lakhs', amount: 500000 },
  { label: '10 Lakhs', amount: 1000000 },
  { label: '15 Lakhs', amount: 1500000 },
  { label: '20 Lakhs', amount: 2000000 },
];

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function getTimelineProgress(amount) {
  if (amount <= 0) return 0;
  if (amount >= TARGET_AMOUNT) return 100;
  const segments = MILESTONES.length - 1;
  for (let i = 0; i < segments; i += 1) {
    const curr = MILESTONES[i];
    const next = MILESTONES[i + 1];
    if (amount >= curr.amount && amount <= next.amount) {
      const segPct = (amount - curr.amount) / (next.amount - curr.amount);
      return ((i + segPct) / segments) * 100;
    }
  }
  return 0;
}

export default function GoalsSection({ isActive = true }) {
  const [hasEntered, setHasEntered] = useState(false);

  const obtainedAmount =
    DEMO_OBTAINED_AMOUNT !== null
      ? DEMO_OBTAINED_AMOUNT
      : calculateObtainedFromProofs(GOAL_TRACKING_START_DATE);
  const progress = Math.min(100, Math.max(0, getTimelineProgress(obtainedAmount)));
  const animatedProgress = hasEntered ? progress : 0;
  const obtainedFormatted = formatINR(obtainedAmount);

  useEffect(() => {
    if (!isActive || hasEntered) return undefined;

    const timer = setTimeout(() => {
      setHasEntered(true);
    }, 120);

    return () => clearTimeout(timer);
  }, [isActive, hasEntered]);

  return (
    <section id="goals" className="section">
      <div className="container">
        <div className="section-header goals-section-header reveal">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Trading Roadmap
          </span>
          <h2 className="section-title">Goals</h2>
        </div>

        <div className="goal-roadmap reveal">
          <h3 className="goal-roadmap-title">To achieve ₹20,00,000 in 2027</h3>
          <p className="section-subtitle goal-roadmap-subtitle">
            Focused 2027 payout milestone driven by disciplined prop-firm execution and strict risk control.
          </p>

          <div
            className="goal-timeline"
            role="progressbar"
            aria-valuenow={Math.round((obtainedAmount / TARGET_AMOUNT) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`To achieve ₹20,00,000 in 2027: ${obtainedFormatted} obtained`}
          >
            <div
              className="goal-timeline-obtained"
              style={{ left: `clamp(72px, ${animatedProgress}%, calc(100% - 72px))` }}
            >
              {obtainedFormatted} obtained
            </div>

            <div className="goal-timeline-track">
              <div className="goal-timeline-fill" style={{ width: `${animatedProgress}%` }} />
            </div>

            <div className="goal-timeline-nodes">
              {MILESTONES.map((item) => {
                const reached = obtainedAmount >= item.amount && (item.amount === 0 ? true : obtainedAmount > 0);
                return (
                  <div
                    key={item.label}
                    className={`goal-timeline-node ${reached ? 'reached' : ''}`}
                  >
                    <span className="goal-timeline-dot" aria-hidden="true" />
                    <span className="goal-timeline-label">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
