import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  AREAS,
  TASKS,
  localizeArea,
  localizeTask
} from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import GiftDayView from './GiftDayView';
import InverseFunctionsDay from './InverseFunctionsDay';
import {
  TrigBuilderView,
  TrigFreeInputView,
  TrigMultipleChoiceView
} from './TrigTaskViews';
import { IceCrystalMark, SeriesFormula } from './WinterBackdrop';

export default function TaskCard({
  task,
  submission,
  allSubmitted = {},
  lang = 'en',
  onSubmitTask,
  onBackToCalendar,
  onNavigateTask,
  onOpenResults,
  allCompleted
}) {
  const t = getTranslations(lang);
  const localizedTask = localizeTask(task, lang);

  const taskIndex = TASKS.findIndex((item) => item.id === task.id);
  const prevTask = taskIndex > 0 ? TASKS[taskIndex - 1] : null;
  const nextTask = taskIndex < TASKS.length - 1 ? TASKS[taskIndex + 1] : null;
  const areaMeta = localizeArea(AREAS[task.area], lang);
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;

  return (
    <article className="space-y-6">
      {/* Top Task Navigation Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCalendar}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-sm font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.backToCalendar}
        </button>

        <div className="flex items-center gap-2">
          {prevTask && (
            <button
              type="button"
              onClick={() => onNavigateTask(prevTask.id)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {t.dayLabel(prevTask.doorNumber)}
            </button>
          )}
          {nextTask && (
            <button
              type="button"
              onClick={() => onNavigateTask(nextTask.id)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
            >
              {t.dayLabel(nextTask.doorNumber)}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Task Container */}
      <div className="bg-white border border-[#cde0ef] rounded-2xl shadow-[0_10px_30px_rgba(12,33,56,0.07)] overflow-hidden">
        {/* Task Header Band (Preserves Exact Existing Winter Palette & Layout) */}
        <header className="bg-[#0c2138] text-white px-6 sm:px-8 py-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#c7ddf0]">
            <div className="flex flex-wrap items-center gap-2">
              <IceCrystalMark className="w-4 h-4 text-[#e5c478] shrink-0" />
              <span>{t.doorLabel(localizedTask.doorNumber)}</span>
              <span aria-hidden="true">·</span>
              <span>{areaMeta.shortTitle}</span>
            </div>
            <span className="font-mono-tabular font-semibold text-[#f2d68d]">
              {submission
                ? t.taskScoreResult(submission.earnedPoints, localizedTask.maxPoints)
                : t.taskScoreMax(localizedTask.maxPoints)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
            {t.dayLabel(localizedTask.doorNumber)} – {localizedTask.title}
          </h1>

          <p className="text-sm sm:text-[15px] text-[#dcebf8] leading-relaxed max-w-3xl">
            {localizedTask.prompt}
          </p>

          {/* Featured Function Equation Banner (Days 10 & 11) */}
          {localizedTask.type === 'trig-builder' && localizedTask.equationDisplay && (
            <div className="pt-1">
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-white/10 border border-white/18 px-5 py-4 max-w-full overflow-x-auto">
                <span className="text-xs font-medium text-[#e5c478] whitespace-nowrap">
                  {t.givenFunctionLabel}
                </span>
                <SeriesFormula seriesDisplay={localizedTask.equationDisplay} size="lg" tone="light" />
              </div>
            </div>
          )}
        </header>

        {/* Task-Type Interactive Content */}
        {localizedTask.type === 'trig-builder' && (
          <TrigBuilderView
            task={localizedTask}
            submission={submission}
            lang={lang}
            onSubmitTask={onSubmitTask}
          />
        )}

        {localizedTask.type === 'trig-mc' && (
          <TrigMultipleChoiceView
            task={localizedTask}
            submission={submission}
            lang={lang}
            onSubmitTask={onSubmitTask}
          />
        )}

        {localizedTask.type === 'trig-input' && (
          <TrigFreeInputView
            task={localizedTask}
            submission={submission}
            lang={lang}
            onSubmitTask={onSubmitTask}
          />
        )}

        {localizedTask.type === 'gift-day' && (
          <GiftDayView
            task={localizedTask}
            submission={submission}
            lang={lang}
            onSubmitTask={onSubmitTask}
          />
        )}

        {localizedTask.type === 'inverse-day' && (
          <InverseFunctionsDay
            task={localizedTask}
            submission={submission}
            allSubmitted={allSubmitted}
            lang={lang}
            onSubmitTask={onSubmitTask}
          />
        )}
      </div>

      {/* Bottom Day Navigation Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToCalendar}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-sm font-medium text-[#163759] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.backToAdventCalendar}
        </button>

        {allCompleted && isPerfect ? (
          <button
            type="button"
            onClick={onOpenResults}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#124a38] hover:bg-[#0e3b2c] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.toFinalEvaluation}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : nextTask ? (
          <button
            type="button"
            onClick={() => onNavigateTask(nextTask.id)}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.nextDayBtn(nextTask.doorNumber)}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenResults}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.toResultsOverview}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
