const CERTIFICATIONS = [
  {
    title: 'forAxis Funded Trader ($25,000 Account)',
    issuer: 'forAxis Proprietary Trading',
    desc: 'Issued verified profit payout of $1,200.00 on an 80/20 profit-share agreement from a $25,000 funded account, settled in 56s.',
    idCode: 'REF: FOR-2026-ECBDE9',
    year: '2026',
  },
  {
    title: 'Blue Guardian Funded Payouts',
    issuer: 'Blue Guardian',
    desc: 'Awarded verified profit-share payout certificates ($960.64 and $225.09) with QR-authenticated payout records.',
    idCode: 'TOTAL: $1,185.73',
    year: '2026',
  },
  {
    title: 'IQ Capital — Legionär & Legionnaire Desk',
    issuer: 'IQ Capital',
    desc: 'Earned multiple verified funded payouts across $10,000 and $50,000 accounts ($495.00, $180.00, $180.00, and $135.00).',
    idCode: 'ACCTS: $10K – $50K',
    year: '2026',
  },
  {
    title: 'IQ Capital — Lifetime Payout Recognition',
    issuer: 'IQ Capital',
    desc: 'Recognized with an Overall Lifetime Payout certificate ($630.00 milestone) for consistent funded account performance.',
    idCode: 'TRADER: AKASH A C',
    year: '2026',
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Credentials &amp; Audits
          </span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Verified proprietary trading firm accounts, funded evaluation milestones, and authenticated payout credentials.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="card-3d cert-card reveal">
              <div className="cert-icon-wrap" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M12 15l-3.5 2 1-4-3-2.6 4-.4L12 6l1.5 4 4 .4-3 2.6 1 4z" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="9.5" opacity="0.45" />
                </svg>
              </div>
              <div>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-issuer">{cert.issuer}</div>
                <p className="cert-desc">{cert.desc}</p>
                <div className="cert-meta">
                  <span>{cert.idCode}</span>
                  <span>•</span>
                  <span>{cert.year}</span>
                  <span>•</span>
                  <span className="cert-verified">✓ Verified</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
