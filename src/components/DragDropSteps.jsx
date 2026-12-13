import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  HelpCircle,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { evaluateStepOrder } from '../data/tasks';
import { getTranslations } from '../i18n/translations';
import MathFormula from './MathFormula';

export default function DragDropSteps({
  steps,
  order,
  onOrderChange,
  orderHint,
  readOnly = false,
  lang = 'en',
  title,
  instruction,
  initialOrder
}) {
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [checkResult, setCheckResult] = useState(null);
  const cardRefs = useRef([]);
  const touchDragRef = useRef(null);

  const t = getTranslations(lang);
  const stepMap = new Map(steps.map((step) => [step.id, step]));
  const correctOrder = steps.map((step) => step.id);

  function reorderItems(fromIndex, toIndex) {
    if (
      readOnly ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= order.length ||
      toIndex >= order.length
    ) {
      return;
    }
    const next = [...order];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onOrderChange(next);
    setCheckResult(null);
  }

  function moveByButton(index, delta) {
    const targetIndex = index + delta;
    if (targetIndex < 0 || targetIndex >= order.length) {
      return;
    }
    reorderItems(index, targetIndex);
    window.requestAnimationFrame(() => {
      if (cardRefs.current[targetIndex]) {
        cardRefs.current[targetIndex].focus();
      }
    });
  }

  function handleKeyDown(event, index) {
    if (readOnly) return;
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveByButton(index, -1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveByButton(index, 1);
    }
  }

  // Desktop HTML5 Drag-and-Drop handlers
  function handleDragStart(event, index) {
    if (readOnly) return;
    setDraggedIndex(index);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(index));
  }

  function handleDragOver(event, index) {
    if (readOnly) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  }

  function handleDrop(event, dropIndex) {
    if (readOnly) return;
    event.preventDefault();
    const sourceIndex =
      draggedIndex !== null ? draggedIndex : Number(event.dataTransfer.getData('text/plain'));
    if (Number.isInteger(sourceIndex)) {
      reorderItems(sourceIndex, dropIndex);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  }

  function handleDragEnd() {
    setDraggedIndex(null);
    setDragOverIndex(null);
  }

  // Mobile / Touch Drag-and-Drop handlers (bound to grip handle)
  function handleTouchStart(event, index) {
    if (readOnly) return;
    touchDragRef.current = index;
    setDraggedIndex(index);
    setDragOverIndex(index);
  }

  function handleTouchMove(event) {
    if (readOnly || touchDragRef.current === null) return;
    const touch = event.touches && event.touches[0];
    if (!touch) return;
    const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
    const cardEl = targetEl ? targetEl.closest('[data-step-index]') : null;
    if (!cardEl) return;
    const overIndex = Number(cardEl.getAttribute('data-step-index'));
    if (Number.isInteger(overIndex) && overIndex !== touchDragRef.current) {
      reorderItems(touchDragRef.current, overIndex);
      touchDragRef.current = overIndex;
      setDraggedIndex(overIndex);
      setDragOverIndex(overIndex);
    }
  }

  function handleTouchEnd() {
    touchDragRef.current = null;
    setDraggedIndex(null);
    setDragOverIndex(null);
  }

  function handleCheckOrder() {
    const result = evaluateStepOrder(order, correctOrder, 3);
    setCheckResult(result);
  }

  function handleResetOrder() {
    if (readOnly || !Array.isArray(initialOrder)) return;
    onOrderChange([...initialOrder]);
    setCheckResult(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-[#0c2138]">{title}</h3>
          <p className="mt-1 text-sm text-[#46607a]">{instruction}</p>
        </div>
        {!readOnly && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetOrder}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#163759] bg-white border border-[#cde0ef] rounded-lg hover:bg-[#f2f8fd] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.resetOrderBtn}
            </button>
            <button
              type="button"
              onClick={handleCheckOrder}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-[#0c2138] bg-[#fbf5e7] border border-[#dfc07a] rounded-lg hover:bg-[#f5e8c8] cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#9a6e1d]" aria-hidden="true" />
              {t.checkOrderBtn}
            </button>
          </div>
        )}
      </div>

      {/* Step Cards List */}
      <ol className="space-y-2.5" aria-label={t.sortableListAria}>
        {order.map((stepId, index) => {
          const step = stepMap.get(stepId);
          if (!step) return null;

          const isDragging = draggedIndex === index;
          const isDragOver = dragOverIndex === index && draggedIndex !== index;
          const expectedIndex = correctOrder.indexOf(stepId);
          const isCorrectSlot = readOnly && expectedIndex === index;

          let cardStyle = 'bg-white border-[#cde0ef] hover:border-[#7ca7cc]';
          if (readOnly) {
            cardStyle = isCorrectSlot
              ? 'bg-[#eef7f3] border-[#a8d5c0]'
              : 'bg-[#fdf4f4] border-[#ecc3c5]';
          } else if (isDragging) {
            cardStyle = 'bg-[#f1f8fe] border-[#163759] shadow-md opacity-85';
          } else if (isDragOver) {
            cardStyle = 'bg-[#fbf5e7] border-[#b8862b] border-dashed';
          }

          return (
            <li
              key={stepId}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-step-index={index}
              tabIndex={readOnly ? -1 : 0}
              onKeyDown={(e) => handleKeyDown(e, index)}
              draggable={!readOnly}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={`rounded-xl border p-3.5 sm:p-4 transition-all ${cardStyle} ${
                !readOnly ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
              aria-label={t.positionAria(index + 1, order.length, step.text)}
            >
              <div className="flex items-start gap-3">
                {/* Grip & Index */}
                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                  {!readOnly && (
                    <div
                      className="drag-grip-touch flex items-center justify-center w-9 h-9 rounded-lg text-[#46607a] hover:text-[#0c2138] hover:bg-[#e8f3fc] cursor-grab"
                      onTouchStart={(e) => handleTouchStart(e, index)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      title={t.dragGripTitle}
                      aria-hidden="true"
                    >
                      <GripVertical className="w-4 h-4" />
                    </div>
                  )}
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-md text-xs font-semibold font-mono-tabular ${
                      readOnly
                        ? isCorrectSlot
                          ? 'bg-[#124a38] text-white'
                          : 'bg-[#a61e22] text-white'
                        : 'bg-[#0c2138] text-white'
                    }`}
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Step Mathematical Calculation Content (KaTeX) */}
                <div className="flex-1 min-w-0 overflow-x-auto py-0.5">
                  {step.tex ? (
                    <MathFormula
                      tex={step.tex}
                      displayMode
                      className="text-[15px] sm:text-base text-[#0c2138]"
                      ariaLabel={step.text}
                    />
                  ) : (
                    <p className="font-mono-tabular text-sm sm:text-[15px] leading-relaxed text-[#0c2138] break-words">
                      {step.text}
                    </p>
                  )}
                  {readOnly && (
                    <p
                      className={`mt-1.5 text-xs font-medium inline-flex items-center gap-1.5 ${
                        isCorrectSlot ? 'text-[#124a38]' : 'text-[#a61e22]'
                      }`}
                    >
                      {isCorrectSlot ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {t.correctPosition}
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {t.wrongPosition}
                        </>
                      )}
                    </p>
                  )}
                </div>

                {/* Accessible Up/Down Move Buttons */}
                {!readOnly && (
                  <div className="flex flex-col sm:flex-row items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveByButton(index, -1)}
                      disabled={index === 0}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#cde0ef] bg-[#f7fbff] text-[#0c2138] hover:bg-[#e6f2fc] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      aria-label={t.moveUpAria(index + 1)}
                      title={t.moveUpTitle}
                    >
                      <ArrowUp className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveByButton(index, 1)}
                      disabled={index === order.length - 1}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#cde0ef] bg-[#f7fbff] text-[#0c2138] hover:bg-[#e6f2fc] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      aria-label={t.moveDownAria(index + 1)}
                      title={t.moveDownTitle}
                    >
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {!readOnly && <p className="text-xs text-[#46607a]">{t.dragUsageNote}</p>}

      {/* Pre-submission Order Check Feedback */}
      {!readOnly && checkResult && (
        <div
          role="status"
          className={`rounded-xl border p-3.5 text-sm flex items-start gap-2.5 ${
            checkResult.isExact
              ? 'bg-[#eef7f3] border-[#a8d5c0] text-[#124a38]'
              : 'bg-[#fbf5e7] border-[#e5c478] text-[#6d490d]'
          }`}
        >
          {checkResult.isExact ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#124a38]" aria-hidden="true" />
          ) : (
            <HelpCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#9a6e1d]" aria-hidden="true" />
          )}
          <p className="leading-relaxed">
            {checkResult.isExact
              ? t.checkOrderExact
              : t.checkOrderPartial(checkResult.exactMatches, checkResult.total, orderHint)}
          </p>
        </div>
      )}
    </div>
  );
}
