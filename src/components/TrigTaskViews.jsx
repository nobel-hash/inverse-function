import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Minus,
  Plus,
  RotateCcw,
  Send,
  Sliders
} from 'lucide-react';
import { getTranslations } from '../i18n/translations';
import {
  areFunctionsEquivalent,
  compileMathExpression,
  diagnoseTrigFunction
} from '../utils/mathEvaluator';
import MathFormula from './MathFormula';
import MathGraph from './MathGraph';

const PI = Math.PI;

function evalTrigParams(params, x) {
  const { fnType, a, b, c, d } = params;
  return fnType === 'cos'
    ? a * Math.cos(b * (x - c)) + d
    : a * Math.sin(b * (x - c)) + d;
}

function formatCleanDecimal(val) {
  const rounded = Math.round(val * 100) / 100;
  if (Math.abs(rounded) < 1e-6) return '0';
  return String(Number(rounded.toFixed(2))).replace('-', '−');
}

function formatCleanDecimalTex(val) {
  const rounded = Math.round(val * 100) / 100;
  if (Math.abs(rounded) < 1e-6) return '0';
  return String(Number(rounded.toFixed(2)));
}

function formatPiMultipleTex(val) {
  const exactQuarters = val / (PI / 4);
  const nearestQ = Math.round(exactQuarters);
  if (Math.abs(exactQuarters - nearestQ) <= 0.04) {
    if (nearestQ === 0) return '0';
    const sign = nearestQ < 0 ? '-' : '';
    const absQ = Math.abs(nearestQ);
    if (absQ % 4 === 0) {
      const k = absQ / 4;
      return `${sign}${k === 1 ? '' : k}\\pi`;
    }
    if (absQ % 2 === 0) {
      const k = absQ / 2;
      return `${sign}\\frac{${k === 1 ? '' : k}\\pi}{2}`;
    }
    return `${sign}\\frac{${absQ === 1 ? '' : absQ}\\pi}{4}`;
  }
  return formatCleanDecimalTex(val);
}

function formatPiMultiplePlain(val) {
  const exactQuarters = val / (PI / 4);
  const nearestQ = Math.round(exactQuarters);
  if (Math.abs(exactQuarters - nearestQ) <= 0.04) {
    if (nearestQ === 0) return '0';
    const sign = nearestQ < 0 ? '−' : '';
    const absQ = Math.abs(nearestQ);
    if (absQ % 4 === 0) {
      const k = absQ / 4;
      return `${sign}${k === 1 ? '' : k}π`;
    }
    if (absQ % 2 === 0) {
      const k = absQ / 2;
      return `${sign}${k === 1 ? '' : k}π/2`;
    }
    return `${sign}${absQ === 1 ? '' : absQ}π/4`;
  }
  return formatCleanDecimal(val);
}

function formatPeriodLabel(b) {
  const absB = Math.abs(b);
  if (Math.abs(absB - 0.5) < 0.015) return '4π';
  if (Math.abs(absB - 1) < 0.015) return '2π';
  if (Math.abs(absB - 1.5) < 0.015) return '4π/3';
  if (Math.abs(absB - 2) < 0.015) return 'π';
  if (Math.abs(absB - 2.5) < 0.015) return '4π/5';
  if (Math.abs(absB - 3) < 0.015) return '2π/3';
  return `${(2 / absB).toFixed(2)}π`;
}

function magneticSnapInteger(val, min, max, intRadius = 0.18, halfRadius = 0.06) {
  const clamped = Math.max(min, Math.min(max, val));
  const nearestInt = Math.round(clamped);
  if (Math.abs(clamped - nearestInt) <= intRadius && nearestInt >= min && nearestInt <= max) {
    return nearestInt;
  }
  const nearestHalf = Math.round(clamped * 2) / 2;
  if (Math.abs(clamped - nearestHalf) <= halfRadius && nearestHalf >= min && nearestHalf <= max) {
    return nearestHalf;
  }
  return Math.round(clamped * 100) / 100;
}

function magneticSnapPi(val, majorRadius = 0.18, quarterRadius = 0.06) {
  const clamped = Math.max(-PI, Math.min(PI, val));
  // Primary magnetic detents at -π, -π/2, 0, π/2, π
  const nearestHalfPi = Math.round(clamped / (PI / 2)) * (PI / 2);
  if (Math.abs(clamped - nearestHalfPi) <= majorRadius) {
    return Math.max(-PI, Math.min(PI, nearestHalfPi));
  }
  const nearestQuarterPi = Math.round(clamped / (PI / 4)) * (PI / 4);
  if (Math.abs(clamped - nearestQuarterPi) <= quarterRadius) {
    return Math.max(-PI, Math.min(PI, nearestQuarterPi));
  }
  return Math.round(clamped * 1000) / 1000;
}

function softSnapHalf(val, min, max) {
  return magneticSnapInteger(val, min, max, 0.24, 0.1);
}

function softSnapPiQuarter(val) {
  return magneticSnapPi(val, 0.24, 0.12);
}

function sliderPercent(value, min, max) {
  return `${Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100)).toFixed(2)}%`;
}

function buildLiveTrigTex(fnType, a, b, c, d) {
  const fnName = fnType === 'cos' ? '\\cos' : '\\sin';
  const aClean = Math.round(a * 100) / 100;
  const bClean = Math.round(b * 100) / 100;
  const dClean = Math.round(d * 100) / 100;

  const aStr =
    Math.abs(aClean - 1) < 1e-4
      ? ''
      : Math.abs(aClean + 1) < 1e-4
        ? '-'
        : `${formatCleanDecimalTex(aClean)} \\cdot `;
  const bStr =
    Math.abs(bClean - 1) < 1e-4
      ? ''
      : Math.abs(bClean - 0.5) < 1e-4
        ? '\\frac{1}{2}'
        : `${formatCleanDecimalTex(bClean)}`;

  let innerArg;
  if (Math.abs(c) < 0.02) {
    innerArg = Math.abs(bClean - 1) < 1e-4 ? 'x' : `${bStr}x`;
  } else {
    const absTex = formatPiMultipleTex(Math.abs(c));
    const signStr = c > 0 ? '-' : '+';
    innerArg =
      Math.abs(bClean - 1) < 1e-4
        ? `x ${signStr} ${absTex}`
        : `${bStr}\\left(x ${signStr} ${absTex}\\right)`;
  }
  const dStr =
    Math.abs(dClean) < 1e-4
      ? ''
      : dClean > 0
        ? ` + ${formatCleanDecimalTex(dClean)}`
        : ` - ${formatCleanDecimalTex(Math.abs(dClean))}`;
  return `g(x) = ${aStr}${fnName}\\!\\left(${innerArg}\\right)${dStr}`;
}

// ===========================================================================
// DAYS 10 & 11: INTERACTIVE TRIG GRAPH BUILDER (SIN / COS)
// ===========================================================================
export function TrigBuilderView({ task, submission, lang, onSubmitTask }) {
  const t = getTranslations(lang);
  const savedParams = submission?.answers?.params;

  const [params, setParams] = useState(() =>
    savedParams
      ? { ...savedParams }
      : { ...task.initialParams }
  );
  const [showSinReference, setShowSinReference] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    setParams(savedParams ? { ...savedParams } : { ...task.initialParams });
    setIsRetrying(false);
    setShowSinReference(false);
  }, [task.id]);

  const showResultView = Boolean(submission) && !isRetrying;
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;

  const studentFn = useMemo(
    () => (x) => evalTrigParams({ fnType: task.fnType, ...params }, x),
    [task.fnType, params]
  );

  const targetFn = useMemo(
    () => (x) => evalTrigParams(task.targetParams, x),
    [task.targetParams]
  );

  const curves = useMemo(() => {
    const list = [];
    if (task.fnType === 'cos' && showSinReference) {
      list.push({
        id: 'ref-sin',
        fn: (x) => Math.sin(x),
        color: '#88a7c4',
        strokeWidth: 1.6,
        dashed: true,
        opacity: 0.8,
        label: 'sin(x)'
      });
    }
    list.push({
      id: 'student-graph',
      fn: studentFn,
      color: showResultView && isPerfect ? '#124a38' : '#0c2138',
      strokeWidth: 3,
      label: t.yourGraphLabel
    });
    return list;
  }, [task.fnType, showSinReference, studentFn, showResultView, isPerfect, t.yourGraphLabel]);

  const anchors = useMemo(() => {
    const disabled = showResultView;
    const shiftX = params.c;
    const shiftY = params.d;

    // Amplitude anchor sits at the primary crest/peak of sin or cos
    const ampX = task.fnType === 'cos' ? params.c : params.c + PI / (2 * Math.max(0.5, params.b));
    const ampY = params.d + params.a;

    // Period anchor sits one half-period from the shift anchor along the midline (flipping left if near right edge)
    const halfPeriod = PI / Math.max(0.5, params.b);
    const useLeftSide = params.c + halfPeriod > 2 * PI - 0.25;
    const periodX = useLeftSide ? params.c - halfPeriod : params.c + halfPeriod;
    const periodY = params.d;

    return [
      {
        id: 'shift',
        x: shiftX,
        y: shiftY,
        color: '#1d5fa7',
        label: 'c, d',
        title: t.anchorShiftTitle,
        legend: t.anchorShiftLegend,
        cursor: 'move',
        disabled,
        onDrag: (mx, my) => {
          setParams((prev) => ({
            ...prev,
            c: magneticSnapPi(mx),
            d: magneticSnapInteger(my, -3, 3)
          }));
        },
        onDragEnd: () => {
          setParams((prev) => ({
            ...prev,
            c: softSnapPiQuarter(prev.c),
            d: softSnapHalf(prev.d, -3, 3)
          }));
        }
      },
      {
        id: 'amplitude',
        x: ampX,
        y: ampY,
        color: '#b8862b',
        label: 'a',
        title: t.anchorAmpTitle,
        legend: t.anchorAmpLegend,
        guideTo: { x: ampX, y: params.d },
        cursor: 'ns-resize',
        disabled,
        onDrag: (_mx, my) => {
          const snappedA = magneticSnapInteger(my - params.d, -3, 3);
          setParams((prev) => ({ ...prev, a: snappedA }));
        },
        onDragEnd: () => {
          setParams((prev) => ({ ...prev, a: softSnapHalf(prev.a, -3, 3) }));
        }
      },
      {
        id: 'period',
        x: periodX,
        y: periodY,
        color: '#124a38',
        label: 'b, T',
        title: t.anchorPeriodTitle,
        legend: t.anchorPeriodLegend,
        guideTo: { x: shiftX, y: shiftY },
        cursor: 'ew-resize',
        disabled,
        onDrag: (mx) => {
          const dist = useLeftSide ? params.c - mx : mx - params.c;
          if (dist < 0.35) return;
          const rawB = PI / dist;
          const snappedB = magneticSnapInteger(rawB, 0.5, 3);
          setParams((prev) => ({ ...prev, b: snappedB }));
        },
        onDragEnd: () => {
          setParams((prev) => ({ ...prev, b: softSnapHalf(prev.b, 0.5, 3) }));
        }
      }
    ];
  }, [params, task.fnType, showResultView, t]);

  function updateParam(key, nextVal) {
    if (showResultView) return;
    setParams((prev) => ({ ...prev, [key]: nextVal }));
  }

  function slideParam(key, rawVal, min, max) {
    if (showResultView) return;
    const snapped =
      key === 'c'
        ? magneticSnapPi(rawVal)
        : magneticSnapInteger(rawVal, min, max);
    setParams((prev) => ({ ...prev, [key]: snapped }));
  }

  function releaseSnapParam(key, min, max) {
    if (showResultView) return;
    setParams((prev) => ({
      ...prev,
      [key]: key === 'c' ? softSnapPiQuarter(prev.c) : softSnapHalf(prev[key], min, max)
    }));
  }

  function stepParam(key, delta, min, max) {
    if (showResultView) return;
    setParams((prev) => {
      const base = Math.round(prev[key] * 2) / 2;
      const next = Math.max(min, Math.min(max, Math.round((base + delta) * 100) / 100));
      return { ...prev, [key]: next };
    });
  }

  function stepShiftC(deltaQuarters) {
    if (showResultView) return;
    setParams((prev) => {
      const nearestQ = Math.round(prev.c / (PI / 4));
      const nextQ = Math.max(-4, Math.min(4, nearestQ + deltaQuarters));
      return { ...prev, c: nextQ * (PI / 4) };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (showResultView) return;

    const eq = areFunctionsEquivalent(studentFn, targetFn, 0.03);
    const tp = task.targetParams;

    // Parameter-level diagnostics & transparent partial credit
    const issues = [];
    let matchedCount = 0;

    if (Math.abs(Math.abs(params.a) - Math.abs(tp.a)) <= 0.05) {
      matchedCount += 1;
    } else {
      issues.push('amplitude');
    }

    if (Math.abs(params.b - tp.b) <= 0.05) {
      matchedCount += 1;
    } else {
      issues.push('period');
    }

    if (Math.abs(params.d - tp.d) <= 0.05) {
      matchedCount += 1;
    } else {
      issues.push('yShift');
    }

    // Horizontal shift (modulo period when b matches)
    const period = (2 * PI) / Math.abs(tp.b);
    const rawDiff = ((params.c - tp.c) % period + period) % period;
    const shiftMatches =
      Math.min(rawDiff, period - rawDiff) <= 0.06 &&
      Math.sign(params.a || 1) === Math.sign(tp.a || 1);
    if (eq.match || shiftMatches) {
      matchedCount += 1;
    } else {
      issues.push('xShift');
    }

    const earnedPoints = eq.match
      ? task.maxPoints
      : Math.min(task.maxPoints - 1, Math.round((matchedCount / 4) * task.maxPoints));

    onSubmitTask(task.id, {
      earnedPoints,
      maxPoints: task.maxPoints,
      isExact: eq.match,
      breakdown: {
        matchedParams: eq.match ? 4 : matchedCount,
        issues: eq.match ? [] : issues
      },
      answers: {
        params: { ...params }
      }
    });
    setIsRetrying(false);
  }

  const liveTex = buildLiveTrigTex(task.fnType, params.a, params.b, params.c, params.d);
  const savedIssues = submission?.breakdown?.issues || [];

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
        {/* Live Equation Readout + Optional sin(x) Comparison for Day 11 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#f5fafe] border border-[#dceaf5] px-4 py-3.5">
          <div className="space-y-0.5 overflow-x-auto">
            <p className="text-xs font-medium text-[#46607a]">{t.yourCurrentEquation}</p>
            <div className="text-base sm:text-lg text-[#0c2138]">
              <MathFormula tex={liveTex} />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {task.fnType === 'cos' && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#163759] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showSinReference}
                  onChange={(e) => setShowSinReference(e.target.checked)}
                  className="rounded border-[#9fb8cf] text-[#0c2138] cursor-pointer"
                />
                <Eye className="w-3.5 h-3.5 text-[#46607a]" aria-hidden="true" />
                <span>{t.showSinReference}</span>
              </label>
            )}
            {!showResultView && (
              <button
                type="button"
                onClick={() => setParams({ ...task.initialParams })}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#eef6fc] text-xs font-medium text-[#163759] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {t.resetBtn}
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Interactive Coordinate Graph with Direct Anchor Handles */}
        <MathGraph
          xMin={-2 * PI}
          xMax={2 * PI}
          yMin={-4}
          yMax={4}
          trigTicks
          curves={curves}
          anchors={anchors}
          midlineY={params.d}
          title={t.interactiveGraphTitle}
          lang={lang}
        />

        {/* 4 Parameter Sliders Grid (Color- & Name-Synced with Graph Anchors) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0c2138]">
            <Sliders className="w-4 h-4 text-[#b8862b]" aria-hidden="true" />
            <span>{t.adjustParametersHeading}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Amplitude (a) */}
            <div className="rounded-xl border border-[#dceaf5] bg-white p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-a"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c2138]"
                >
                  <span
                    className="inline-flex items-center justify-center px-1.5 h-5 rounded text-[11px] font-bold text-white bg-[#b8862b] shrink-0"
                    aria-hidden="true"
                  >
                    a
                  </span>
                  <span>{t.paramAmplitude}</span>
                </label>
                <span className="font-mono-tabular text-sm font-semibold text-[#163759] bg-[#eef6fc] px-2.5 py-0.5 rounded-md">
                  a = {formatCleanDecimal(params.a)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={showResultView || params.a <= -3}
                  onClick={() => stepParam('a', -0.5, -3, 3)}
                  aria-label={`${t.paramAmplitude} −`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  id="slider-a"
                  type="range"
                  min={-3}
                  max={3}
                  step="any"
                  disabled={showResultView}
                  value={params.a}
                  onChange={(e) => slideParam('a', parseFloat(e.target.value), -3, 3)}
                  onPointerUp={() => releaseSnapParam('a', -3, 3)}
                  onTouchEnd={() => releaseSnapParam('a', -3, 3)}
                  style={{
                    '--slider-color': '#b8862b',
                    '--slider-pct': sliderPercent(params.a, -3, 3)
                  }}
                  className="smooth-range-slider flex-1 cursor-pointer"
                />
                <button
                  type="button"
                  disabled={showResultView || params.a >= 3}
                  onClick={() => stepParam('a', 0.5, -3, 3)}
                  aria-label={`${t.paramAmplitude} +`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="px-11 flex items-center justify-between text-[11px] font-mono-tabular text-[#6b849e]">
                {[-3, -2, -1, 0, 1, 2, 3].map((tick) => {
                  const isActive = Math.abs(params.a - tick) < 0.01;
                  return (
                    <button
                      key={tick}
                      type="button"
                      disabled={showResultView}
                      onClick={() => updateParam('a', tick)}
                      className={`px-1 rounded cursor-pointer disabled:cursor-default ${
                        isActive ? 'font-bold text-[#b8862b] bg-[#fbf5e7]' : 'hover:text-[#0c2138]'
                      }`}
                    >
                      {String(tick).replace('-', '−')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Period / Frequency (b, T) */}
            <div className="rounded-xl border border-[#dceaf5] bg-white p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-b"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c2138]"
                >
                  <span
                    className="inline-flex items-center justify-center px-1.5 h-5 rounded text-[11px] font-bold text-white bg-[#124a38] shrink-0"
                    aria-hidden="true"
                  >
                    b, T
                  </span>
                  <span>{t.paramFrequency}</span>
                </label>
                <span className="font-mono-tabular text-sm font-semibold text-[#163759] bg-[#eef6fc] px-2.5 py-0.5 rounded-md">
                  b = {formatCleanDecimal(params.b)} · T = {formatPeriodLabel(params.b)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={showResultView || params.b <= 0.5}
                  onClick={() => stepParam('b', -0.5, 0.5, 3)}
                  aria-label={`${t.paramFrequency} −`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  id="slider-b"
                  type="range"
                  min={0.5}
                  max={3}
                  step="any"
                  disabled={showResultView}
                  value={params.b}
                  onChange={(e) => slideParam('b', parseFloat(e.target.value), 0.5, 3)}
                  onPointerUp={() => releaseSnapParam('b', 0.5, 3)}
                  onTouchEnd={() => releaseSnapParam('b', 0.5, 3)}
                  style={{
                    '--slider-color': '#124a38',
                    '--slider-pct': sliderPercent(params.b, 0.5, 3)
                  }}
                  className="smooth-range-slider flex-1 cursor-pointer"
                />
                <button
                  type="button"
                  disabled={showResultView || params.b >= 3}
                  onClick={() => stepParam('b', 0.5, 0.5, 3)}
                  aria-label={`${t.paramFrequency} +`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="px-11 flex items-center justify-between text-[11px] font-mono-tabular text-[#6b849e]">
                {[0.5, 1, 2, 3].map((tick) => {
                  const isActive = Math.abs(params.b - tick) < 0.01;
                  return (
                    <button
                      key={tick}
                      type="button"
                      disabled={showResultView}
                      onClick={() => updateParam('b', tick)}
                      className={`px-1 rounded cursor-pointer disabled:cursor-default ${
                        isActive ? 'font-bold text-[#124a38] bg-[#eef7f3]' : 'hover:text-[#0c2138]'
                      }`}
                    >
                      {tick}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* x-Shift (c) */}
            <div className="rounded-xl border border-[#dceaf5] bg-white p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-c"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c2138]"
                >
                  <span
                    className="inline-flex items-center justify-center px-1.5 h-5 rounded text-[11px] font-bold text-white bg-[#1d5fa7] shrink-0"
                    aria-hidden="true"
                  >
                    c
                  </span>
                  <span>{t.paramXShift}</span>
                </label>
                <span className="font-mono-tabular text-sm font-semibold text-[#163759] bg-[#eef6fc] px-2.5 py-0.5 rounded-md">
                  c = {formatPiMultiplePlain(params.c)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={showResultView || params.c <= -PI + 0.01}
                  onClick={() => stepShiftC(-1)}
                  aria-label={`${t.paramXShift} −`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  id="slider-c"
                  type="range"
                  min={-PI}
                  max={PI}
                  step="any"
                  disabled={showResultView}
                  value={params.c}
                  onChange={(e) => slideParam('c', parseFloat(e.target.value), -PI, PI)}
                  onPointerUp={() => releaseSnapParam('c', -PI, PI)}
                  onTouchEnd={() => releaseSnapParam('c', -PI, PI)}
                  style={{
                    '--slider-color': '#1d5fa7',
                    '--slider-pct': sliderPercent(params.c, -PI, PI)
                  }}
                  className="smooth-range-slider flex-1 cursor-pointer"
                />
                <button
                  type="button"
                  disabled={showResultView || params.c >= PI - 0.01}
                  onClick={() => stepShiftC(1)}
                  aria-label={`${t.paramXShift} +`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="px-11 flex items-center justify-between text-[11px] font-mono-tabular text-[#6b849e]">
                {[
                  { val: -PI, label: '−π' },
                  { val: -PI / 2, label: '−π/2' },
                  { val: 0, label: '0' },
                  { val: PI / 2, label: 'π/2' },
                  { val: PI, label: 'π' }
                ].map((tick) => {
                  const isActive = Math.abs(params.c - tick.val) < 0.02;
                  return (
                    <button
                      key={tick.label}
                      type="button"
                      disabled={showResultView}
                      onClick={() => updateParam('c', tick.val)}
                      className={`px-1 rounded cursor-pointer disabled:cursor-default ${
                        isActive ? 'font-bold text-[#1d5fa7] bg-[#eef6fc]' : 'hover:text-[#0c2138]'
                      }`}
                    >
                      {tick.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* y-Shift (d) */}
            <div className="rounded-xl border border-[#dceaf5] bg-white p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-d"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0c2138]"
                >
                  <span
                    className="inline-flex items-center justify-center px-1.5 h-5 rounded text-[11px] font-bold text-white bg-[#1d5fa7] shrink-0"
                    aria-hidden="true"
                  >
                    d
                  </span>
                  <span>{t.paramYShift}</span>
                </label>
                <span className="font-mono-tabular text-sm font-semibold text-[#163759] bg-[#eef6fc] px-2.5 py-0.5 rounded-md">
                  d = {formatCleanDecimal(params.d)}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={showResultView || params.d <= -3}
                  onClick={() => stepParam('d', -0.5, -3, 3)}
                  aria-label={`${t.paramYShift} −`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  id="slider-d"
                  type="range"
                  min={-3}
                  max={3}
                  step="any"
                  disabled={showResultView}
                  value={params.d}
                  onChange={(e) => slideParam('d', parseFloat(e.target.value), -3, 3)}
                  onPointerUp={() => releaseSnapParam('d', -3, 3)}
                  onTouchEnd={() => releaseSnapParam('d', -3, 3)}
                  style={{
                    '--slider-color': '#1d5fa7',
                    '--slider-pct': sliderPercent(params.d, -3, 3)
                  }}
                  className="smooth-range-slider flex-1 cursor-pointer"
                />
                <button
                  type="button"
                  disabled={showResultView || params.d >= 3}
                  onClick={() => stepParam('d', 0.5, -3, 3)}
                  aria-label={`${t.paramYShift} +`}
                  className="w-9 h-9 rounded-lg border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] inline-flex items-center justify-center text-[#0c2138] disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="px-11 flex items-center justify-between text-[11px] font-mono-tabular text-[#6b849e]">
                {[-3, -2, -1, 0, 1, 2, 3].map((tick) => {
                  const isActive = Math.abs(params.d - tick) < 0.01;
                  return (
                    <button
                      key={tick}
                      type="button"
                      disabled={showResultView}
                      onClick={() => updateParam('d', tick)}
                      className={`px-1 rounded cursor-pointer disabled:cursor-default ${
                        isActive ? 'font-bold text-[#1d5fa7] bg-[#eef6fc]' : 'hover:text-[#0c2138]'
                      }`}
                    >
                      {String(tick).replace('-', '−')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Row */}
        {!showResultView && (
          <div className="pt-4 border-t border-[#e7f0f8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#46607a]">{t.builderSubmitHelper}</p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {t.checkSolutionBtn}
            </button>
          </div>
        )}
      </form>

      {/* Post-Check Feedback */}
      {showResultView && (
        <div className="px-6 sm:px-8 pb-8 space-y-4">
          <div
            className={`rounded-xl border p-5 space-y-3 ${
              isPerfect
                ? 'bg-[#eef7f3] border-[#a8d5c0]'
                : 'bg-[#fdf4f4] border-[#ecc3c5]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isPerfect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#124a38] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#a61e22] shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="text-lg font-semibold text-[#0c2138]">
                    {isPerfect ? t.graphMatchSuccess : t.graphMatchRetry}
                  </h3>
                  <p className={`text-sm ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                    {isPerfect ? task.fullSolution.summary : t.graphHintLead}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono-tabular text-xl font-semibold ${
                  isPerfect ? 'text-[#124a38]' : 'text-[#a61e22]'
                }`}
              >
                {submission.earnedPoints} / {task.maxPoints} {t.ptsUnit}
              </span>
            </div>

            {!isPerfect && savedIssues.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-sm text-[#0c2138] list-disc list-inside">
                {savedIssues.map((code) => (
                  <li key={code}>{t.trigHints[code]}</li>
                ))}
              </ul>
            )}

            {!isPerfect && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsRetrying(true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  {t.retryTaskBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ===========================================================================
// DAY 12: MULTIPLE CHOICE EQUATION FROM GRAPH
// ===========================================================================
export function TrigMultipleChoiceView({ task, submission, lang, onSubmitTask }) {
  const t = getTranslations(lang);
  const [selectedId, setSelectedId] = useState(() => submission?.answers?.selectedOptionId || '');
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    setSelectedId(submission?.answers?.selectedOptionId || '');
    setIsRetrying(false);
  }, [task.id]);

  const showResultView = Boolean(submission) && !isRetrying;
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;
  const selectedOption = task.options.find((opt) => opt.id === selectedId) || null;

  const curves = useMemo(() => {
    const list = [
      {
        id: 'target-graph',
        fn: (x) => evalTrigParams(task.targetParams, x),
        color: '#0c2138',
        strokeWidth: 3,
        label: t.givenGraphLegend
      }
    ];
    if (showResultView && !isPerfect && selectedOption) {
      list.push({
        id: 'chosen-wrong',
        fn: (x) => evalTrigParams(selectedOption.params, x),
        color: '#b8862b',
        strokeWidth: 2.3,
        dashed: true,
        label: t.selectedOptionLegend(selectedOption.label)
      });
    }
    return list;
  }, [task.targetParams, showResultView, isPerfect, selectedOption, t]);

  function handleSubmit(event) {
    event.preventDefault();
    if (showResultView || !selectedId) return;

    const isCorrect = selectedId === task.correctOptionId;
    onSubmitTask(task.id, {
      earnedPoints: isCorrect ? task.maxPoints : 0,
      maxPoints: task.maxPoints,
      isExact: isCorrect,
      breakdown: { selectedOptionId: selectedId, correct: isCorrect },
      answers: { selectedOptionId: selectedId }
    });
    setIsRetrying(false);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
        <MathGraph
          xMin={-2 * PI}
          xMax={2 * PI}
          yMin={-3}
          yMax={4.5}
          trigTicks
          curves={curves}
          title={t.givenGraphTitle}
          lang={lang}
        />

        <fieldset className="space-y-3" disabled={showResultView}>
          <legend className="text-base font-semibold text-[#0c2138]">{t.chooseEquationPrompt}</legend>
          <div className="grid grid-cols-1 gap-3">
            {task.options.map((opt) => {
              const isSelected = selectedId === opt.id;
              let styleClass = 'bg-white border-[#cde0ef] hover:border-[#163759]';
              if (showResultView && isSelected) {
                styleClass = isPerfect
                  ? 'bg-[#eef7f3] border-[#124a38]'
                  : 'bg-[#fdf4f4] border-[#a61e22]';
              } else if (isSelected) {
                styleClass = 'bg-[#f1f8fe] border-[#0c2138] ring-1 ring-[#0c2138]';
              }

              return (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3.5 rounded-xl border p-4 transition-colors ${styleClass} ${
                    showResultView ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="trig-mc-option"
                    value={opt.id}
                    checked={isSelected}
                    onChange={() => setSelectedId(opt.id)}
                    className="w-4 h-4 accent-[#0c2138] shrink-0"
                  />
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#0c2138] text-white text-xs font-semibold shrink-0">
                    {opt.label}
                  </span>
                  <div className="overflow-x-auto text-[#0c2138] text-sm sm:text-base">
                    <MathFormula tex={opt.tex} ariaLabel={opt.plain} />
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        {!showResultView && (
          <div className="pt-4 border-t border-[#e7f0f8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#46607a]">{t.mcSubmitHelper}</p>
            <button
              type="submit"
              disabled={!selectedId}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0c2138] hover:bg-[#163759] disabled:opacity-45 text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {t.checkSolutionBtn}
            </button>
          </div>
        )}
      </form>

      {showResultView && selectedOption && (
        <div className="px-6 sm:px-8 pb-8">
          <div
            className={`rounded-xl border p-5 space-y-3 ${
              isPerfect
                ? 'bg-[#eef7f3] border-[#a8d5c0]'
                : 'bg-[#fdf4f4] border-[#ecc3c5]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isPerfect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#124a38] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#a61e22] shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-[#0c2138]">
                    {isPerfect ? t.mcCorrectHeading : t.mcWrongHeading}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                    {selectedOption.feedback}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono-tabular text-xl font-semibold ${
                  isPerfect ? 'text-[#124a38]' : 'text-[#a61e22]'
                }`}
              >
                {submission.earnedPoints} / {task.maxPoints} {t.ptsUnit}
              </span>
            </div>

            {!isPerfect && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setIsRetrying(true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  {t.retryTaskBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ===========================================================================
// DAY 13: FREE EQUATION INPUT FROM GRAPH (NO MULTIPLE CHOICE!)
// ===========================================================================
const SYMBOL_CHIPS = ['sin(', 'cos(', 'pi', '(', ')', '*', '/', '+', '-'];

export function TrigFreeInputView({ task, submission, lang, onSubmitTask }) {
  const t = getTranslations(lang);
  const [rawInput, setRawInput] = useState(() => submission?.answers?.formula || '');
  const [parseError, setParseError] = useState(null);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    setRawInput(submission?.answers?.formula || '');
    setParseError(null);
    setIsRetrying(false);
  }, [task.id]);

  const showResultView = Boolean(submission) && !isRetrying;
  const isPerfect = Boolean(submission) && submission.earnedPoints === task.maxPoints;

  const compiled = useMemo(() => {
    if (!rawInput.trim()) return null;
    return compileMathExpression(rawInput);
  }, [rawInput]);

  const curves = useMemo(() => {
    const list = [
      {
        id: 'target-graph',
        fn: (x) => evalTrigParams(task.targetParams, x),
        color: '#0c2138',
        strokeWidth: 3,
        label: t.givenGraphLegend
      }
    ];
    if (showResultView && compiled && compiled.ok) {
      list.push({
        id: 'student-formula-graph',
        fn: compiled.fn,
        color: isPerfect ? '#124a38' : '#b8862b',
        strokeWidth: 2.5,
        dashed: !isPerfect,
        label: t.yourFormulaGraphLegend
      });
    }
    return list;
  }, [task.targetParams, showResultView, compiled, isPerfect, t]);

  function appendSymbol(sym) {
    if (showResultView) return;
    setRawInput((prev) => `${prev}${sym}`);
    setParseError(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (showResultView) return;

    const result = compileMathExpression(rawInput);
    if (!result.ok) {
      setParseError(result.error);
      return;
    }

    setParseError(null);
    const diag = diagnoseTrigFunction(result.fn, task.targetParams, rawInput);
    const earnedPoints = diag.isMatch
      ? task.maxPoints
      : Math.max(0, Math.min(task.maxPoints - 2, task.maxPoints - diag.issues.length * 2));

    onSubmitTask(task.id, {
      earnedPoints,
      maxPoints: task.maxPoints,
      isExact: diag.isMatch,
      breakdown: {
        issues: diag.issues
      },
      answers: {
        formula: rawInput.trim()
      }
    });
    setIsRetrying(false);
  }

  const savedIssues = submission?.breakdown?.issues || [];

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
        <MathGraph
          xMin={-2 * PI}
          xMax={2 * PI}
          yMin={-4}
          yMax={3}
          trigTicks
          curves={curves}
          title={t.givenGraphTitle}
          lang={lang}
        />

        <div className="space-y-3">
          <label htmlFor="free-formula-input" className="block text-base font-semibold text-[#0c2138]">
            {t.freeInputLabel}
          </label>
          <p className="text-xs sm:text-sm text-[#46607a]">{t.freeInputSyntaxHint}</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <span className="inline-flex items-center px-3.5 py-2.5 rounded-lg bg-[#f5fafe] border border-[#dceaf5] font-mono-tabular text-sm font-semibold text-[#163759] shrink-0">
              f(x) =
            </span>
            <input
              id="free-formula-input"
              type="text"
              value={rawInput}
              disabled={showResultView}
              onChange={(e) => {
                setRawInput(e.target.value);
                setParseError(null);
              }}
              placeholder={t.freeInputPlaceholder}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-lg border border-[#b9d2e7] bg-white text-[#0c2138] font-mono-tabular text-sm sm:text-base focus:outline-none focus:border-[#0c2138] focus:ring-2 focus:ring-[#0c2138]/15 disabled:bg-[#f5fafe]"
            />
          </div>

          {!showResultView && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs text-[#5c7894] mr-1">{t.quickInsertLabel}</span>
              {SYMBOL_CHIPS.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => appendSymbol(sym)}
                  className="min-h-[34px] px-2.5 py-1 rounded-md border border-[#cde0ef] bg-[#f7fbff] hover:bg-[#e6f2fc] text-xs font-mono-tabular font-semibold text-[#0c2138] cursor-pointer"
                >
                  {sym === 'pi' ? 'π' : sym}
                </button>
              ))}
            </div>
          )}

          {parseError && (
            <div
              role="alert"
              className="rounded-lg border border-[#ecc3c5] bg-[#fdf4f4] px-3.5 py-2.5 text-xs sm:text-sm text-[#8e1f23] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{t.formulaParseError}</span>
            </div>
          )}
        </div>

        {!showResultView && (
          <div className="pt-4 border-t border-[#e7f0f8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#46607a]">{t.freeInputSubmitHelper}</p>
            <button
              type="submit"
              disabled={!rawInput.trim()}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0c2138] hover:bg-[#163759] disabled:opacity-45 text-white text-sm font-semibold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {t.checkSolutionBtn}
            </button>
          </div>
        )}
      </form>

      {showResultView && (
        <div className="px-6 sm:px-8 pb-8">
          <div
            className={`rounded-xl border p-5 space-y-3 ${
              isPerfect
                ? 'bg-[#eef7f3] border-[#a8d5c0]'
                : 'bg-[#fdf4f4] border-[#ecc3c5]'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isPerfect ? (
                  <CheckCircle2 className="w-5 h-5 text-[#124a38] shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#a61e22] shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-[#0c2138]">
                    {isPerfect ? t.freeInputSuccessHeading : t.freeInputWrongHeading}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isPerfect ? 'text-[#1d5743]' : 'text-[#8e1f23]'}`}>
                    {isPerfect ? task.fullSolution.summary : t.freeInputDiagnosticLead}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono-tabular text-xl font-semibold ${
                  isPerfect ? 'text-[#124a38]' : 'text-[#a61e22]'
                }`}
              >
                {submission.earnedPoints} / {task.maxPoints} {t.ptsUnit}
              </span>
            </div>

            {!isPerfect && savedIssues.length > 0 && (
              <ul className="space-y-1.5 pt-1 text-sm text-[#0c2138] list-disc list-inside">
                {savedIssues.map((code) => (
                  <li key={code}>{t.trigHints[code]}</li>
                ))}
              </ul>
            )}

            {!isPerfect && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setIsRetrying(true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#b8862b] hover:bg-[#9f7221] text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  {t.retryTaskBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
