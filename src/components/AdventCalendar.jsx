import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Snowflake, Sparkles } from 'lucide-react';
import { MAX_TOTAL_POINTS, TASKS, localizeTask } from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import {
  FestiveLightGarland,
  GiftOrnament,
  IceCrystalMark,
  PineTreeOrnament
} from './WinterBackdrop';
import winterHeroImg from '../assets/images/winter_hero_landscape_1796409973387.jpg';

// Days 1 through 9 are removed completely; calendar starts at Day 10 (Days 10–19 active, 20–24 frozen)
const CALENDAR_DAYS = Array.from({ length: 15 }, (_, idx) => idx + 10);

function IcicleRim() {
  return (
    <svg
      viewBox="0 0 240 20"
      className="w-full h-4 text-white/80 pointer-events-none select-none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 0 H240 V4 Q228 16 218 5 Q204 19 192 5 Q176 14 162 4 Q146 18 134 5 Q118 15 104 4 Q88 19 74 5 Q58 14 44 4 Q28 17 14 5 Q6 12 0 4 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function AdventCalendar({
  submitted,
  totalScore,
  completedCount,
  lang = 'en',
  onOpenTask,
  onOpenResults
}) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const t = getTranslations(lang);

  const tasksByDay = new Map(TASKS.map((task) => [task.doorNumber, localizeTask(task, lang)]));
  const firstOpenTask = TASKS.find((task) => !submitted[task.id]) || TASKS[0];

  function renderActiveDoor(day, task) {
    const record = submitted[task.id];
    const isSubmitted = Boolean(record);
    const isFull = isSubmitted && record.earnedPoints === task.maxPoints;
    const isInverseDay = task.type === 'inverse-day';
    const isWeek2Gift = task.type === 'gift-day';
    const isGiftFinale = task.doorNumber === 19;
    const isGiftHighlight = isWeek2Gift || isGiftFinale;
    const topicLabel = isWeek2Gift
      ? t.week2GiftDoorTopic
      : isGiftFinale
        ? t.inverseFinaleDoorTopic
        : isInverseDay
          ? t.inverseDoorTopic
          : t.trigDoorTopic;

    return (
      <button
        key={day}
        type="button"
        onClick={() => onOpenTask(task.id)}
        className={`advent-door group relative w-full min-h-[210px] text-left rounded-xl border p-4 sm:p-5 flex flex-col justify-between gap-3 overflow-hidden cursor-pointer ${
          isFull
            ? 'bg-[#f4fbf7] border-[#9fd2ba] hover:border-[#1b654d] shadow-[0_6px_18px_rgba(18,74,56,0.09)]'
            : isGiftHighlight
              ? 'bg-[#fdf8eb] border-[#dfc078] hover:border-[#b8862b] shadow-[0_6px_20px_rgba(184,134,43,0.12)]'
              : isSubmitted
                ? 'bg-[#fdfaf2] border-[#e2c480] hover:border-[#b8862b] shadow-[0_6px_18px_rgba(184,134,43,0.09)]'
                : 'bg-white border-[#c8ddef] hover:border-[#163759] shadow-[0_6px_20px_rgba(12,33,56,0.07)]'
        }`}
        aria-label={t.openDoorAria(day, task.title)}
      >
        {/* Top Row: Large Day Number + Festive Mark */}
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span
                className={`font-display text-3xl sm:text-4xl font-semibold leading-none tabular-nums ${
                  isFull
                    ? 'text-[#124a38]'
                    : isGiftHighlight || isSubmitted
                      ? 'text-[#9a6e1d]'
                      : 'text-[#0c2138]'
                }`}
              >
                {day}
              </span>
              <span className="text-xs font-medium text-[#46607a]">{t.monthAbbr}</span>
            </div>

            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                isFull
                  ? 'bg-[#124a38] text-white'
                  : isGiftHighlight || isSubmitted
                    ? 'bg-[#b8862b] text-white'
                    : 'bg-[#0c2138] text-[#e5c478]'
              }`}
              aria-hidden="true"
            >
              {isFull ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <GiftOrnament className="w-4 h-4" />
              )}
            </div>
          </div>

          <div className="space-y-1">
            <p
              className={`text-[11px] font-medium ${
                isGiftHighlight ? 'text-[#8a5d10]' : 'text-[#46607a]'
              }`}
            >
              {topicLabel}
            </p>
            <h3 className="text-sm sm:text-[15px] font-semibold text-[#0c2138] leading-snug group-hover:text-[#163759]">
              {task.title}
            </h3>
          </div>
        </div>

        {/* Bottom Status Row */}
        <div className="pt-3 border-t border-[#e6f0f8] flex items-center justify-between gap-2 text-xs">
          <span
            className={`font-medium font-mono-tabular ${
              isFull
                ? 'text-[#124a38]'
                : isGiftHighlight || isSubmitted
                  ? 'text-[#7a5410]'
                  : 'text-[#46607a]'
            }`}
          >
            {isSubmitted
              ? `${record.earnedPoints}/${task.maxPoints} ${t.ptsUnit}`
              : isWeek2Gift
                ? `+${task.maxPoints} ${t.ptsUnit}`
                : `${task.maxPoints} ${t.ptsUnit}`}
          </span>

          <span className="inline-flex items-center gap-1 font-semibold text-[#163759] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
            {isFull ? t.actionView : t.actionOpen}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>
    );
  }

  function renderFrozenDoor(day) {
    return (
      <div
        key={day}
        role="group"
        aria-disabled="true"
        aria-label={t.frozenDoorAria(day)}
        className="frozen-door relative w-full min-h-[210px] rounded-xl border border-[#b4d2ea] flex flex-col justify-between overflow-hidden select-none cursor-not-allowed"
      >
        <div className="absolute top-0 inset-x-0 z-10">
          <IcicleRim />
        </div>

        <div
          className="absolute -bottom-5 -right-5 text-[#7eb0d8]/25 pointer-events-none"
          aria-hidden="true"
        >
          <IceCrystalMark className="w-28 h-28" />
        </div>

        <div className="relative z-10 p-4 sm:p-5 pt-6 flex-1 flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-semibold leading-none tabular-nums text-[#537899]/80">
                {day}
              </span>
              <span className="text-xs font-medium text-[#6488a8]">{t.monthAbbr}</span>
            </div>

            <div
              className="w-9 h-9 rounded-lg bg-white/60 border border-[#b6d3ea] flex items-center justify-center text-[#557c9e] shrink-0"
              aria-hidden="true"
            >
              <Snowflake className="w-4 h-4" />
            </div>
          </div>

          <div className="my-auto py-2 text-center space-y-1">
            <Lock className="w-4 h-4 text-[#5f84a6] mx-auto" aria-hidden="true" />
            <p className="text-xs font-medium text-[#4a6f90]">{t.frozenCenterLabel}</p>
          </div>

          <div className="pt-2.5 border-t border-[#c4ddf0]/80 flex items-center justify-between text-[11px] text-[#5e82a3]">
            <span>{t.frozenBottomLeft}</span>
            <span>{t.frozenBottomRight}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Panoramic Winter Hero */}
      <section className="relative rounded-2xl overflow-hidden border border-[#b9d3e8] bg-[#0c2138] shadow-[0_14px_38px_rgba(12,33,56,0.16)]">
        <div className="relative min-h-[280px] sm:min-h-[320px] flex flex-col justify-between">
          {!heroImgFailed ? (
            <img
              src={winterHeroImg}
              alt={t.heroAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#0c2138] via-[#163759] to-[#124a38]"
              aria-hidden="true"
            />
          )}

          <div
            className="absolute inset-0 bg-gradient-to-r from-[#091829]/90 via-[#0c2138]/72 to-[#0c2138]/38"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <FestiveLightGarland />
          </div>

          <div className="relative z-10 px-6 sm:px-9 pb-7 sm:pb-9 pt-2 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#dbeaf7]">
              <span className="text-[#f2d68d] font-medium">{t.heroBadge}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{t.maxPointsFull(MAX_TOTAL_POINTS)}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-white leading-tight">
              {t.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-[#e3eef8] leading-relaxed max-w-2xl">
              {t.heroDescription}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              {completedCount < TASKS.length ? (
                <button
                  type="button"
                  onClick={() => onOpenTask(firstOpenTask.id)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#d4a548] hover:bg-[#c59538] text-[#0c2138] text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
                >
                  {completedCount === 0
                    ? t.openDoorCta(firstOpenTask.doorNumber)
                    : t.continueDayCta(firstOpenTask.doorNumber)}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#d4a548] hover:bg-[#c59538] text-[#0c2138] text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  {t.viewTotalResultsCta(totalScore, MAX_TOTAL_POINTS)}
                </button>
              )}

              <button
                type="button"
                onClick={onOpenResults}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/25 text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                {t.resultsOverviewBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Advent Calendar Grid Starting at Day 10 (Days 10–19 active, Days 20–24 frozen) */}
      <section aria-labelledby="calendar-grid-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#cde0ef]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#163759]">
              <PineTreeOrnament className="w-4 h-4 text-[#124a38]" />
              <span>{t.decemberDoorsLabel}</span>
            </div>
            <h2 id="calendar-grid-heading" className="mt-1 text-2xl font-semibold text-[#0c2138]">
              {t.calendarHeading}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#46607a]">{t.calendarHint}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {CALENDAR_DAYS.map((day) => {
            const task = tasksByDay.get(day);
            return task ? renderActiveDoor(day, task) : renderFrozenDoor(day);
          })}
        </div>
      </section>
    </div>
  );
}
