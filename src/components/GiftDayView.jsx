import React, { useState } from 'react';
import { CheckCircle2, Gift, Sparkles } from 'lucide-react';
import { getTranslations } from '../i18n/translations';

function FestiveGiftBoxIllustration({ isOpen }) {
  return (
    <div className="relative w-36 h-36 sm:w-40 sm:h-40 mx-auto flex items-center justify-center select-none">
      {/* Warm golden aura */}
      <div
        className={`absolute inset-3 rounded-full transition-all duration-500 ${
          isOpen
            ? 'bg-gradient-to-br from-[#f6dc93]/60 via-[#e8c166]/35 to-transparent scale-110'
            : 'bg-gradient-to-br from-[#f3d991]/35 via-[#d9b25a]/15 to-transparent scale-100'
        }`}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 160 160"
        className="relative z-10 w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle ground shadow */}
        <ellipse cx="80" cy="142" rx="46" ry="8" fill="#0c2138" fillOpacity="0.12" />

        {/* Gift box base */}
        <rect
          x="34"
          y="74"
          width="92"
          height="64"
          rx="10"
          fill={isOpen ? '#124a38' : '#0c2138'}
          stroke="#d4a548"
          strokeWidth="2.5"
        />

        {/* Vertical gold ribbon on box base */}
        <rect x="72" y="74" width="16" height="64" fill="#d4a548" />
        {/* Horizontal subtle ribbon band */}
        <rect x="34" y="100" width="92" height="10" fill="#e5c478" fillOpacity="0.9" />

        {/* Sparkle +4 burst when opened */}
        {isOpen && (
          <g>
            <circle cx="80" cy="46" r="22" fill="#fbf2d8" stroke="#d4a548" strokeWidth="2.5" />
            <text
              x="80"
              y="53"
              textAnchor="middle"
              fill="#8a5d10"
              fontSize="20"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              +4
            </text>
            {/* Golden stars */}
            <path
              d="M36 42 L39 49 L46 52 L39 55 L36 62 L33 55 L26 52 L33 49 Z"
              fill="#d4a548"
            />
            <path
              d="M126 36 L128.5 42 L134.5 44.5 L128.5 47 L126 53 L123.5 47 L117.5 44.5 L123.5 42 Z"
              fill="#b8862b"
            />
            <circle cx="48" cy="24" r="3" fill="#e5c478" />
            <circle cx="114" cy="22" r="2.5" fill="#d4a548" />
          </g>
        )}

        {/* Gift box lid (lifts & tilts smoothly when opened) */}
        <g
          className="transition-transform duration-500 ease-out"
          style={{
            transform: isOpen ? 'translate(-22px, -30px) rotate(-18deg)' : 'translate(0px, 0px)',
            transformOrigin: '80px 68px'
          }}
        >
          <rect
            x="28"
            y="54"
            width="104"
            height="22"
            rx="7"
            fill={isOpen ? '#175a45' : '#163759'}
            stroke="#d4a548"
            strokeWidth="2.5"
          />
          <rect x="72" y="54" width="16" height="22" fill="#e5c478" />

          {/* Ribbon bow loops */}
          <path
            d="M80 54 C68 38, 48 38, 52 50 C55 56, 70 55, 80 54 Z"
            fill="#d4a548"
            stroke="#b8862b"
            strokeWidth="1.5"
          />
          <path
            d="M80 54 C92 38, 112 38, 108 50 C105 56, 90 55, 80 54 Z"
            fill="#e5c478"
            stroke="#b8862b"
            strokeWidth="1.5"
          />
          <circle cx="80" cy="53" r="6" fill="#f2d68d" stroke="#b8862b" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

export default function GiftDayView({ task, submission, lang = 'en', onSubmitTask }) {
  const t = getTranslations(lang);
  const [justClaimed, setJustClaimed] = useState(false);

  const isClaimed = Boolean(submission) && submission.earnedPoints === task.maxPoints;

  function handleClaimGift() {
    if (isClaimed) return;
    setJustClaimed(true);
    onSubmitTask(task.id, {
      earnedPoints: task.maxPoints,
      maxPoints: task.maxPoints,
      isExact: true,
      breakdown: {
        giftClaimed: true
      },
      answers: {
        claimed: true
      }
    });
  }

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div
        className={`rounded-2xl border p-6 sm:p-8 text-center space-y-6 transition-colors duration-300 ${
          isClaimed
            ? 'bg-gradient-to-b from-[#f3fbf7] via-white to-[#fbf7ea] border-[#a8d5c0]'
            : 'bg-gradient-to-b from-[#fdf8eb] via-white to-[#f6fafe] border-[#e2c480]'
        }`}
      >
        <div className="flex items-center justify-center">
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              isClaimed
                ? 'bg-[#e6f5ee] text-[#124a38] border border-[#a8d5c0]'
                : 'bg-[#fbf1d6] text-[#8a5d10] border border-[#dfc078]'
            }`}
          >
            {isClaimed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            {isClaimed ? t.giftDayClaimedBadge : t.giftDayBadge}
          </span>
        </div>

        {/* Clickable Festive Gift Box */}
        <button
          type="button"
          onClick={handleClaimGift}
          disabled={isClaimed}
          aria-label={isClaimed ? t.giftDayClaimedTitle : t.giftDayClaimBtn(task.maxPoints)}
          className={`block mx-auto rounded-2xl p-2 focus:outline-none focus:ring-2 focus:ring-[#b8862b] ${
            isClaimed ? 'cursor-default' : 'cursor-pointer hover:scale-[1.03] transition-transform'
          }`}
        >
          <FestiveGiftBoxIllustration isOpen={isClaimed || justClaimed} />
        </button>

        <div className="max-w-xl mx-auto space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0c2138] leading-snug">
            {t.giftDayHeadline}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#324d69] leading-relaxed">
            {isClaimed ? t.giftDayClaimedBody(task.maxPoints) : t.giftDaySubtext(task.maxPoints)}
          </p>
        </div>

        {/* Action / Claimed Status */}
        <div className="pt-1 flex flex-col items-center gap-3">
          {!isClaimed ? (
            <button
              type="button"
              onClick={handleClaimGift}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm sm:text-base font-semibold shadow-[0_8px_20px_rgba(184,134,43,0.28)] cursor-pointer transition-colors"
            >
              <Gift className="w-5 h-5" aria-hidden="true" />
              {t.giftDayClaimBtn(task.maxPoints)}
            </button>
          ) : (
            <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-xl bg-[#eef7f3] border border-[#a8d5c0] px-5 py-3 text-sm font-semibold text-[#124a38]">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.giftDayClaimedTitle}</span>
              <span className="font-mono-tabular px-2.5 py-0.5 rounded-md bg-white border border-[#a8d5c0] text-[#124a38]">
                +{task.maxPoints} / {task.maxPoints} {t.ptsUnit}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
