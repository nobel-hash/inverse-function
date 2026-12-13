import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export default function MathFormula({
  tex,
  displayMode = false,
  className = '',
  ariaLabel
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    try {
      katex.render(String(tex || ''), containerRef.current, {
        displayMode,
        throwOnError: false,
        strict: 'ignore',
        trust: false
      });
    } catch {
      containerRef.current.textContent = String(tex || '');
    }
  }, [tex, displayMode]);

  return (
    <span
      ref={containerRef}
      className={`katex-formula-wrap ${className}`}
      aria-label={ariaLabel || undefined}
    />
  );
}
