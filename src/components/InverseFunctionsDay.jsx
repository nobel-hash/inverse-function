import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Gift,
  Lock,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import {
  INVERSE_GIFT_BONUS_POINTS,
  computeScoreSummary,
  evaluateInverseRegionChoice,
  evaluateStepOrder
} from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import DragDropSteps from './DragDropSteps';
import MathFormula from './MathFormula';
import MathGraph from './MathGraph';

const PI = Math.PI;

function getInverseGraphSpec(graphKey, activeRegion, showInverse, lang) {
  const t = getTranslations(lang);
  const curves = [];
  let asymptotes = null;

  const hasSelection = Boolean(activeRegion);
  const domain = activeRegion
    ? [
        activeRegion.leftUnbounded ? -20 : activeRegion.range[0],
        activeRegion.rightUnbounded ? 20 : activeRegion.range[1]
      ]
    : null;
  const activeColor = activeRegion ? activeRegion.color : '#0c2138';

  if (graphKey === 'linear') {
    const f = (x) => x + 4;
    const fInv = (x) => x - 4;
    curves.push({
      id: 'f-full',
      fn: f,
      color: hasSelection ? '#9dbad4' : '#0c2138',
      strokeWidth: hasSelection ? 1.8 : 2.8,
      dashed: hasSelection,
      label: t.fullFunctionLegend
    });
    if (hasSelection && domain) {
      curves.push({
        id: 'f-restricted',
        fn: f,
        domain,
        color: activeColor,
        strokeWidth: 3.4,
        label: `f(x) = x + 4 (${activeRegion.plain})`
      });
    }
    if (showInverse) {
      curves.push({
        id: 'f-inv',
        fn: fInv,
        color: '#124a38',
        strokeWidth: 3.2,
        label: 'f⁻¹(x) = x − 4'
      });
    }
  } else if (graphKey === 'quadratic') {
    const f = (x) => x * x - 1;
    const fInv = (x) => (x >= -1 ? Math.sqrt(x + 1) : NaN);
    curves.push({
      id: 'f-full',
      fn: f,
      color: hasSelection ? '#9dbad4' : '#0c2138',
      strokeWidth: hasSelection ? 1.8 : 2.8,
      dashed: hasSelection,
      label: t.fullFunctionLegend
    });
    if (hasSelection && domain) {
      curves.push({
        id: 'f-restricted',
        fn: f,
        domain,
        color: activeColor,
        strokeWidth: 3.4,
        label: `f(x) = x² − 1 (${activeRegion.plain})`
      });
    }
    if (showInverse) {
      curves.push({
        id: 'f-inv',
        fn: fInv,
        domain: [-1, 6],
        color: '#124a38',
        strokeWidth: 3.2,
        label: 'f⁻¹(x) = √(x + 1)'
      });
    }
  } else if (graphKey === 'cos') {
    const f = (x) => Math.cos(x);
    const fInv = (x) => (x >= -1 && x <= 1 ? Math.acos(x) : NaN);
    curves.push({
      id: 'f-full',
      fn: f,
      color: hasSelection ? '#9dbad4' : '#0c2138',
      strokeWidth: hasSelection ? 1.8 : 2.8,
      dashed: hasSelection,
      label: t.fullFunctionLegend
    });
    if (hasSelection && domain) {
      curves.push({
        id: 'f-restricted',
        fn: f,
        domain,
        color: activeColor,
        strokeWidth: 3.4,
        label: `f(x) = cos(x) (${activeRegion.plain})`
      });
    }
    if (showInverse) {
      curves.push({
        id: 'f-inv',
        fn: fInv,
        domain: [-1, 1],
        color: '#124a38',
        strokeWidth: 3.2,
        label: 'f⁻¹(x) = arccos(x)'
      });
    }
  } else if (graphKey === 'sin') {
    const f = (x) => Math.sin(x);
    const fInv = (x) => (x >= -1 && x <= 1 ? Math.asin(x) : NaN);
    curves.push({
      id: 'f-full',
      fn: f,
      color: hasSelection ? '#9dbad4' : '#0c2138',
      strokeWidth: hasSelection ? 1.8 : 2.8,
      dashed: hasSelection,
      label: t.fullFunctionLegend
    });
    if (hasSelection && domain) {
      curves.push({
        id: 'f-restricted',
        fn: f,
        domain,
        color: activeColor,
        strokeWidth: 3.4,
        label: `f(x) = sin(x) (${activeRegion.plain})`
      });
    }
    if (showInverse) {
      curves.push({
        id: 'f-inv',
        fn: fInv,
        domain: [-1, 1],
        color: '#124a38',
        strokeWidth: 3.2,
        label: 'f⁻¹(x) = arcsin(x)'
      });
    }
  } else if (graphKey === 'tan') {
    const f = (x) => Math.tan(x);
    const fInv = (x) => Math.atan(x);
    curves.push({
      id: 'f-full',
      fn: f,
      color: hasSelection ? '#9dbad4' : '#0c2138',
      strokeWidth: hasSelection ? 1.6 : 2.6,
      dashed: hasSelection,
      label: t.fullFunctionLegend
    });
    if (hasSelection && domain) {
      curves.push({
        id: 'f-restricted',
        fn: f,
        domain: [domain[0] + 0.015, domain[1] - 0.015],
        color: activeColor,
        strokeWidth: 3.4,
        label: `f(x) = tan(x) (${activeRegion.plain})`
      });
    }
    if (showInverse) {
      curves.push({
        id: 'f-inv',
        fn: fInv,
        color: '#124a38',
        strokeWidth: 3.2,
        label: 'f⁻¹(x) = arctan(x)'
      });
    }
    asymptotes = {
      vertical: [-PI / 2, PI / 2],
      horizontal: showInverse ? [-PI / 2, PI / 2] : []
    };
  }

  return { curves, asymptotes };
}

function FestiveGiftRewardBox({ unlocked }) {
  return (
    <svg
      viewBox="0 0 180 150"
      className="w-20 h-16 sm:w-24 sm:h-20 shrink-0 drop-shadow-[0_6px_14px_rgba(12,33,56,0.15)]"
      aria-hidden="true"
    >
      {unlocked && (
        <g>
          <circle cx="90" cy="64" r="44" fill="rgba(229, 196, 120, 0.30)" />
          <path d="M52 38 L55 30 L58 38 L66 41 L58 44 L55 52 L52 44 L44 41 Z" fill="#d4a548" />
          <path d="M124 30 L126 24 L128 30 L134 32 L128 34 L126 40 L124 34 L118 32 Z" fill="#d4a548" />
        </g>
      )}
      <rect x="40" y="72" width="100" height="66" rx="7" fill="#124a38" stroke="#0c2138" strokeWidth="2" />
      <rect x="81" y="72" width="18" height="66" fill="#d4a548" />
      <g
        transform={unlocked ? 'translate(14, -18) rotate(-14 90 68)' : 'translate(0, 0)'}
        style={{ transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <rect x="33" y="54" width="114" height="22" rx="5" fill="#0c2138" stroke="#e5c478" strokeWidth="1.6" />
        <rect x="81" y="54" width="18" height="22" fill="#d4a548" />
        <path d="M90 54 C74 32, 52 36, 57 49 C61 57, 79 56, 90 54 Z" fill="#d4a548" stroke="#b8862b" strokeWidth="1.4" />
        <path d="M90 54 C106 32, 128 36, 123 49 C119 57, 101 56, 90 54 Z" fill="#e5c478" stroke="#b8862b" strokeWidth="1.4" />
        <circle cx="90" cy="52" r="6.5" fill="#f2d68d" stroke="#b8862b" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

function buildInitialState(inv, submission) {
  const saved = submission?.answers || null;
  const alreadyVerified = Boolean(submission?.breakdown?.intervalOk);
  const savedRegionId =
    saved?.selectedRegionId && inv.candidateRegions.some((r) => r.id === saved.selectedRegionId)
      ? saved.selectedRegionId
      : alreadyVerified
        ? inv.correctRegionId
        : '';

  return {
    selectedRegionId: savedRegionId,
    monotonicity: saved?.monotonicity || (alreadyVerified ? inv.correctMonotonicity : ''),
    regionVerified: alreadyVerified,
    regionFeedback: null,
    domainId: saved?.domainId || '',
    rangeId: saved?.rangeId || '',
    stepOrder:
      Array.isArray(saved?.stepOrder) && saved.stepOrder.length === inv.steps.length
        ? [...saved.stepOrder]
        : [...inv.initialOrder]
  };
}

export default function InverseFunctionsDay({
  task,
  submission,
  allSubmitted = {},
  lang,
  onSubmitTask
}) {
  const t = getTranslations(lang);
  const inv = task.inverseConfig;

  const [state, setState] = useState(() => buildInitialState(inv, submission));
  const [isRetrying, setIsRetrying] = useState(false);
  // Inverse function is strictly hidden at the start and only unlockable once ALL steps are solved correctly!
  const [showInverseCurve, setShowInverseCurve] = useState(false);

  useEffect(() => {
    setState(buildInitialState(inv, submission));
    setIsRetrying(false);
    setShowInverseCurve(false);
  }, [task.id]);

  const isLockedView = Boolean(submission) && !isRetrying;
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;
  const canShowInverse = isPerfect;
  const effectiveShowInverse = canShowInverse && showInverseCurve;

  const scoreSummary = computeScoreSummary(allSubmitted);

  const selectedRegion = useMemo(
    () => inv.candidateRegions.find((r) => r.id === state.selectedRegionId) || null,
    [inv.candidateRegions, state.selectedRegionId]
  );

  const correctRegion = useMemo(
    () => inv.candidateRegions.find((r) => r.id === inv.correctRegionId) || inv.candidateRegions[0],
    [inv.candidateRegions, inv.correctRegionId]
  );

  // Before Step 1 is verified, show all 3 color-coded candidate regions on the graph.
  // Once Step 1 is verified, highlight only the verified correct region cleanly!
  const displayedRegions = useMemo(
    () => (state.regionVerified ? [correctRegion] : inv.candidateRegions),
    [state.regionVerified, correctRegion, inv.candidateRegions]
  );

  const activeCurveRegion = state.regionVerified ? correctRegion : selectedRegion;

  const graphSpec = useMemo(
    () => getInverseGraphSpec(inv.graphKey, activeCurveRegion, effectiveShowInverse, lang),
    [inv.graphKey, activeCurveRegion, effectiveShowInverse, lang]
  );

  function handleSelectRegion(regionId) {
    if (state.regionVerified || isLockedView) return;
    setState((prev) => ({
      ...prev,
      selectedRegionId: regionId,
      regionFeedback: null
    }));
  }

  function handleSelectMonotonicity(dir) {
    if (state.regionVerified || isLockedView) return;
    setState((prev) => ({
      ...prev,
      monotonicity: dir,
      regionFeedback: null
    }));
  }

  function handleVerifyRegion() {
    if (state.regionVerified || isLockedView) return;
    const evalRes = evaluateInverseRegionChoice(inv, state.selectedRegionId, state.monotonicity);
    if (evalRes.ok) {
      setState((prev) => ({
        ...prev,
        regionVerified: true,
        regionFeedback: { ok: true, reason: 'ok' }
      }));
      return;
    }
    setState((prev) => ({
      ...prev,
      regionVerified: false,
      regionFeedback: { ok: false, reason: evalRes.reason }
    }));
  }

  function updateField(patch) {
    if (isLockedView || !state.regionVerified) return;
    setState((prev) => ({ ...prev, ...patch }));
  }

  function handleCheckInversion(event) {
    event.preventDefault();
    if (isLockedView || !state.regionVerified) return;

    const regionEval = evaluateInverseRegionChoice(inv, state.selectedRegionId, state.monotonicity);
    const domainRangeOk =
      state.domainId === inv.correctDomainId &&
      state.rangeId === inv.correctRangeId;

    const correctOrder = inv.steps.map((s) => s.id);
    const orderEval = evaluateStepOrder(state.stepOrder, correctOrder, 2);

    const earnedPoints =
      (regionEval.ok ? 1 : 0) + (domainRangeOk ? 1 : 0) + orderEval.earned;
    const solvedAll = earnedPoints === task.maxPoints;

    onSubmitTask(task.id, {
      earnedPoints,
      maxPoints: task.maxPoints,
      isExact: solvedAll,
      breakdown: {
        intervalOk: regionEval.ok,
        intervalReason: regionEval.reason,
        domainRangeOk,
        stepsExact: orderEval.isExact
      },
      answers: {
        selectedRegionId: state.selectedRegionId,
        monotonicity: state.monotonicity,
        domainId: state.domainId,
        rangeId: state.rangeId,
        stepOrder: [...state.stepOrder]
      }
    });
    setIsRetrying(false);
  }

  // Resolve localized feedback message dynamically when language toggles
  const regionFeedbackMessage = useMemo(() => {
    if (state.regionVerified) {
      return correctRegion?.feedback || '';
    }
    if (!state.regionFeedback) return null;
    if (state.regionFeedback.reason === 'missing') return t.invSelectRegionMissing;
    if (state.regionFeedback.reason === 'missing-direction') return t.invSelectDirectionMissing;
    if (state.regionFeedback.reason === 'wrong-direction') return t.invWrongDirectionHint;
    if (state.regionFeedback.reason === 'wrong-region') {
      return selectedRegion?.feedback || t.invSelectRegionMissing;
    }
    return null;
  }, [state.regionVerified, state.regionFeedback, correctRegion, selectedRegion, t]);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      {/* Compact Inverse Functions Milestone Gift Banner (Days 14–18 -> One-Time +6 Gift Points) */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 ${
          scoreSummary.giftUnlocked
            ? 'bg-gradient-to-r from-[#fbf5e7] via-[#f4fbf7] to-[#eef7f3] border-[#d4a548] shadow-[0_8px_22px_rgba(184,134,43,0.14)]'
            : 'bg-[#fdfaf2] border-[#e5c478]'
        }`}
      >
        <FestiveGiftRewardBox unlocked={scoreSummary.giftUnlocked} />
        <div className="flex-1 text-center sm:text-left space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8a5d10]">
            {scoreSummary.giftUnlocked ? (
              <Sparkles className="w-4 h-4 text-[#b8862b]" aria-hidden="true" />
            ) : (
              <Gift className="w-4 h-4 text-[#b8862b]" aria-hidden="true" />
            )}
            <span>
              {scoreSummary.giftUnlocked ? t.invGiftUnlockedBadge : t.invGiftLockedBadge}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-[#0c2138]">
            {scoreSummary.giftUnlocked ? t.invGiftUnlockedTitle : t.invGiftLockedTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#324d69] leading-relaxed">
            {scoreSummary.giftUnlocked
              ? t.invGiftUnlockedBody
              : t.invGiftLockedBody(
                  scoreSummary.masteredInverseCount,
                  scoreSummary.totalInverseCount
                )}
          </p>
        </div>
        <div className="text-center sm:text-right shrink-0">
          <p className="text-xs text-[#46607a]">{t.invMilestoneProgressLabel}</p>
          <p className="font-mono-tabular text-lg font-semibold text-[#0c2138]">
            {scoreSummary.masteredInverseCount} / {scoreSummary.totalInverseCount}
          </p>
          <p className="text-[11px] font-mono-tabular text-[#8a5d10]">
            {scoreSummary.giftUnlocked
              ? `+${INVERSE_GIFT_BONUS_POINTS}/${INVERSE_GIFT_BONUS_POINTS}`
              : `+0/${INVERSE_GIFT_BONUS_POINTS}`}{' '}
            {t.giftPtsShort}
          </p>
        </div>
      </div>

      {/* Prominent Interactive Graph Panel */}
      <div className="rounded-2xl border border-[#cde0ef] bg-[#fafdff] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#e4eff8]">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#8a5d10]">{inv.name}</p>
            <div className="text-lg sm:text-xl text-[#0c2138]">
              <MathFormula tex={inv.fnTex} />
            </div>
          </div>

          {/* Inverse Function Reveal Control — strictly unlocked ONLY once everything is solved correctly */}
          {canShowInverse ? (
            <button
              type="button"
              onClick={() => setShowInverseCurve((prev) => !prev)}
              aria-pressed={effectiveShowInverse}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer self-start sm:self-center whitespace-nowrap ${
                effectiveShowInverse
                  ? 'bg-[#124a38] hover:bg-[#0e3b2c] text-white shadow-sm'
                  : 'bg-[#eef7f3] hover:bg-[#ddf0e6] text-[#124a38] border border-[#8ec4ab]'
              }`}
            >
              {effectiveShowInverse ? (
                <>
                  <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.hideInverseGraphBtn}</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.revealInverseGraphBtn}</span>
                </>
              )}
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#f2f7fc] border border-[#d6e6f4] px-3 py-2 text-xs text-[#46607a] self-start sm:self-center">
              <Lock className="w-3.5 h-3.5 text-[#5c7894] shrink-0" aria-hidden="true" />
              <span>{t.inverseGraphLockedNote}</span>
            </div>
          )}
        </div>

        {/* Dynamic Graph: Initially ONLY original f(x) + 3 color-coded clickable regions; inverse & y=x unlock after 4/4 */}
        <MathGraph
          xMin={inv.graphRange.xMin}
          xMax={inv.graphRange.xMax}
          yMin={inv.graphRange.yMin}
          yMax={inv.graphRange.yMax}
          trigTicks={inv.graphRange.trigTicks}
          curves={graphSpec.curves}
          coloredRegions={displayedRegions}
          selectedRegionId={state.regionVerified ? correctRegion.id : state.selectedRegionId}
          onSelectRegion={handleSelectRegion}
          regionsInteractive={!state.regionVerified && !isLockedView}
          showMirrorLine={effectiveShowInverse}
          asymptotes={graphSpec.asymptotes}
          aspectRatio="square"
          title={
            effectiveShowInverse
              ? t.inverseGraphTitleRevealed(inv.name)
              : t.inverseGraphTitleOriginal(inv.name)
          }
          lang={lang}
        />

        {effectiveShowInverse && (
          <div className="rounded-xl bg-[#eef7f3] border border-[#a8d5c0] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#124a38]">
            <span className="font-medium">{t.inverseRevealedNote}</span>
            <MathFormula tex={inv.invTex} />
          </div>
        )}
      </div>

      {/* PHASE 1 (ALWAYS ACTIVE UNTIL VERIFIED): Select the ONE Valid Color-Coded Region */}
      <section
        className={`rounded-xl border p-5 space-y-4 transition-colors ${
          state.regionVerified
            ? 'bg-[#f4fbf7] border-[#a8d5c0]'
            : 'bg-white border-[#cde0ef]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-[#0c2138]">{t.invStep1RegionsTitle}</h3>
            {state.regionVerified && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#eef7f3] border border-[#a8d5c0] px-2 py-0.5 text-xs font-semibold text-[#124a38]">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                {t.invRegionVerifiedBadge}
              </span>
            )}
          </div>
          <span className="text-xs font-mono-tabular text-[#46607a]">1 {t.ptsUnit}</span>
        </div>

        <p className="text-xs sm:text-sm text-[#46607a]">{t.invStep1RegionsDesc}</p>

        {/* 3 Distinct Color-Coded Region Cards (Synced with the Graph Tracks) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {inv.candidateRegions.map((reg) => {
            const isSelected = state.selectedRegionId === reg.id;
            const isVerifiedCorrect = state.regionVerified && reg.id === inv.correctRegionId;
            return (
              <button
                key={reg.id}
                type="button"
                disabled={state.regionVerified || isLockedView}
                onClick={() => handleSelectRegion(reg.id)}
                className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer disabled:cursor-default ${
                  isVerifiedCorrect
                    ? 'bg-white border-[#124a38] ring-2 ring-[#124a38]/25 shadow-xs'
                    : isSelected
                      ? 'bg-[#f5fafe] shadow-xs'
                      : state.regionVerified
                        ? 'bg-white/60 border-[#dceaf5] opacity-55'
                        : 'bg-white border-[#cde0ef] hover:border-[#7da6ca]'
                }`}
                style={
                  isSelected && !isVerifiedCorrect
                    ? {
                        borderColor: reg.color,
                        boxShadow: `0 0 0 2px ${reg.color}28`
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-bold text-white"
                    style={{ backgroundColor: reg.color }}
                  >
                    <span>{reg.tag}</span>
                    <span>·</span>
                    <span>{reg.colorName}</span>
                  </span>
                  {isVerifiedCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-[#124a38]" aria-hidden="true" />
                  )}
                </div>
                <div className="text-sm sm:text-base text-[#0c2138] overflow-x-auto">
                  <MathFormula tex={reg.tex} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Monotonicity Direction Selection */}
        <div className="pt-1 space-y-2">
          <p className="text-xs font-medium text-[#324d69]">{t.invMonotonicityTypeLabel}</p>
          <div className="flex flex-wrap gap-2.5">
            {['increasing', 'decreasing'].map((dir) => {
              const selected = state.monotonicity === dir;
              return (
                <button
                  key={dir}
                  type="button"
                  disabled={state.regionVerified || isLockedView}
                  onClick={() => handleSelectMonotonicity(dir)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg border text-xs sm:text-sm font-medium cursor-pointer disabled:cursor-default ${
                    selected
                      ? 'bg-[#0c2138] text-white border-[#0c2138]'
                      : 'bg-white text-[#163759] border-[#cde0ef] hover:bg-[#f2f8fd] disabled:opacity-55'
                  }`}
                >
                  {dir === 'increasing' ? t.strictlyIncreasing : t.strictlyDecreasing}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 1 Verification Action Button (Visible while Step 1 is not yet verified) */}
        {!state.regionVerified && !isLockedView && (
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#46607a]">{t.invStep1GateHelper}</p>
            <button
              type="button"
              onClick={handleVerifyRegion}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              {t.invCheckRegionBtn}
            </button>
          </div>
        )}

        {/* Step 1 Feedback Banner */}
        {regionFeedbackMessage && (
          <div
            className={`rounded-lg border p-3.5 text-xs sm:text-sm flex items-start gap-2 ${
              state.regionVerified
                ? 'bg-[#eef7f3] border-[#a8d5c0] text-[#124a38]'
                : 'bg-[#fdf4f4] border-[#ecc3c5] text-[#8e1f23]'
            }`}
          >
            {state.regionVerified ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p>{regionFeedbackMessage}</p>
          </div>
        )}
      </section>

      {/* PHASE 2 (GATED): Steps 2 & 3 unlock ONLY after Step 1 is verified as correct */}
      {!state.regionVerified ? (
        <div className="rounded-xl border border-dashed border-[#b9d2e7] bg-[#f4f9fd] p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-white border border-[#cde0ef] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-[#46607a]" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-semibold text-[#0c2138]">
              {t.invStepsLockedTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#46607a] leading-relaxed">
              {t.invStepsLockedDesc}
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleCheckInversion} className="space-y-6">
          {/* STEP 2: Restricted Domain D(f) and Range W(f) */}
          <section className="rounded-xl border border-[#cde0ef] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#0c2138]">{t.invStep2Title}</h3>
              <span className="text-xs font-mono-tabular text-[#46607a]">1 {t.ptsUnit}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#46607a]">{t.invStep2Desc}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#163759]">{t.invSelectDomain}</p>
                <div className="space-y-2">
                  {inv.domainOptions.map((opt) => {
                    const selected = state.domainId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isLockedView}
                        onClick={() => updateField({ domainId: opt.id })}
                        className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border text-left cursor-pointer disabled:cursor-default ${
                          selected
                            ? 'bg-[#f1f8fe] border-[#0c2138] ring-1 ring-[#0c2138] text-[#0c2138]'
                            : 'bg-white border-[#cde0ef] hover:border-[#163759] text-[#163759]'
                        }`}
                      >
                        <MathFormula tex={opt.tex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#163759]">{t.invSelectRange}</p>
                <div className="space-y-2">
                  {inv.rangeOptions.map((opt) => {
                    const selected = state.rangeId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isLockedView}
                        onClick={() => updateField({ rangeId: opt.id })}
                        className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border text-left cursor-pointer disabled:cursor-default ${
                          selected
                            ? 'bg-[#f1f8fe] border-[#0c2138] ring-1 ring-[#0c2138] text-[#0c2138]'
                            : 'bg-white border-[#cde0ef] hover:border-[#163759] text-[#163759]'
                        }`}
                      >
                        <MathFormula tex={opt.tex} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {isLockedView && submission && (
              <div
                className={`rounded-lg border p-3 text-xs sm:text-sm flex items-start gap-2 ${
                  submission.breakdown?.domainRangeOk
                    ? 'bg-[#eef7f3] border-[#a8d5c0] text-[#124a38]'
                    : 'bg-[#fdf4f4] border-[#ecc3c5] text-[#8e1f23]'
                }`}
              >
                {submission.breakdown?.domainRangeOk ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p>{submission.breakdown?.domainRangeOk ? t.invStep2Success : t.invStep2Error}</p>
              </div>
            )}
          </section>

          {/* STEP 3: Sortable Calculation Cards */}
          <section className="rounded-xl border border-[#cde0ef] bg-white p-5 space-y-4">
            <DragDropSteps
              steps={inv.steps}
              order={state.stepOrder}
              onOrderChange={(nextOrder) => updateField({ stepOrder: nextOrder })}
              orderHint={inv.orderHint}
              readOnly={isLockedView}
              lang={lang}
              title={t.invStep3Title}
              instruction={t.stepsSectionInstruction}
              initialOrder={inv.initialOrder}
            />
          </section>

          {/* Submit / Evaluation Result Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            {!isLockedView ? (
              <>
                <p className="text-xs sm:text-sm text-[#46607a]">{t.invDaySubmitHelper}</p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {t.checkSolutionBtn}
                </button>
              </>
            ) : (
              <div
                className={`w-full rounded-xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${
                  isPerfect
                    ? 'bg-[#eef7f3] border-[#a8d5c0]'
                    : 'bg-[#fdf4f4] border-[#ecc3c5]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {isPerfect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#124a38] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#a61e22] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5">
                    <p className="text-sm sm:text-base font-semibold text-[#0c2138]">
                      {t.invDayScoreSummary(submission.earnedPoints, task.maxPoints)}
                    </p>
                    <p className={`text-xs sm:text-sm ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                      {isPerfect ? t.invDayAllCorrectUnlockHint : t.invDayRetryHint}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isPerfect && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowInverseCurve((prev) => !prev);
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#124a38] hover:bg-[#0e3b2c] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      {effectiveShowInverse ? (
                        <>
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                          {t.hideInverseGraphBtn}
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4" aria-hidden="true" />
                          {t.revealInverseGraphBtn}
                        </>
                      )}
                    </button>
                  )}

                  {!isPerfect && (
                    <button
                      type="button"
                      onClick={() => setIsRetrying(true)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      {t.retryTaskBtn}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
