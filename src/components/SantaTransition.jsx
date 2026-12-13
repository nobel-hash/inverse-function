import React, { useEffect } from 'react';
import { localizeTask } from '../data/tasks';
import { getTranslations } from '../i18n/translations';

const STARS = [
  { id: 1, left: '8%', top: '14%', size: 3, delay: '0s' },
  { id: 2, left: '16%', top: '28%', size: 2, delay: '0.4s' },
  { id: 3, left: '24%', top: '11%', size: 3.5, delay: '0.2s' },
  { id: 4, left: '34%', top: '22%', size: 2.5, delay: '0.6s' },
  { id: 5, left: '45%', top: '10%', size: 3, delay: '0.1s' },
  { id: 6, left: '56%', top: '20%', size: 2, delay: '0.5s' },
  { id: 7, left: '66%', top: '12%', size: 3, delay: '0.3s' },
  { id: 8, left: '76%', top: '26%', size: 2.5, delay: '0.7s' },
  { id: 9, left: '88%', top: '16%', size: 3.5, delay: '0.2s' },
  { id: 10, left: '93%', top: '34%', size: 2, delay: '0.4s' },
  { id: 11, left: '12%', top: '46%', size: 2, delay: '0.5s' },
  { id: 12, left: '82%', top: '48%', size: 2.5, delay: '0.1s' }
];

const SPARKLES = [
  { id: 1, x: 40, y: 122, r: 2.5 },
  { id: 2, x: 75, y: 112, r: 1.8 },
  { id: 3, x: 110, y: 126, r: 2.2 },
  { id: 4, x: 148, y: 116, r: 3 },
  { id: 5, x: 186, y: 124, r: 1.7 },
  { id: 6, x: 222, y: 110, r: 2.6 }
];

function ReindeerSvg({ x, y, scale = 1, isRudolph = false, bobDelay = '0s' }) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      className="reindeer-gallop"
      style={{ animationDelay: bobDelay }}
    >
      {/* Body */}
      <path
        d="M8 22 C16 18, 32 18, 42 21 C47 22, 51 17, 54 12 C56 9, 60 8, 63 10 C65 11, 65 14, 62 15 L55 19 C52 24, 48 28, 42 29 L16 29 C10 29, 6 26, 8 22 Z"
        fill="#152b44"
        stroke="#e8c87a"
        strokeWidth="1.2"
      />
      {/* Tail */}
      <path d="M8 22 L3 18 L7 25 Z" fill="#e8c87a" />
      {/* Antlers */}
      <path
        d="M57 10 L55 2 M55 5 L51 3 M55 4 L58 1 M60 9 L62 2 M61 5 L65 4"
        stroke="#f2d68d"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Front & back galloping legs */}
      <path
        d="M15 28 L7 39 M21 28 L18 40 M37 28 L46 39 M42 27 L53 35"
        stroke="#152b44"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M15 28 L7 39 M21 28 L18 40 M37 28 L46 39 M42 27 L53 35"
        stroke="#d8b566"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {/* Golden harness collar */}
      <path d="M44 19 L50 25" stroke="#f2d68d" strokeWidth="1.6" strokeLinecap="round" />
      {/* Rudolph glowing nose */}
      {isRudolph && (
        <g>
          <circle cx="65" cy="12" r="5" fill="rgba(239, 68, 68, 0.35)" />
          <circle cx="65" cy="12" r="2.3" fill="#ef4444" />
        </g>
      )}
    </g>
  );
}

export default function SantaTransition({ task, lang = 'en', onComplete }) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const durationMs = prefersReduced ? 450 : 2100;
    const timer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [onComplete]);

  if (!task) return null;

  const t = getTranslations(lang);
  const localizedTask = localizeTask(task, lang);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t.santaOpeningAria(localizedTask.doorNumber)}
      className="fixed inset-0 z-50 overflow-hidden bg-gradient-to-b from-[#061425] via-[#0c2440] to-[#173b61] flex flex-col items-center justify-center"
    >
      {/* Twinkling Winter Stars */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {STARS.map((star) => (
          <span
            key={star.id}
            className="santa-star-twinkle absolute rounded-full bg-[#f7e7ba]"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay
            }}
          />
        ))}
      </div>

      {/* Glowing Crescent Moon */}
      <div
        className="absolute top-[10%] right-[14%] w-20 h-20 sm:w-28 sm:h-28 pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_24px_rgba(242,214,141,0.45)]">
          <path
            d="M66 15 A36 36 0 1 0 85 68 A28 28 0 1 1 66 15 Z"
            fill="#f7e5b4"
          />
        </svg>
      </div>

      {/* Flying Santa Claus + Reindeer Herd */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden flex items-center" aria-hidden="true">
        <div className="santa-flight-track w-[620px] sm:w-[760px] shrink-0">
          <svg viewBox="0 0 680 175" className="w-full h-auto overflow-visible">
            {/* Golden Stardust Trail behind sleigh */}
            <path
              d="M10 120 Q 115 132, 235 112"
              fill="none"
              stroke="url(#stardustGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="6 8"
            />
            <defs>
              <linearGradient id="stardustGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(242,214,141,0)" />
                <stop offset="100%" stopColor="rgba(242,214,141,0.85)" />
              </linearGradient>
            </defs>
            {SPARKLES.map((sp) => (
              <circle key={sp.id} cx={sp.x} cy={sp.y} r={sp.r} fill="#f7e5b4" opacity="0.8" />
            ))}

            {/* Reins connecting sleigh to reindeer herd */}
            <path
              d="M272 95 Q 325 104, 372 86 Q 430 92, 466 80 Q 520 84, 558 72 Q 595 75, 622 65"
              fill="none"
              stroke="#e5c478"
              strokeWidth="1.5"
              opacity="0.85"
            />

            {/* Santa Sleigh + Gift Sack + Santa Claus */}
            <g transform="translate(175, 58)">
              {/* Gift sack overflowing with wrapped presents */}
              <ellipse cx="26" cy="40" rx="18" ry="15" fill="#1b654d" stroke="#e5c478" strokeWidth="1.3" />
              <rect x="14" y="24" width="12" height="12" rx="1.5" fill="#d4a548" />
              <rect x="27" y="21" width="11" height="11" rx="1.5" fill="#b42318" />

              {/* Santa torso, coat, beard, hat */}
              <path
                d="M42 52 C42 36, 52 28, 63 30 C71 31, 75 40, 74 52 Z"
                fill="#b42318"
                stroke="#f7e5b4"
                strokeWidth="1"
              />
              {/* Santa arm holding reins */}
              <path
                d="M65 37 L84 34"
                stroke="#b42318"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="85" cy="34" r="3" fill="#f7e5b4" />
              {/* Head & white beard */}
              <circle cx="60" cy="23" r="7.5" fill="#fde3cc" />
              <path d="M55 26 C57 34, 67 34, 68 25 Z" fill="#ffffff" />
              {/* Santa hat */}
              <path d="M52 20 C54 10, 65 9, 71 17 L52 20 Z" fill="#b42318" />
              <path d="M51 20 L68 18" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="49" cy="14" r="3" fill="#ffffff" />

              {/* Classic curved sleigh body */}
              <path
                d="M6 48 C10 66, 22 72, 42 72 L84 72 C95 72, 102 64, 103 52 C97 56, 89 54, 83 49 L40 49 C28 49, 17 44, 6 48 Z"
                fill="#143252"
                stroke="#e5c478"
                strokeWidth="2"
              />
              {/* Decorative golden trim */}
              <path
                d="M16 58 L92 58"
                stroke="#f2d68d"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              {/* Curved golden sleigh runners */}
              <path
                d="M12 80 L92 80 C104 80, 112 73, 113 64"
                fill="none"
                stroke="#f2d68d"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path d="M26 72 L26 80 M58 72 L58 80 M82 72 L82 80" stroke="#f2d68d" strokeWidth="2.2" />
            </g>

            {/* Reindeer Herd (4 reindeer gliding across the sky, Rudolph leading!) */}
            <ReindeerSvg x={320} y={66} scale={0.94} bobDelay="0s" />
            <ReindeerSvg x={402} y={58} scale={0.96} bobDelay="0.14s" />
            <ReindeerSvg x={486} y={50} scale={0.98} bobDelay="0.28s" />
            <ReindeerSvg x={570} y={42} scale={1.02} isRudolph bobDelay="0.42s" />
          </svg>
        </div>
      </div>

      {/* Snow-covered pine horizon silhouette */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 110" className="w-full h-20 sm:h-28" preserveAspectRatio="none">
          <path
            d="M0 110 L0 80 Q 220 45, 480 78 T 960 64 T 1200 76 L1200 110 Z"
            fill="#0a1c31"
          />
          <path
            d="M65 88 L85 38 L105 88 Z M115 92 L138 30 L161 92 Z M180 94 L198 48 L216 94 Z M980 86 L1004 28 L1028 86 Z M1040 90 L1065 22 L1090 90 Z M1105 92 L1125 46 L1145 92 Z"
            fill="#12304d"
          />
        </svg>
      </div>

      {/* Clean Day Caption */}
      <div className="relative z-10 text-center px-6 -mt-4 space-y-1.5">
        <p className="text-xs sm:text-sm font-medium text-[#f2d68d]">
          {t.santaOpeningText(localizedTask.doorNumber)}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
          {t.dayLabel(localizedTask.doorNumber)}: {localizedTask.title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-6 right-6 z-20 min-h-[40px] px-4 py-2 rounded-lg bg-white/12 hover:bg-white/22 text-white border border-white/25 text-xs font-medium cursor-pointer"
      >
        {t.skipBtn}
      </button>
    </div>
  );
}
