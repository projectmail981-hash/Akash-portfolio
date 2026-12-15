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

const GOALS = [
  {
    horizon: '2027 Target',
    title: 'Achieve ₹20,00,000 (20 Lakhs) in 2027',
    desc: 'Scale funded prop firm payouts with disciplined risk management and consistent execution to reach ₹20 Lakhs in trading profits across 2027.',
    targetAmount: 2000000,
    startDate: GOAL_TRACKING_START_DATE,
  },
];

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function GoalsSection() {
  return (
    <section id="goals" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Trading Roadmap
          </span>
          <h2 className="section-title">Goals</h2>
          <p className="section-subtitle">
            Focused 2027 payout milestone driven by disciplined prop-firm execution and strict risk control.
          </p>
        </div>

        <div className={`goals-grid ${GOALS.length === 1 ? 'goals-grid-single' : ''}`}>
          {GOALS.map((goal) => {
            const obtainedAmount = calculateObtainedFromProofs(goal.startDate);
            const progress = Math.min(
              100,
              Math.max(0, Math.round((obtainedAmount / goal.targetAmount) * 100))
            );
            const obtainedFormatted = formatINR(obtainedAmount);

            return (
              <article key={goal.title} className="card-3d goal-card goal-card-fit reveal">
                <div className="goal-top">
                  <span className="goal-horizon">{goal.horizon}</span>
                  <span className="goal-pct">{progress}%</span>
                </div>
                <h3 className="goal-title">{goal.title}</h3>
                <p className="goal-desc">{goal.desc}</p>
                <div className="goal-progress-wrap" tabIndex={0}>
                  <div
                    className="goal-progress-tooltip"
                    style={{ left: `clamp(72px, ${progress}%, calc(100% - 72px))` }}
                    role="status"
                  >
                    {obtainedFormatted} obtained
                  </div>
                  <div
                    className="goal-progress-track"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${goal.title}: ${obtainedFormatted} obtained (${progress}%)`}
                  >
                    <div className="goal-progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
