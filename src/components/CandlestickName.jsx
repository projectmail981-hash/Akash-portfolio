import { useState } from 'react';

/**
 * Renders a single trading candlestick with 3D extruded shadow, wick, and glowing body.
 */
function Candle({ x, y, w, h, wickTop = 8, wickBottom = 8, variant = 'orange', rotate = 0, delay = 0 }) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const fillId = variant === 'bull' ? 'url(#candleBull)' : 'url(#candleOrange)';
  const wickColor = variant === 'bull' ? '#a3e635' : '#ffb07a';

  return (
    <g
      className="candle-bar candle-pulse"
      transform={rotate ? `rotate(${rotate} ${cx} ${cy})` : undefined}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* 3D Depth Shadow */}
      <rect
        x={x + 3.5}
        y={y + 4.5}
        width={w}
        height={h}
        rx={3}
        fill="rgba(0, 0, 0, 0.55)"
      />
      {/* Upper & Lower Wick */}
      <line
        x1={cx}
        y1={y - wickTop}
        x2={cx}
        y2={y + h + wickBottom}
        stroke={wickColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Main Candle Body */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={3}
        fill={fillId}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.9"
      />
      {/* Top Specular Highlight */}
      <rect
        x={x + 1.5}
        y={y + 1.5}
        width={Math.max(2, w - 3)}
        height={Math.min(6, h * 0.25)}
        rx={1.5}
        fill="rgba(255,255,255,0.26)"
      />
    </g>
  );
}

/**
 * Custom Trading Candlestick Typography spelling "AKASH".
 */
export default function CandlestickName() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="candlestick-name-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="AKASH"
    >
      <svg
        viewBox="0 0 820 175"
        className="candlestick-svg"
        role="img"
        aria-label="AKASH rendered in trading candlesticks"
      >
        <defs>
          <linearGradient id="candleOrange" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff9a4d" />
            <stop offset="50%" stopColor="#ff6b1a" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
          <linearGradient id="candleBull" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bef264" />
            <stop offset="50%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#3f6212" />
          </linearGradient>
        </defs>

        {/* Subtle chart baseline grid behind the name */}
        <g opacity={hovered ? 0.35 : 0.18} style={{ transition: 'opacity 0.3s ease' }}>
          <line x1="20" y1="36" x2="800" y2="36" stroke="#ff6b1a" strokeDasharray="4 8" strokeWidth="1" />
          <line x1="20" y1="88" x2="800" y2="88" stroke="#ffffff" strokeDasharray="3 9" strokeWidth="0.8" />
          <line x1="20" y1="142" x2="800" y2="142" stroke="#ff6b1a" strokeDasharray="4 8" strokeWidth="1" />
        </g>

        {/* LETTER A */}
        <g className="name-letter-drop" style={{ animationDelay: '0.05s' }}>
          <Candle x={52} y={26} w={16} h={124} wickTop={10} wickBottom={8} variant="orange" rotate={14} delay={0} />
          <Candle x={112} y={26} w={16} h={124} wickTop={10} wickBottom={8} variant="bull" rotate={-14} delay={0.2} />
          <Candle x={77} y={22} w={26} h={14} wickTop={6} wickBottom={4} variant="orange" delay={0.3} />
          <Candle x={64} y={95} w={52} h={14} wickTop={3} wickBottom={3} variant="orange" delay={0.4} />
        </g>

        {/* LETTER K */}
        <g className="name-letter-drop" style={{ animationDelay: '0.17s' }}>
          <Candle x={200} y={26} w={18} h={124} wickTop={12} wickBottom={10} variant="orange" delay={0.15} />
          <Candle x={245} y={14} w={16} h={88} wickTop={8} wickBottom={6} variant="bull" rotate={42} delay={0.35} />
          <Candle x={246} y={73} w={16} h={88} wickTop={6} wickBottom={8} variant="orange" rotate={-42} delay={0.5} />
        </g>

        {/* LETTER A */}
        <g className="name-letter-drop" style={{ animationDelay: '0.29s' }}>
          <Candle x={357} y={26} w={16} h={124} wickTop={10} wickBottom={8} variant="bull" rotate={14} delay={0.25} />
          <Candle x={417} y={26} w={16} h={124} wickTop={10} wickBottom={8} variant="orange" rotate={-14} delay={0.45} />
          <Candle x={382} y={22} w={26} h={14} wickTop={6} wickBottom={4} variant="bull" delay={0.55} />
          <Candle x={369} y={95} w={52} h={14} wickTop={3} wickBottom={3} variant="orange" delay={0.6} />
        </g>

        {/* LETTER S */}
        <g className="name-letter-drop" style={{ animationDelay: '0.41s' }}>
          <Candle x={512} y={26} w={86} h={16} wickTop={3} wickBottom={3} variant="orange" delay={0.2} />
          <Candle x={508} y={34} w={16} h={52} wickTop={6} wickBottom={6} variant="bull" delay={0.35} />
          <Candle x={512} y={80} w={86} h={16} wickTop={3} wickBottom={3} variant="orange" delay={0.5} />
          <Candle x={584} y={88} w={16} h={52} wickTop={6} wickBottom={6} variant="orange" delay={0.65} />
          <Candle x={512} y={134} w={86} h={16} wickTop={3} wickBottom={3} variant="bull" delay={0.8} />
        </g>

        {/* LETTER H */}
        <g className="name-letter-drop" style={{ animationDelay: '0.53s' }}>
          <Candle x={660} y={26} w={18} h={124} wickTop={12} wickBottom={10} variant="orange" delay={0.3} />
          <Candle x={682} y={80} w={68} h={16} wickTop={3} wickBottom={3} variant="bull" delay={0.45} />
          <Candle x={754} y={26} w={18} h={124} wickTop={12} wickBottom={10} variant="orange" delay={0.6} />
        </g>
      </svg>
    </div>
  );
}
