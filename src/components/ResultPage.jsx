import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Gift,
  RotateCcw
} from 'lucide-react';
import {
  AREAS,
  INVERSE_GIFT_BONUS_POINTS,
  MAX_TOTAL_POINTS,
  TASKS,
  computeScoreSummary,
  localizeTask
} from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import MathFormula from './MathFormula';
import winterResultImg from '../assets/images/winter_result_scene_1796409975682.jpg';

export default function ResultPage({
  submitted,
  totalScore,
  completedCount,
  scormConnected,
  lang = 'en',
  onOpenTask,
  onBackToCalendar,
  onResetLocal
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const t = getTranslations(lang);
  const isCompleted = completedCount >= TASKS.length;
  const scorePercent = Math.round((totalScore / MAX_TOTAL_POINTS) * 100);
  const summary = computeScoreSummary(submitted);
  const { areaAScore, areaBScore, giftUnlocked, giftBonusAwarded } = summary;

  function getPerformanceMessage() {
    if (!isCompleted) {
      return t.perfIncomplete(TASKS.length - completedCount);
    }
    if (totalScore >= 45) return t.perfHigh;
    if (totalScore >= 35) return t.perfGood;
    if (totalScore >= 25) return t.perfMedium;
    return t.perfBase;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCalendar}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-sm font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.backToAdventCalendar}
        </button>
      </div>

      {/* Hero Summary Card */}
      <section className="bg-white border border-[#cde0ef] rounded-2xl shadow-[0_12px_32px_rgba(12,33,56,0.08)] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-5 min-h-[220px] lg:min-h-[300px] bg-[#0c2138]">
            {!imgFailed ? (
              <img
                src={winterResultImg}
                alt={t.resultSceneAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full bg-gradient-to-br from-[#0c2138] via-[#163759] to-[#124a38]"
                aria-hidden="true"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#091829]/85 via-[#0c2138]/30 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
              <p className="text-xs text-[#f2d68d] font-medium">{t.heroTitle}</p>
              <p className="font-display text-2xl font-semibold">
                {isCompleted ? t.exerciseCompleted : t.interimStatus}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 text-[#124a38]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {t.statusAllCompleted}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#8a5d10]">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {t.statusInProgress(completedCount, TASKS.length)}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1 className="text-4xl sm:text-5xl font-semibold text-[#0c2138] font-mono-tabular">
                  {totalScore}{' '}
                  <span className="text-xl font-normal text-[#46607a]">
                    / {MAX_TOTAL_POINTS} {t.pointsWord}
                  </span>
                </h1>
                <span className="text-lg font-medium text-[#163759] font-mono-tabular">
                  ({scorePercent} %)
                </span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#324d69] leading-relaxed">
                {getPerformanceMessage()}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#e7f0f8]">
              <div className="rounded-xl bg-[#f5fafe] border border-[#dceaf5] p-4">
                <p className="text-xs font-medium text-[#46607a]">{t.areaASummaryTitle}</p>
                <p className="mt-1 text-2xl font-semibold text-[#0c2138] font-mono-tabular">
                  {areaAScore}{' '}
                  <span className="text-sm font-normal text-[#46607a]">
                    / {AREAS.A.maxPoints} {t.pointsWord}
                  </span>
                </p>
              </div>
              <div className="rounded-xl bg-[#f4faf7] border border-[#cde3d7] p-4">
                <p className="text-xs font-medium text-[#46607a]">{t.areaBSummaryTitle}</p>
                <p className="mt-1 text-2xl font-semibold text-[#124a38] font-mono-tabular">
                  {areaBScore}{' '}
                  <span className="text-sm font-normal text-[#46607a]">
                    / {AREAS.B.maxPoints} {t.pointsWord}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Days 10-19 Breakdown Table */}
      <section
        aria-labelledby="results-table-heading"
        className="bg-white border border-[#cde0ef] rounded-2xl shadow-[0_8px_24px_rgba(12,33,56,0.05)] overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-[#e4eff8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-[#b8862b]" aria-hidden="true" />
            <h2 id="results-table-heading" className="text-xl font-semibold text-[#0c2138]">
              {t.tableHeading}
            </h2>
          </div>
          <p className="text-xs font-mono-tabular text-[#46607a]">
            {t.tableTotalLabel(totalScore, MAX_TOTAL_POINTS)}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#f5fafe] border-b border-[#dceaf5] text-xs font-semibold text-[#46607a]">
                <th className="py-3.5 px-5">{t.colDay}</th>
                <th className="py-3.5 px-4">{t.colTopic}</th>
                <th className="py-3.5 px-4">{t.colSeries}</th>
                <th className="py-3.5 px-4">{t.colStatus}</th>
                <th className="py-3.5 px-4 text-right">{t.colPoints}</th>
                <th className="py-3.5 px-5 text-right">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebf3fa]">
              {TASKS.map((rawTask) => {
                const task = localizeTask(rawTask, lang);
                const record = submitted[task.id];
                const isTaskSubmitted = Boolean(record);

                return (
                  <tr key={task.id} className="hover:bg-[#f9fcff]">
                    <td className="py-3.5 px-5 font-mono-tabular font-semibold text-[#0c2138] whitespace-nowrap">
                      {t.dayLabel(task.doorNumber)}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#0c2138]">{task.title}</div>
                      <div className="text-xs text-[#46607a]">
                        {task.type === 'gift-day'
                          ? t.rowGiftCategory
                          : task.area === 'A'
                            ? t.rowTrigCategory
                            : t.rowInverseCategory}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-sm text-[#163759] whitespace-nowrap">
                      {task.equationDisplay &&
                      (task.type === 'trig-builder' || task.type === 'inverse-day') ? (
                        <MathFormula
                          tex={task.equationDisplay.tex}
                          ariaLabel={task.equationDisplay.plain}
                        />
                      ) : (
                        <span className="font-mono-tabular text-xs text-[#324d69]">
                          {task.equationDisplay?.plain || task.shortLabel}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {isTaskSubmitted ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#124a38]">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {task.type === 'gift-day' ? t.statusGiftClaimed : t.statusSubmitted}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46607a]">
                          <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {t.statusOpen}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular font-semibold text-[#0c2138] whitespace-nowrap">
                      {isTaskSubmitted ? record.earnedPoints : '–'} / {task.maxPoints}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onOpenTask(task.id)}
                        className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-xs font-semibold text-[#163759] cursor-pointer"
                      >
                        {!isTaskSubmitted
                          ? t.actionOpen
                          : record.earnedPoints === task.maxPoints
                            ? t.actionView
                            : t.actionRetry}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {/* One-Time +6 Gift Bonus Row for Mastering All Inverse Days (15–19) */}
              <tr className={giftUnlocked ? 'bg-[#fbf7ea]' : 'bg-[#fdfcf7]'}>
                <td className="py-3.5 px-5 font-semibold text-[#8a5d10] whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-[#b8862b]" aria-hidden="true" />
                    {t.giftRowDayLabel}
                  </span>
                </td>
                <td className="py-3.5 px-4" colSpan={2}>
                  <div className="font-medium text-[#0c2138]">{t.giftRowTitle}</div>
                  <div className="text-xs text-[#46607a]">
                    {t.giftRowSub(summary.masteredInverseCount, summary.totalInverseCount)}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  {giftUnlocked ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#124a38]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {t.statusGiftAwarded}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8a5d10]">
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {t.statusGiftPending}
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-right font-mono-tabular font-semibold text-[#8a5d10] whitespace-nowrap">
                  +{giftBonusAwarded} / {INVERSE_GIFT_BONUS_POINTS}
                </td>
                <td className="py-3.5 px-5" />
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-[#f3f8fd] border-t border-[#cde0ef] font-semibold text-[#0c2138]">
                <td className="py-4 px-5" colSpan={4}>
                  {t.totalRowLabel(completedCount, TASKS.length)}
                </td>
                <td className="py-4 px-4 text-right font-mono-tabular text-base whitespace-nowrap">
                  {totalScore} / {MAX_TOTAL_POINTS}
                </td>
                <td className="py-4 px-5" />
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Clean standalone Reset button (without explanatory text) */}
      {!scormConnected && completedCount > 0 && (
        <div className="flex justify-end">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-sm font-medium text-[#163759] shadow-xs cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t.resetBtn}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-sm font-medium text-[#163759] cursor-pointer whitespace-nowrap"
              >
                {t.cancelBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetLocal();
                  setConfirmReset(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-[#a61e22] hover:bg-[#8a181c] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                {t.confirmResetBtn}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
