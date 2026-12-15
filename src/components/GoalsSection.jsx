const GOALS = [
  {
    horizon: '2027 Target',
    title: 'Achieve ₹20,00,000 (20 Lakhs) in 2027',
    desc: 'Scale funded prop firm payouts with disciplined risk management and consistent execution to reach ₹20 Lakhs in trading profits across 2027.',
  },
];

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
          {GOALS.map((goal) => (
            <article key={goal.title} className="card-3d goal-card goal-card-fit reveal">
              <div className="goal-top">
                <span className="goal-horizon">{goal.horizon}</span>
              </div>
              <h3 className="goal-title">{goal.title}</h3>
              <p className="goal-desc goal-desc-fit">{goal.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
