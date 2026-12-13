import React from 'react';
import MathFormula from './MathFormula';

const SNOWFLAKES = [
  { id: 1, left: '4%', size: 8, duration: '17s', delay: '-2s', reverse: false },
  { id: 2, left: '12%', size: 5, duration: '21s', delay: '-9s', reverse: true },
  { id: 3, left: '21%', size: 9, duration: '19s', delay: '-5s', reverse: false },
  { id: 4, left: '31%', size: 6, duration: '24s', delay: '-14s', reverse: true },
  { id: 5, left: '42%', size: 7, duration: '18s', delay: '-7s', reverse: false },
  { id: 6, left: '54%', size: 5, duration: '22s', delay: '-11s', reverse: true },
  { id: 7, left: '63%', size: 9, duration: '20s', delay: '-3s', reverse: false },
  { id: 8, left: '74%', size: 6, duration: '25s', delay: '-16s', reverse: true },
  { id: 9, left: '84%', size: 8, duration: '18.5s', delay: '-6s', reverse: false },
  { id: 10, left: '93%', size: 6, duration: '23s', delay: '-12s', reverse: true }
];

export function SnowfallLayer() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`snowflake-particle ${flake.reverse ? 'snowflake-particle--reverse' : ''}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay
          }}
        >
          <svg
            viewBox="0 0 16 16"
            className="w-full h-full text-[#8cb8da]/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="8" y1="1.5" x2="8" y2="14.5" />
            <line x1="1.5" y1="8" x2="14.5" y2="8" />
            <line x1="3.4" y1="3.4" x2="12.6" y2="12.6" />
            <line x1="12.6" y1="3.4" x2="3.4" y2="12.6" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function IceCrystalMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      <path d="M12 6l2-2M12 6l-2-2M12 18l2 2M12 18l-2 2" />
      <path d="M6 12l-2-2M6 12l-2 2M18 12l2-2M18 12l2 2" />
    </svg>
  );
}

export function PineTreeOrnament({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2.5L6.5 10h3.2L5 16h4.2L4.5 20.5h15L14.8 16H19l-4.7-6h3.2L12 2.5z" />
      <path d="M12 20.5v2" />
    </svg>
  );
}

export function GiftOrnament({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3.5" y="9" width="17" height="4" rx="1" />
      <path d="M5.5 13v7a1 1 0 001 1h11a1 1 0 001-1v-7" />
      <path d="M12 9v12" />
      <path d="M12 9H8.5a2 2 0 110-4c2.2 0 3.5 4 3.5 4z" />
      <path d="M12 9h3.5a2 2 0 100-4c-2.2 0-3.5 4-3.5 4z" />
    </svg>
  );
}

export function FestiveLightGarland() {
  const bulbs = [8, 18, 28, 38, 48, 58, 68, 78, 88, 95];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <svg viewBox="0 0 1000 32" className="w-full h-6" preserveAspectRatio="none">
        <path
          d="M0 6 Q 125 22, 250 10 T 500 10 T 750 10 T 1000 8"
          fill="none"
          stroke="rgba(212, 165, 72, 0.45)"
          strokeWidth="1.5"
        />
        {bulbs.map((xPct, index) => {
          const cx = xPct * 10;
          const cy = index % 2 === 0 ? 15 : 12;
          return (
            <g key={xPct} className="festive-light-bulb" style={{ animationDelay: `${index * 0.35}s` }}>
              <circle cx={cx} cy={cy} r="6" fill="rgba(229, 196, 120, 0.25)" />
              <circle cx={cx} cy={cy} r="2.6" fill="#e5c478" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SeriesFormula({ seriesDisplay, size = 'lg', tone = 'dark' }) {
  const sizeClass =
    size === 'sm'
      ? 'text-sm'
      : size === 'md'
        ? 'text-lg sm:text-xl'
        : 'text-xl sm:text-2xl';

  const colorClass = tone === 'light' ? 'text-white' : 'text-[#0c2138]';

  if (seriesDisplay && seriesDisplay.tex) {
    return (
      <div className={`inline-block ${sizeClass} ${colorClass}`}>
        <MathFormula
          tex={seriesDisplay.tex}
          displayMode
          ariaLabel={seriesDisplay.plain}
        />
      </div>
    );
  }

  return (
    <div
      className={`math-expression inline-flex items-center flex-wrap gap-y-1 ${sizeClass} ${colorClass}`}
      aria-label={seriesDisplay.plain}
    >
      <span className="sigma-stack" aria-hidden="true">
        <span className="sigma-upper">{seriesDisplay.upper}</span>
        <span className="sigma-symbol">Σ</span>
        <span className="sigma-lower">{seriesDisplay.lower}</span>
      </span>
      <span className="font-medium tracking-tight">{seriesDisplay.term}</span>
    </div>
  );
}
