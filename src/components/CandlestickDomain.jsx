/**
 * Renders a single red or green trading candlestick for "FOREX TRADER".
 */
function DomainCandle({ x, y, w, h, wickTop = 4, wickBottom = 4, variant = 'green', rotate = 0, delay = 0 }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const fillId = variant === 'green' ? 'url(#domainBull)' : 'url(#domainBear)';
  const wickColor = variant === 'green' ? '#4ade80' : '#f87171';

  return (
    <g
      className="candle-bar candle-pulse-rg"
      transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}
      style={{ animationDelay: `${delay}s` }}
    >
      <rect
        x={x + 2.5}
        y={y + 3}
        width={w}
        height={h}
        rx={2.5}
        fill="rgba(0, 0, 0, 0.55)"
      />
      <line
        x1={cx}
        y1={y - wickTop}
        x2={cx}
        y2={y + h + wickBottom}
        stroke={wickColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.92"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2.5}
        fill={fillId}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="0.7"
      />
      <rect
        x={x + 1}
        y={y + 1}
        width={Math.max(2, w - 2)}
        height={Math.min(3.5, h * 0.24)}
        rx={1}
        fill="rgba(255,255,255,0.24)"
      />
    </g>
  );
}

/**
 * Custom Red & Green Candlestick Typography spelling "FOREX TRADER".
 */
export default function CandlestickDomain() {
  return (
    <div className="candlestick-domain-wrap" aria-label="FOREX TRADER">
      <svg
        viewBox="0 0 800 88"
        className="candlestick-svg"
        role="img"
        aria-label="FOREX TRADER rendered in red and green trading candlesticks"
      >
        <defs>
          <linearGradient id="domainBull" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="domainBear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
        </defs>

        <g className="domain-word-left">
          {/* F */}
        <g>
          <DomainCandle x={16} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="green" delay={0} />
          <DomainCandle x={24} y={16} w={40} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.1} />
          <DomainCandle x={24} y={38} w={32} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.2} />
        </g>

        {/* O */}
        <g>
          <DomainCandle x={84} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="red" delay={0.15} />
          <DomainCandle x={124} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="green" delay={0.25} />
          <DomainCandle x={92} y={16} w={34} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.3} />
          <DomainCandle x={92} y={60} w={34} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.35} />
        </g>

        {/* R */}
        <g>
          <DomainCandle x={152} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="green" delay={0.2} />
          <DomainCandle x={160} y={16} w={36} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.3} />
          <DomainCandle x={190} y={20} w={10} h={24} wickTop={3} wickBottom={3} variant="green" delay={0.35} />
          <DomainCandle x={160} y={38} w={36} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.4} />
          <DomainCandle x={176} y={42} w={10} h={30} wickTop={3} wickBottom={4} variant="green" rotate={-32} delay={0.45} />
        </g>

        {/* E */}
        <g>
          <DomainCandle x={220} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="red" delay={0.25} />
          <DomainCandle x={228} y={16} w={40} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.35} />
          <DomainCandle x={228} y={38} w={34} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.45} />
          <DomainCandle x={228} y={60} w={40} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.55} />
        </g>

        {/* X */}
        <g>
          <DomainCandle x={308} y={14} w={10} h={58} wickTop={5} wickBottom={5} variant="green" rotate={-34} delay={0.3} />
          <DomainCandle x={308} y={14} w={10} h={58} wickTop={5} wickBottom={5} variant="red" rotate={34} delay={0.45} />
        </g>
        </g>

        <g className="domain-word-right">
        {/* T */}
        <g>
          <DomainCandle x={392} y={16} w={52} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.2} />
          <DomainCandle x={413} y={22} w={10} h={48} wickTop={4} wickBottom={5} variant="red" delay={0.35} />
        </g>

        {/* R */}
        <g>
          <DomainCandle x={460} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="red" delay={0.25} />
          <DomainCandle x={468} y={16} w={36} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.35} />
          <DomainCandle x={498} y={20} w={10} h={24} wickTop={3} wickBottom={3} variant="red" delay={0.4} />
          <DomainCandle x={468} y={38} w={36} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.45} />
          <DomainCandle x={484} y={42} w={10} h={30} wickTop={3} wickBottom={4} variant="red" rotate={-32} delay={0.5} />
        </g>

        {/* A */}
        <g>
          <DomainCandle x={532} y={16} w={10} h={54} wickTop={5} wickBottom={4} variant="green" rotate={14} delay={0.3} />
          <DomainCandle x={564} y={16} w={10} h={54} wickTop={5} wickBottom={4} variant="red" rotate={-14} delay={0.4} />
          <DomainCandle x={544} y={14} w={18} h={9} wickTop={3} wickBottom={2} variant="green" delay={0.45} />
          <DomainCandle x={538} y={44} w={30} h={9} wickTop={2} wickBottom={2} variant="red" delay={0.5} />
        </g>

        {/* D */}
        <g>
          <DomainCandle x={596} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="red" delay={0.35} />
          <DomainCandle x={604} y={16} w={34} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.4} />
          <DomainCandle x={634} y={22} w={10} h={42} wickTop={4} wickBottom={4} variant="green" delay={0.45} />
          <DomainCandle x={604} y={60} w={34} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.5} />
        </g>

        {/* E */}
        <g>
          <DomainCandle x={664} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="green" delay={0.4} />
          <DomainCandle x={672} y={16} w={40} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.45} />
          <DomainCandle x={672} y={38} w={34} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.5} />
          <DomainCandle x={672} y={60} w={40} h={10} wickTop={2} wickBottom={2} variant="red" delay={0.55} />
        </g>

        {/* R */}
        <g>
          <DomainCandle x={732} y={16} w={10} h={54} wickTop={5} wickBottom={5} variant="red" delay={0.45} />
          <DomainCandle x={740} y={16} w={36} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.5} />
          <DomainCandle x={770} y={20} w={10} h={24} wickTop={3} wickBottom={3} variant="red" delay={0.55} />
          <DomainCandle x={740} y={38} w={36} h={10} wickTop={2} wickBottom={2} variant="green" delay={0.6} />
          <DomainCandle x={756} y={42} w={10} h={30} wickTop={3} wickBottom={4} variant="green" rotate={-32} delay={0.65} />
        </g>
        </g>
      </svg>
    </div>
  );
}
