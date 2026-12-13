import React from 'react';
import { AREAS, MAX_TOTAL_POINTS, TASKS, computeScoreSummary } from '../data/tasks';
import { getTranslations } from '../i18n/translations';

export default function ScoreBoard({ submitted, totalScore, completedCount, lang = 'en' }) {
  const t = getTranslations(lang);
  const progressPercent = Math.round((completedCount / TASKS.length) * 100);
  const { areaAScore, areaBScore } = computeScoreSummary(submitted);

  return (
    <section
      aria-label={t.scoreboardAria}
      className="bg-white/95 border border-[#cde0ef] rounded-xl shadow-[0_6px_24px_rgba(12,33,56,0.06)] p-4 sm:p-5"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-4 border-b border-[#e4eff8]">
        <div>
          <p className="text-xs font-medium text-[#46607a]">{t.totalScoreLabel}</p>
          <p className="mt-1 text-2xl font-semibold text-[#0c2138] font-mono-tabular">
            {totalScore}{' '}
            <span className="text-sm font-normal text-[#46607a]">/ {MAX_TOTAL_POINTS}</span>
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#46607a]">{t.completedDoorsLabel}</p>
          <p className="mt-1 text-2xl font-semibold text-[#0c2138] font-mono-tabular">
            {completedCount}{' '}
            <span className="text-sm font-normal text-[#46607a]">/ {TASKS.length}</span>
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#46607a]">{t.areaALabel}</p>
          <p className="mt-1 text-lg font-semibold text-[#163759] font-mono-tabular">
            {areaAScore}{' '}
            <span className="text-sm font-normal text-[#46607a]">
              / {AREAS.A.maxPoints} {t.ptsUnit}
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#46607a]">{t.areaBLabel}</p>
          <p className="mt-1 text-lg font-semibold text-[#124a38] font-mono-tabular">
            {areaBScore}{' '}
            <span className="text-sm font-normal text-[#46607a]">
              / {AREAS.B.maxPoints} {t.ptsUnit}
            </span>
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="pt-4">
        <div className="flex items-center justify-between text-xs text-[#46607a] mb-2">
          <span>{t.overallProgress(completedCount, TASKS.length)}</span>
          <span className="font-mono-tabular font-medium text-[#0c2138]">{progressPercent} %</span>
        </div>
        <div
          className="w-full h-2.5 bg-[#e6f0f8] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.progressBarAria}
        >
          <div
            className="h-full bg-gradient-to-r from-[#163759] via-[#1b654d] to-[#b8862b] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
