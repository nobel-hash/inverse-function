import React, { useMemo, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { getTranslations } from '../i18n/translations';

const PI = Math.PI;

function formatTrigTick(val) {
  const ratio = val / (PI / 2);
  const rounded = Math.round(ratio);
  if (Math.abs(ratio - rounded) < 0.02) {
    if (rounded === 0) return '0';
    if (rounded === 1) return 'π/2';
    if (rounded === -1) return '−π/2';
    if (rounded % 2 === 0) {
      const k = rounded / 2;
      if (k === 1) return 'π';
      if (k === -1) return '−π';
      return `${k < 0 ? '−' : ''}${Math.abs(k)}π`;
    }
    return `${rounded < 0 ? '−' : ''}${Math.abs(rounded)}π/2`;
  }
  return Number(val.toFixed(1)).toString().replace('-', '−');
}

function formatNumericTick(val) {
  if (Math.abs(val) < 1e-9) return '0';
  const rounded = Math.round(val * 100) / 100;
  return String(rounded).replace('-', '−');
}

function formatHoverCoord(val, trigMode) {
  if (trigMode) {
    const quarterRatio = val / (PI / 4);
    const nearest = Math.round(quarterRatio);
    if (Math.abs(quarterRatio - nearest) < 0.12) {
      if (nearest === 0) return '0';
      const sign = nearest < 0 ? '−' : '';
      const absN = Math.abs(nearest);
      if (absN % 4 === 0) {
        const k = absN / 4;
        return `${sign}${k === 1 ? '' : k}π`;
      }
      if (absN % 2 === 0) {
        const k = absN / 2;
        return `${sign}${k === 1 ? '' : k}π/2`;
      }
      return `${sign}${absN === 1 ? '' : absN}π/4`;
    }
  }
  return val.toFixed(2).replace('-', '−');
}

function buildCurvePath(fn, xMin, xMax, yMin, yMax, toSvgX, toSvgY, domain = null) {
  const dMin = domain ? Math.max(xMin, domain[0]) : xMin;
  const dMax = domain ? Math.min(xMax, domain[1]) : xMax;
  if (dMax <= dMin) return '';

  const samples = 260;
  const ySpan = yMax - yMin;
  const clipMargin = ySpan * 2.5;
  const jumpThreshold = ySpan * 1.4;

  let path = '';
  let penDown = false;
  let prevY = null;

  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const x = dMin + t * (dMax - dMin);
    let y;
    try {
      y = fn(x);
    } catch {
      y = NaN;
    }

    if (!Number.isFinite(y) || y < yMin - clipMargin || y > yMax + clipMargin) {
      penDown = false;
      prevY = null;
      continue;
    }

    if (prevY !== null && Math.abs(y - prevY) > jumpThreshold) {
      penDown = false;
    }

    const sx = toSvgX(x);
    const sy = toSvgY(y);
    if (!penDown) {
      path += `M ${sx.toFixed(2)} ${sy.toFixed(2)} `;
      penDown = true;
    } else {
      path += `L ${sx.toFixed(2)} ${sy.toFixed(2)} `;
    }
    prevY = y;
  }

  return path;
}

export default function MathGraph({
  xMin = -2 * PI,
  xMax = 2 * PI,
  yMin = -4,
  yMax = 4,
  trigTicks = true,
  curves = [],
  highlightInterval = null,
  showMirrorLine = false,
  asymptotes = null,
  midlineY = null,
  points = [],
  anchors = [],
  domainSelector = null,
  coloredRegions = [],
  selectedRegionId = null,
  onSelectRegion = null,
  regionsInteractive = true,
  aspectRatio = 'wide',
  title = '',
  lang = 'en'
}) {
  const t = getTranslations(lang);
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [hoverPos, setHoverPos] = useState(null);
  const [activeDrag, setActiveDrag] = useState(null);

  const width = aspectRatio === 'square' ? 560 : 720;
  const height = aspectRatio === 'square' ? 460 : 380;
  const padLeft = 48;
  const padRight = 22;
  const padTop = 26;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const centerX = (xMin + xMax) / 2;
  const centerY = (yMin + yMax) / 2;
  const viewXMin = centerX - (xMax - xMin) / (2 * zoom);
  const viewXMax = centerX + (xMax - xMin) / (2 * zoom);
  const viewYMin = centerY - (yMax - yMin) / (2 * zoom);
  const viewYMax = centerY + (yMax - yMin) / (2 * zoom);

  const toSvgX = (x) => padLeft + ((x - viewXMin) / (viewXMax - viewXMin)) * plotW;
  const toSvgY = (y) => padTop + ((viewYMax - y) / (viewYMax - viewYMin)) * plotH;
  const fromSvgX = (sx) => viewXMin + ((sx - padLeft) / plotW) * (viewXMax - viewXMin);
  const fromSvgY = (sy) => viewYMax - ((sy - padTop) / plotH) * (viewYMax - viewYMin);

  const xTicks = useMemo(() => {
    const step = trigTicks ? (zoom >= 1.6 ? PI / 4 : PI / 2) : zoom >= 1.6 ? 0.5 : 1;
    const ticks = [];
    const first = Math.ceil(viewXMin / step) * step;
    for (let x = first; x <= viewXMax + 1e-6; x += step) {
      if (ticks.length > 32) break;
      ticks.push(x);
    }
    return ticks;
  }, [viewXMin, viewXMax, trigTicks, zoom]);

  const yTicks = useMemo(() => {
    const span = viewYMax - viewYMin;
    const step = span <= 5 ? 0.5 : span <= 12 ? 1 : 2;
    const ticks = [];
    const first = Math.ceil(viewYMin / step) * step;
    for (let y = first; y <= viewYMax + 1e-6; y += step) {
      if (ticks.length > 24) break;
      ticks.push(y);
    }
    return ticks;
  }, [viewYMin, viewYMax]);

  const renderedCurves = useMemo(() => {
    return curves.map((curve) => ({
      ...curve,
      d: buildCurvePath(
        curve.fn,
        viewXMin,
        viewXMax,
        viewYMin,
        viewYMax,
        toSvgX,
        toSvgY,
        curve.domain || null
      )
    }));
  }, [curves, viewXMin, viewXMax, viewYMin, viewYMax, plotW, plotH]);

  function getMathCoordsFromEvent(event) {
    const svgEl =
      event.currentTarget.tagName?.toLowerCase() === 'svg'
        ? event.currentTarget
        : event.currentTarget.ownerSVGElement || event.currentTarget.closest('svg');
    if (!svgEl) return null;
    const rect = svgEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const sx = ((event.clientX - rect.left) / rect.width) * width;
    const sy = ((event.clientY - rect.top) / rect.height) * height;
    return {
      sx,
      sy,
      x: fromSvgX(sx),
      y: fromSvgY(sy)
    };
  }

  function handleSvgPointerMove(event) {
    const pos = getMathCoordsFromEvent(event);
    if (!pos) return;

    if (activeDrag) {
      if (activeDrag.kind === 'anchor') {
        const anchor = anchors.find((a) => a.id === activeDrag.id);
        if (anchor && typeof anchor.onDrag === 'function') {
          anchor.onDrag(pos.x, pos.y);
        }
      } else if (activeDrag.kind === 'domain-left' && domainSelector && !domainSelector.disabled) {
        domainSelector.onDragLeft?.(pos.x);
      } else if (activeDrag.kind === 'domain-right' && domainSelector && !domainSelector.disabled) {
        domainSelector.onDragRight?.(pos.x);
      }
      setHoverPos(null);
      return;
    }

    if (
      pos.sx < padLeft ||
      pos.sx > width - padRight ||
      pos.sy < padTop ||
      pos.sy > height - padBottom
    ) {
      setHoverPos(null);
      return;
    }

    setHoverPos(pos);
  }

  function handleSvgPointerUp() {
    if (activeDrag) {
      if (activeDrag.kind === 'anchor') {
        const anchor = anchors.find((a) => a.id === activeDrag.id);
        if (anchor && typeof anchor.onDragEnd === 'function') {
          anchor.onDragEnd();
        }
      }
      setActiveDrag(null);
    }
  }

  function startAnchorDrag(event, anchor) {
    if (anchor.disabled) return;
    event.stopPropagation();
    event.preventDefault();
    const svgEl = event.currentTarget.ownerSVGElement || event.currentTarget.closest('svg');
    svgEl?.setPointerCapture?.(event.pointerId);
    setActiveDrag({ kind: 'anchor', id: anchor.id });
    setHoverPos(null);
  }

  function startDomainDrag(event, side) {
    if (!domainSelector || domainSelector.disabled) return;
    event.stopPropagation();
    event.preventDefault();
    const svgEl = event.currentTarget.ownerSVGElement || event.currentTarget.closest('svg');
    svgEl?.setPointerCapture?.(event.pointerId);
    setActiveDrag({ kind: side === 'left' ? 'domain-left' : 'domain-right' });
    setHoverPos(null);
  }

  function handleZoomIn() {
    setZoom((z) => Math.min(2.6, Math.round((z + 0.35) * 100) / 100));
  }

  function handleZoomOut() {
    setZoom((z) => Math.max(0.65, Math.round((z - 0.35) * 100) / 100));
  }

  function handleResetZoom() {
    setZoom(1);
  }

  const axisXInView = viewYMin <= 0 && viewYMax >= 0;
  const axisYInView = viewXMin <= 0 && viewXMax >= 0;
  const zeroY = axisXInView ? toSvgY(0) : height - padBottom;
  const zeroX = axisYInView ? toSvgX(0) : padLeft;

  const clipId = useMemo(
    () => `graph-clip-${Math.random().toString(36).slice(2, 9)}`,
    []
  );

  const effectiveInterval = domainSelector
    ? [
        domainSelector.leftUnbounded ? -Infinity : domainSelector.left,
        domainSelector.rightUnbounded ? Infinity : domainSelector.right
      ]
    : highlightInterval;

  function renderGraphCanvas(isModal = false) {
    const activeClipId = isModal ? `${clipId}-modal` : clipId;

    return (
      <div className="space-y-3">
        {/* Graph Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-[#324d69]">
            {title && <span className="font-semibold text-[#0c2138]">{title}</span>}
            {hoverPos && !activeDrag ? (
              <span className="font-mono-tabular px-2 py-0.5 rounded bg-[#eef6fc] border border-[#cde0ef] text-[#0c2138]">
                x = {formatHoverCoord(hoverPos.x, trigTicks)} · y ={' '}
                {hoverPos.y.toFixed(2).replace('-', '−')}
              </span>
            ) : (
              <span className="text-[#5c7894] hidden sm:inline">
                {anchors.length > 0
                  ? t.graphDragAnchorsHint
                  : coloredRegions.length > 0 && regionsInteractive
                    ? t.graphSelectRegionHint
                    : domainSelector && !domainSelector.disabled
                      ? t.graphDragDomainHint
                      : t.graphHoverHint}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 0.65}
              title={t.graphZoomOut}
              aria-label={t.graphZoomOut}
              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-[#163759] disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.6}
              title={t.graphZoomIn}
              aria-label={t.graphZoomIn}
              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-[#163759] disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                title={t.graphResetZoom}
                aria-label={t.graphResetZoom}
                className="min-h-[34px] px-2.5 inline-flex items-center gap-1 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-xs font-medium text-[#163759] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>100%</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              title={isModal ? t.graphCloseZoom : t.graphExpand}
              aria-label={isModal ? t.graphCloseZoom : t.graphExpand}
              className="min-h-[34px] px-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#cde0ef] bg-white hover:bg-[#f2f8fd] text-xs font-medium text-[#163759] cursor-pointer"
            >
              {isModal ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.graphCloseZoom}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.graphExpand}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* SVG Plot Surface */}
        <div className="rounded-xl border border-[#cde0ef] bg-[#fafdff] overflow-hidden select-none">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className={`w-full h-auto block ${activeDrag ? 'touch-none cursor-grabbing' : 'touch-pan-y'}`}
            onPointerMove={handleSvgPointerMove}
            onPointerUp={handleSvgPointerUp}
            onPointerCancel={handleSvgPointerUp}
            onPointerLeave={() => {
              if (!activeDrag) setHoverPos(null);
            }}
            role="img"
            aria-label={title || t.graphAriaDefault}
          >
            <defs>
              <clipPath id={activeClipId}>
                <rect x={padLeft} y={padTop} width={plotW} height={plotH} />
              </clipPath>
            </defs>

            {/* Plot Background */}
            <rect x={padLeft} y={padTop} width={plotW} height={plotH} fill="#ffffff" />

            {/* Color-Coded Candidate Region Vertical Tint Bands (Days 14–18) */}
            {coloredRegions.length > 0 && (
              <g clipPath={`url(#${activeClipId})`}>
                {coloredRegions.map((region) => {
                  const rawLeft = region.leftUnbounded ? viewXMin : region.range[0];
                  const rawRight = region.rightUnbounded ? viewXMax : region.range[1];
                  const clampedLeft = Math.max(viewXMin, rawLeft);
                  const clampedRight = Math.min(viewXMax, rawRight);
                  const rx1 = toSvgX(clampedLeft);
                  const rx2 = toSvgX(clampedRight);
                  if (rx2 <= rx1) return null;
                  const isSelected = region.id === selectedRegionId;
                  return (
                    <g key={`reg-band-${region.id}`}>
                      <rect
                        x={rx1}
                        y={padTop}
                        width={rx2 - rx1}
                        height={plotH}
                        fill={region.color}
                        opacity={isSelected ? 0.16 : 0.055}
                        pointerEvents="none"
                      />
                      {isSelected && !region.leftUnbounded && region.range[0] > viewXMin && region.range[0] < viewXMax && (
                        <line
                          x1={rx1}
                          y1={padTop}
                          x2={rx1}
                          y2={height - padBottom}
                          stroke={region.color}
                          strokeWidth="1.9"
                          strokeDasharray={region.leftOpen ? '5 4' : undefined}
                          opacity="0.88"
                          pointerEvents="none"
                        />
                      )}
                      {isSelected && !region.rightUnbounded && region.range[1] > viewXMin && region.range[1] < viewXMax && (
                        <line
                          x1={rx2}
                          y1={padTop}
                          x2={rx2}
                          y2={height - padBottom}
                          stroke={region.color}
                          strokeWidth="1.9"
                          strokeDasharray={region.rightOpen ? '5 4' : undefined}
                          opacity="0.88"
                          pointerEvents="none"
                        />
                      )}
                    </g>
                  );
                })}
              </g>
            )}

            {/* Highlighted Monotonicity / Selected Domain Interval Band */}
            {effectiveInterval && (
              <g clipPath={`url(#${activeClipId})`}>
                {(() => {
                  const clampedLeft = Math.max(viewXMin, effectiveInterval[0]);
                  const clampedRight = Math.min(viewXMax, effectiveInterval[1]);
                  const rx1 = toSvgX(clampedLeft);
                  const rx2 = toSvgX(clampedRight);
                  if (rx2 <= rx1) return null;
                  return (
                    <>
                      <rect
                        x={rx1}
                        y={padTop}
                        width={rx2 - rx1}
                        height={plotH}
                        fill="rgba(212, 165, 72, 0.16)"
                      />
                      {effectiveInterval[0] > viewXMin && effectiveInterval[0] < viewXMax && (
                        <line
                          x1={rx1}
                          y1={padTop}
                          x2={rx1}
                          y2={height - padBottom}
                          stroke="#b8862b"
                          strokeWidth="1.8"
                          strokeDasharray={domainSelector?.leftOpen ? '5 4' : undefined}
                        />
                      )}
                      {effectiveInterval[1] > viewXMin && effectiveInterval[1] < viewXMax && (
                        <line
                          x1={rx2}
                          y1={padTop}
                          x2={rx2}
                          y2={height - padBottom}
                          stroke="#b8862b"
                          strokeWidth="1.8"
                          strokeDasharray={domainSelector?.rightOpen ? '5 4' : undefined}
                        />
                      )}
                    </>
                  );
                })()}
              </g>
            )}

            {/* Vertical Grid Lines */}
            {xTicks.map((x, idx) => {
              const sx = toSvgX(x);
              return (
                <line
                  key={`gx-${idx}`}
                  x1={sx}
                  y1={padTop}
                  x2={sx}
                  y2={height - padBottom}
                  stroke="#e6f0f8"
                  strokeWidth="1"
                />
              );
            })}

            {/* Horizontal Grid Lines */}
            {yTicks.map((y, idx) => {
              const sy = toSvgY(y);
              return (
                <line
                  key={`gy-${idx}`}
                  x1={padLeft}
                  y1={sy}
                  x2={width - padRight}
                  y2={sy}
                  stroke="#e6f0f8"
                  strokeWidth="1"
                />
              );
            })}

            {/* Optional Midline y = d */}
            {typeof midlineY === 'number' && midlineY >= viewYMin && midlineY <= viewYMax && (
              <line
                x1={padLeft}
                y1={toSvgY(midlineY)}
                x2={width - padRight}
                y2={toSvgY(midlineY)}
                stroke="#d4a548"
                strokeWidth="1.2"
                strokeDasharray="5 5"
                clipPath={`url(#${activeClipId})`}
              />
            )}

            {/* Optional Asymptotes */}
            {asymptotes && (
              <g clipPath={`url(#${activeClipId})`}>
                {(asymptotes.vertical || []).map((ax, i) => (
                  <line
                    key={`av-${i}`}
                    x1={toSvgX(ax)}
                    y1={padTop}
                    x2={toSvgX(ax)}
                    y2={height - padBottom}
                    stroke="#c24145"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    opacity="0.72"
                  />
                ))}
                {(asymptotes.horizontal || []).map((ay, i) => (
                  <line
                    key={`ah-${i}`}
                    x1={padLeft}
                    y1={toSvgY(ay)}
                    x2={width - padRight}
                    y2={toSvgY(ay)}
                    stroke="#1b654d"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                    opacity="0.65"
                  />
                ))}
              </g>
            )}

            {/* Coordinate Axes */}
            {axisXInView && (
              <line
                x1={padLeft}
                y1={zeroY}
                x2={width - padRight}
                y2={zeroY}
                stroke="#355575"
                strokeWidth="1.6"
              />
            )}
            {axisYInView && (
              <line
                x1={zeroX}
                y1={padTop}
                x2={zeroX}
                y2={height - padBottom}
                stroke="#355575"
                strokeWidth="1.6"
              />
            )}

            {/* Mirror Line y = x */}
            {showMirrorLine && (
              <g clipPath={`url(#${activeClipId})`}>
                {(() => {
                  const mMin = Math.min(viewXMin, viewYMin) - 1;
                  const mMax = Math.max(viewXMax, viewYMax) + 1;
                  const labelVal = Math.min(viewXMax, viewYMax) - (viewXMax - viewXMin) * 0.12;
                  return (
                    <>
                      <line
                        x1={toSvgX(mMin)}
                        y1={toSvgY(mMin)}
                        x2={toSvgX(mMax)}
                        y2={toSvgY(mMax)}
                        stroke="#6488a8"
                        strokeWidth="1.5"
                        strokeDasharray="6 5"
                      />
                      <text
                        x={toSvgX(labelVal) - 4}
                        y={toSvgY(labelVal) - 8}
                        fill="#46607a"
                        fontSize="11.5"
                        fontWeight="600"
                        textAnchor="end"
                      >
                        y = x
                      </text>
                    </>
                  );
                })()}
              </g>
            )}

            {/* Function Curves */}
            <g clipPath={`url(#${activeClipId})`}>
              {renderedCurves.map((curve) => (
                <path
                  key={curve.id}
                  d={curve.d}
                  fill="none"
                  stroke={curve.color || '#0c2138'}
                  strokeWidth={curve.strokeWidth || 2.6}
                  strokeDasharray={curve.dashed ? '6 5' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={curve.opacity ?? 1}
                />
              ))}

              {/* Key Marker Points */}
              {points.map((pt, idx) => (
                <g key={`pt-${idx}`}>
                  <circle
                    cx={toSvgX(pt.x)}
                    cy={toSvgY(pt.y)}
                    r="4.5"
                    fill={pt.color || '#b8862b'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  {pt.label && (
                    <text
                      x={toSvgX(pt.x) + 8}
                      y={toSvgY(pt.y) - 6}
                      fill="#0c2138"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {pt.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Optional Guide Lines for Draggable Anchor Points */}
              {anchors.map((anchor) => {
                if (!anchor.guideTo) return null;
                return (
                  <line
                    key={`guide-${anchor.id}`}
                    x1={toSvgX(anchor.x)}
                    y1={toSvgY(anchor.y)}
                    x2={toSvgX(anchor.guideTo.x)}
                    y2={toSvgY(anchor.guideTo.y)}
                    stroke={anchor.color || '#0c2138'}
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    opacity="0.72"
                    pointerEvents="none"
                  />
                );
              })}
            </g>

            {/* Stacked Clickable Color-Coded Candidate Region Tracks (Days 14–18) */}
            {coloredRegions.length > 0 && (
              <g>
                {coloredRegions.map((region, idx) => {
                  const rawLeft = region.leftUnbounded ? viewXMin : region.range[0];
                  const rawRight = region.rightUnbounded ? viewXMax : region.range[1];
                  const clampedLeft = Math.max(viewXMin, rawLeft);
                  const clampedRight = Math.min(viewXMax, rawRight);
                  const rx1 = Math.max(padLeft + 10, Math.min(width - padRight - 10, toSvgX(clampedLeft)));
                  const rx2 = Math.max(padLeft + 10, Math.min(width - padRight - 10, toSvgX(clampedRight)));
                  if (rx2 <= rx1 + 4) return null;

                  const laneY = padTop + 18 + idx * 26;
                  const isSelected = region.id === selectedRegionId;
                  const labelText = region.plain || region.tag || '';
                  const badgeW = Math.max(78, labelText.length * 6.4 + 18);
                  const rawMidX = (rx1 + rx2) / 2;
                  const badgeX = Math.max(
                    padLeft + 8,
                    Math.min(width - padRight - badgeW - 8, rawMidX - badgeW / 2)
                  );
                  const hitX = Math.min(rx1 - 8, badgeX - 4);
                  const hitW = Math.max(rx2 + 8, badgeX + badgeW + 4) - hitX;

                  return (
                    <g
                      key={`reg-track-${region.id}`}
                      onClick={(e) => {
                        if (!regionsInteractive || typeof onSelectRegion !== 'function') return;
                        e.stopPropagation();
                        onSelectRegion(region.id);
                      }}
                      className={regionsInteractive ? 'cursor-pointer' : 'cursor-default'}
                    >
                      <title>{`${region.colorName || ''}: ${labelText}`}</title>
                      {/* Generous clickable hit box for the track lane */}
                      <rect
                        x={hitX}
                        y={laneY - 12}
                        width={hitW}
                        height="24"
                        rx="6"
                        fill={isSelected ? region.color : 'transparent'}
                        opacity={isSelected ? 0.14 : 0}
                      />
                      {/* White halo casing behind track bar for crisp legibility */}
                      <line
                        x1={rx1}
                        y1={laneY}
                        x2={rx2}
                        y2={laneY}
                        stroke="#ffffff"
                        strokeWidth={isSelected ? 8 : 6}
                        strokeLinecap="round"
                        opacity="0.9"
                      />
                      {/* Colored interval segment bar */}
                      <line
                        x1={rx1}
                        y1={laneY}
                        x2={rx2}
                        y2={laneY}
                        stroke={region.color}
                        strokeWidth={isSelected ? 4.4 : 3}
                        strokeLinecap="round"
                        opacity={isSelected ? 1 : 0.82}
                      />

                      {/* Left Endpoint Marker: Arrow (-∞), Hollow Circle (Open), or Filled Circle (Closed) */}
                      {region.leftUnbounded ? (
                        <polygon
                          points={`${rx1 - 5},${laneY} ${rx1 + 4},${laneY - 5} ${rx1 + 4},${laneY + 5}`}
                          fill={region.color}
                        />
                      ) : (
                        <circle
                          cx={rx1}
                          cy={laneY}
                          r={isSelected ? 5.2 : 4.4}
                          fill={region.leftOpen ? '#ffffff' : region.color}
                          stroke={region.leftOpen ? region.color : '#ffffff'}
                          strokeWidth={region.leftOpen ? 2.4 : 1.5}
                        />
                      )}

                      {/* Right Endpoint Marker: Arrow (+∞), Hollow Circle (Open), or Filled Circle (Closed) */}
                      {region.rightUnbounded ? (
                        <polygon
                          points={`${rx2 + 5},${laneY} ${rx2 - 4},${laneY - 5} ${rx2 - 4},${laneY + 5}`}
                          fill={region.color}
                        />
                      ) : (
                        <circle
                          cx={rx2}
                          cy={laneY}
                          r={isSelected ? 5.2 : 4.4}
                          fill={region.rightOpen ? '#ffffff' : region.color}
                          stroke={region.rightOpen ? region.color : '#ffffff'}
                          strokeWidth={region.rightOpen ? 2.4 : 1.5}
                        />
                      )}

                      {/* Interval Badge Pill */}
                      <rect
                        x={badgeX}
                        y={laneY - 9.5}
                        width={badgeW}
                        height="19"
                        rx="5"
                        fill={isSelected ? region.color : '#ffffff'}
                        stroke={region.color}
                        strokeWidth={isSelected ? 2 : 1.4}
                      />
                      <text
                        x={badgeX + badgeW / 2}
                        y={laneY + 3.5}
                        fill={isSelected ? '#ffffff' : region.color}
                        fontSize="10.2"
                        fontWeight="700"
                        textAnchor="middle"
                        pointerEvents="none"
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* Draggable Anchor Points (Days 10 & 11) */}
            {anchors.map((anchor) => {
              const rawSx = toSvgX(anchor.x);
              const rawSy = toSvgY(anchor.y);
              const sx = Math.max(padLeft + 10, Math.min(width - padRight - 10, rawSx));
              const sy = Math.max(padTop + 10, Math.min(height - padBottom - 10, rawSy));
              const isDragging = activeDrag?.kind === 'anchor' && activeDrag.id === anchor.id;
              const labelOffsetY = sy < padTop + 34 ? 24 : -15;

              return (
                <g
                  key={`anchor-${anchor.id}`}
                  onPointerDown={(e) => startAnchorDrag(e, anchor)}
                  className={anchor.disabled ? 'cursor-default' : 'touch-none'}
                  style={{ cursor: anchor.disabled ? 'default' : anchor.cursor || 'grab' }}
                >
                  <title>{anchor.title || anchor.label}</title>
                  {/* Generous invisible touch hit area */}
                  <circle cx={sx} cy={sy} r="20" fill="transparent" />
                  {/* Outer halo */}
                  <circle
                    cx={sx}
                    cy={sy}
                    r={isDragging ? 14 : 11}
                    fill={anchor.color || '#0c2138'}
                    opacity={isDragging ? 0.25 : 0.16}
                  />
                  {/* Tactile handle circle */}
                  <circle
                    cx={sx}
                    cy={sy}
                    r={isDragging ? 8.5 : 7.5}
                    fill={anchor.color || '#0c2138'}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  {/* Crisp handle tag */}
                  {anchor.label && (
                    <g pointerEvents="none">
                      <rect
                        x={sx - Math.max(18, anchor.label.length * 4.2 + 8)}
                        y={sy + labelOffsetY - 11}
                        width={Math.max(36, anchor.label.length * 8.4 + 16)}
                        height="18"
                        rx="5"
                        fill={anchor.color || '#0c2138'}
                        opacity="0.94"
                      />
                      <text
                        x={sx}
                        y={sy + labelOffsetY + 2}
                        fill="#ffffff"
                        fontSize="10.5"
                        fontWeight="600"
                        textAnchor="middle"
                      >
                        {anchor.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Interactive Draggable Domain Handles (Days 14–18) */}
            {domainSelector && (
              <g>
                {(() => {
                  const leftX = domainSelector.leftUnbounded
                    ? padLeft + 6
                    : Math.max(padLeft + 4, Math.min(width - padRight - 4, toSvgX(domainSelector.left)));
                  const rightX = domainSelector.rightUnbounded
                    ? width - padRight - 6
                    : Math.max(padLeft + 4, Math.min(width - padRight - 4, toSvgX(domainSelector.right)));
                  const handleY = padTop + plotH * 0.5;
                  const isLeftDrag = activeDrag?.kind === 'domain-left';
                  const isRightDrag = activeDrag?.kind === 'domain-right';

                  return (
                    <>
                      {/* Left Boundary Handle */}
                      <g
                        onPointerDown={(e) => startDomainDrag(e, 'left')}
                        className={domainSelector.disabled ? 'cursor-default' : 'touch-none cursor-ew-resize'}
                      >
                        <title>{t.graphDragLeftBound}</title>
                        <rect
                          x={leftX - 16}
                          y={padTop}
                          width="32"
                          height={plotH}
                          fill="transparent"
                        />
                        <circle
                          cx={leftX}
                          cy={handleY}
                          r={isLeftDrag ? 13 : 10.5}
                          fill={domainSelector.leftOpen ? '#ffffff' : '#b8862b'}
                          stroke="#b8862b"
                          strokeWidth="2.6"
                        />
                        <text
                          x={leftX}
                          y={handleY + 3.5}
                          fill={domainSelector.leftOpen ? '#8a5d10' : '#ffffff'}
                          fontSize="10"
                          fontWeight="700"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {domainSelector.leftUnbounded ? '←' : '⇔'}
                        </text>
                        <rect
                          x={Math.max(padLeft + 2, leftX - 24)}
                          y={padTop + 6}
                          width="48"
                          height="19"
                          rx="5"
                          fill="#0c2138"
                          opacity="0.92"
                          pointerEvents="none"
                        />
                        <text
                          x={Math.max(padLeft + 26, leftX)}
                          y={padTop + 19}
                          fill="#f2d68d"
                          fontSize="10.5"
                          fontWeight="600"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {domainSelector.leftLabel}
                        </text>
                      </g>

                      {/* Right Boundary Handle */}
                      <g
                        onPointerDown={(e) => startDomainDrag(e, 'right')}
                        className={domainSelector.disabled ? 'cursor-default' : 'touch-none cursor-ew-resize'}
                      >
                        <title>{t.graphDragRightBound}</title>
                        <rect
                          x={rightX - 16}
                          y={padTop}
                          width="32"
                          height={plotH}
                          fill="transparent"
                        />
                        <circle
                          cx={rightX}
                          cy={handleY}
                          r={isRightDrag ? 13 : 10.5}
                          fill={domainSelector.rightOpen ? '#ffffff' : '#b8862b'}
                          stroke="#b8862b"
                          strokeWidth="2.6"
                        />
                        <text
                          x={rightX}
                          y={handleY + 3.5}
                          fill={domainSelector.rightOpen ? '#8a5d10' : '#ffffff'}
                          fontSize="10"
                          fontWeight="700"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {domainSelector.rightUnbounded ? '→' : '⇔'}
                        </text>
                        <rect
                          x={Math.min(width - padRight - 50, rightX - 24)}
                          y={padTop + 6}
                          width="48"
                          height="19"
                          rx="5"
                          fill="#0c2138"
                          opacity="0.92"
                          pointerEvents="none"
                        />
                        <text
                          x={Math.min(width - padRight - 26, rightX)}
                          y={padTop + 19}
                          fill="#f2d68d"
                          fontSize="10.5"
                          fontWeight="600"
                          textAnchor="middle"
                          pointerEvents="none"
                        >
                          {domainSelector.rightLabel}
                        </text>
                      </g>
                    </>
                  );
                })()}
              </g>
            )}

            {/* Hover Crosshair */}
            {hoverPos && !activeDrag && (
              <g pointerEvents="none">
                <line
                  x1={hoverPos.sx}
                  y1={padTop}
                  x2={hoverPos.sx}
                  y2={height - padBottom}
                  stroke="#95b7d4"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1={padLeft}
                  y1={hoverPos.sy}
                  x2={width - padRight}
                  y2={hoverPos.sy}
                  stroke="#95b7d4"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle cx={hoverPos.sx} cy={hoverPos.sy} r="3.5" fill="#163759" />
              </g>
            )}

            {/* X-Axis Tick Labels */}
            {xTicks.map((x, idx) => {
              if (Math.abs(x) < 1e-6 && axisYInView) return null;
              const sx = toSvgX(x);
              return (
                <text
                  key={`tx-${idx}`}
                  x={sx}
                  y={height - padBottom + 18}
                  fill="#46607a"
                  fontSize="11"
                  textAnchor="middle"
                >
                  {trigTicks ? formatTrigTick(x) : formatNumericTick(x)}
                </text>
              );
            })}

            {/* Y-Axis Tick Labels */}
            {yTicks.map((y, idx) => {
              if (Math.abs(y) < 1e-6 && axisXInView) return null;
              const sy = toSvgY(y);
              return (
                <text
                  key={`ty-${idx}`}
                  x={padLeft - 8}
                  y={sy + 4}
                  fill="#46607a"
                  fontSize="11"
                  textAnchor="end"
                >
                  {formatNumericTick(y)}
                </text>
              );
            })}

            {/* Axis Names */}
            <text
              x={width - padRight - 4}
              y={axisXInView ? Math.max(padTop + 14, zeroY - 6) : height - padBottom - 6}
              fill="#0c2138"
              fontSize="12"
              fontWeight="600"
              textAnchor="end"
            >
              x
            </text>
            <text
              x={axisYInView ? Math.min(width - padRight - 14, zeroX + 10) : padLeft + 10}
              y={padTop + 14}
              fill="#0c2138"
              fontSize="12"
              fontWeight="600"
              textAnchor="start"
            >
              y
            </text>

            {/* Plot Frame Border */}
            <rect
              x={padLeft}
              y={padTop}
              width={plotW}
              height={plotH}
              fill="none"
              stroke="#cde0ef"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Legend Strip */}
        {(curves.some((c) => c.label) ||
          anchors.length > 0 ||
          coloredRegions.length > 0 ||
          effectiveInterval) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#324d69]">
            {curves
              .filter((c) => c.label)
              .map((c) => (
                <span key={`leg-${c.id}`} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-4 h-0.5 rounded-full"
                    style={{
                      backgroundColor: c.dashed ? 'transparent' : c.color || '#0c2138',
                      borderTop: c.dashed ? `2px dashed ${c.color || '#0c2138'}` : 'none'
                    }}
                    aria-hidden="true"
                  />
                  <span>{c.label}</span>
                </span>
              ))}
            {coloredRegions.map((reg) => (
              <span key={`leg-reg-${reg.id}`} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-3.5 h-3 rounded-xs border"
                  style={{
                    backgroundColor: `${reg.color}28`,
                    borderColor: reg.color
                  }}
                  aria-hidden="true"
                />
                <span style={{ color: reg.id === selectedRegionId ? reg.color : undefined }} className={reg.id === selectedRegionId ? 'font-semibold' : ''}>
                  {reg.colorName ? `${reg.colorName}: ` : ''}
                  {reg.plain}
                </span>
              </span>
            ))}
            {anchors.map((anchor) => (
              <span key={`leg-a-${anchor.id}`} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-3 h-3 rounded-full border-2 border-white shadow-xs"
                  style={{ backgroundColor: anchor.color || '#0c2138' }}
                  aria-hidden="true"
                />
                <span>{anchor.legend || anchor.title || anchor.label}</span>
              </span>
            ))}
            {showMirrorLine && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-4 h-0 border-t-2 border-dashed border-[#6488a8]"
                  aria-hidden="true"
                />
                <span>{t.graphMirrorLegend}</span>
              </span>
            )}
            {effectiveInterval && (
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block w-3.5 h-3 rounded-xs bg-[#d4a548]/30 border border-[#b8862b]"
                  aria-hidden="true"
                />
                <span>{t.graphIntervalLegend}</span>
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {renderGraphCanvas(false)}

      {/* Interactive Enlarge Modal for Detailed Inspection */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title || t.graphAriaDefault}
          className="fixed inset-0 z-50 bg-[#091829]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setExpanded(false)}
        >
          <div
            className="w-full max-w-4xl bg-white border border-[#cde0ef] rounded-2xl shadow-2xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderGraphCanvas(true)}
          </div>
        </div>
      )}
    </>
  );
}
