/**
 * Safe recursive-descent mathematical expression parser and evaluator (pure JS, no eval).
 * Supports trig functions (sin, cos, tan), sqrt, abs, pi / π, implicit multiplication,
 * European comma decimals, and diagnostic comparison against target trig functions.
 */

const ALLOWED_FUNCTIONS = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  sqrt: Math.sqrt,
  abs: Math.abs
};

function normalizeRawExpression(raw) {
  let expr = String(raw || '').trim();
  if (!expr) return '';

  // Strip optional leading "f(x) =" or "y =" or "g(x) ="
  expr = expr.replace(/^[a-zA-Z]\s*\(\s*x\s*\)\s*=/i, '');
  expr = expr.replace(/^y\s*=/i, '');

  // Normalize unicode symbols and German decimal commas
  expr = expr
    .replace(/−|–|—/g, '-')
    .replace(/·|×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/(\d),(\d)/g, '$1.$2');

  return expr.trim();
}

function tokenize(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    // Number literal
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dotCount = 0;
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        if (expr[i] === '.') dotCount += 1;
        numStr += expr[i];
        i += 1;
      }
      if (dotCount > 1 || numStr === '.') {
        return { error: 'invalid_number' };
      }
      tokens.push({ type: 'number', value: parseFloat(numStr) });
      continue;
    }

    // Identifiers (sin, cos, tan, pi, x, etc.)
    if (/[a-zA-Z]/.test(ch)) {
      let ident = '';
      while (i < expr.length && /[a-zA-Z]/.test(expr[i])) {
        ident += expr[i];
        i += 1;
      }
      const lower = ident.toLowerCase();

      // Handle concatenated identifiers like "pisin" or "xsin" rarely, or common "pix"
      if (lower === 'pi') {
        tokens.push({ type: 'number', value: Math.PI });
      } else if (lower === 'x') {
        tokens.push({ type: 'var', value: 'x' });
      } else if (ALLOWED_FUNCTIONS[lower]) {
        tokens.push({ type: 'func', value: lower });
      } else if (lower.startsWith('pi') && lower.slice(2) === 'x') {
        tokens.push({ type: 'number', value: Math.PI });
        tokens.push({ type: 'var', value: 'x' });
      } else {
        return { error: 'unknown_identifier', detail: ident };
      }
      continue;
    }

    if ('+-*/^()'.includes(ch)) {
      tokens.push({ type: ch === '(' || ch === ')' ? ch : 'op', value: ch });
      i += 1;
      continue;
    }

    return { error: 'invalid_character', detail: ch };
  }

  // Insert implicit multiplication tokens where mathematically natural:
  // e.g. 2sin(x), 2x, 2(x+1), (x+1)(x-1), pi*x, x(x+1), sin(x)cos(x)
  const expanded = [];
  for (let idx = 0; idx < tokens.length; idx += 1) {
    const curr = tokens[idx];
    const prev = expanded.length > 0 ? expanded[expanded.length - 1] : null;
    if (prev) {
      const prevEndsValue = prev.type === 'number' || prev.type === 'var' || prev.type === ')';
      const currStartsValue =
        curr.type === 'number' ||
        curr.type === 'var' ||
        curr.type === 'func' ||
        curr.type === '(';
      if (prevEndsValue && currStartsValue) {
        expanded.push({ type: 'op', value: '*' });
      }
    }
    expanded.push(curr);
  }

  return { tokens: expanded };
}

function parseTokens(tokens) {
  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function consume() {
    const tok = tokens[pos];
    pos += 1;
    return tok;
  }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      left = { type: 'binary', op, left, right };
    }
    return left;
  }

  function parseTerm() {
    let left = parsePower();
    while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      left = { type: 'binary', op, left, right };
    }
    return left;
  }

  function parsePower() {
    let left = parseUnary();
    if (peek() && peek().type === 'op' && peek().value === '^') {
      consume();
      const right = parsePower();
      return { type: 'binary', op: '^', left, right };
    }
    return left;
  }

  function parseUnary() {
    if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const arg = parseUnary();
      return { type: 'unary', op, arg };
    }
    return parsePrimary();
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) {
      throw new Error('unexpected_end');
    }

    if (tok.type === 'number') {
      consume();
      return { type: 'number', value: tok.value };
    }

    if (tok.type === 'var') {
      consume();
      return { type: 'var', value: tok.value };
    }

    if (tok.type === 'func') {
      const fnName = consume().value;
      if (peek() && peek().type === '(') {
        consume();
        const arg = parseExpression();
        if (!peek() || peek().type !== ')') {
          throw new Error('missing_paren');
        }
        consume();
        return { type: 'call', name: fnName, arg };
      }
      // Allow shorthand like sin x
      const arg = parseUnary();
      return { type: 'call', name: fnName, arg };
    }

    if (tok.type === '(') {
      consume();
      const inner = parseExpression();
      if (!peek() || peek().type !== ')') {
        throw new Error('missing_paren');
      }
      consume();
      return inner;
    }

    throw new Error('unexpected_token');
  }

  const ast = parseExpression();
  if (pos < tokens.length) {
    throw new Error('trailing_tokens');
  }
  return ast;
}

function evalAst(node, x) {
  switch (node.type) {
    case 'number':
      return node.value;
    case 'var':
      return x;
    case 'unary': {
      const val = evalAst(node.arg, x);
      return node.op === '-' ? -val : val;
    }
    case 'binary': {
      const l = evalAst(node.left, x);
      const r = evalAst(node.right, x);
      if (node.op === '+') return l + r;
      if (node.op === '-') return l - r;
      if (node.op === '*') return l * r;
      if (node.op === '/') return r === 0 ? NaN : l / r;
      if (node.op === '^') return Math.pow(l, r);
      return NaN;
    }
    case 'call': {
      const fn = ALLOWED_FUNCTIONS[node.name];
      if (!fn) return NaN;
      return fn(evalAst(node.arg, x));
    }
    default:
      return NaN;
  }
}

/**
 * Compiles a user-entered formula string into a safe evaluator fn(x).
 */
export function compileMathExpression(rawInput) {
  const normalized = normalizeRawExpression(rawInput);
  if (!normalized) {
    return { ok: false, error: 'empty' };
  }

  const tokenized = tokenize(normalized);
  if (tokenized.error) {
    return { ok: false, error: tokenized.error, detail: tokenized.detail };
  }

  try {
    const ast = parseTokens(tokenized.tokens);
    const fn = (x) => evalAst(ast, x);
    // Quick sanity evaluation
    const testVal = fn(0.37);
    if (!Number.isFinite(testVal)) {
      return { ok: false, error: 'non_finite' };
    }
    return { ok: true, fn, normalized };
  } catch (err) {
    return { ok: false, error: err.message || 'syntax_error' };
  }
}

/**
 * Checks whether two functions f1 and f2 are mathematically identical over [-2π, 2π].
 */
export function areFunctionsEquivalent(fnA, fnB, tolerance = 1e-2) {
  const sampleCount = 64;
  const xMin = -2 * Math.PI;
  const xMax = 2 * Math.PI;
  let maxDiff = 0;

  for (let i = 0; i <= sampleCount; i += 1) {
    const x = xMin + (i / sampleCount) * (xMax - xMin);
    const yA = fnA(x);
    const yB = fnB(x);
    if (!Number.isFinite(yA) || !Number.isFinite(yB)) {
      return { match: false, maxDiff: Infinity };
    }
    const diff = Math.abs(yA - yB);
    if (diff > maxDiff) maxDiff = diff;
  }

  return { match: maxDiff <= tolerance, maxDiff };
}

/**
 * Diagnoses amplitude, vertical shift, period, and horizontal shift / trig choice
 * between a student's parsed function and a target sinusoidal function.
 */
export function diagnoseTrigFunction(studentFn, targetParams, rawExpression = '') {
  const { fnType, a: targetA, b: targetB, c: targetC, d: targetD } = targetParams;
  const targetFn = (x) =>
    fnType === 'cos'
      ? targetA * Math.cos(targetB * (x - targetC)) + targetD
      : targetA * Math.sin(targetB * (x - targetC)) + targetD;

  const eq = areFunctionsEquivalent(studentFn, targetFn, 0.03);
  if (eq.match) {
    return {
      isMatch: true,
      issues: []
    };
  }

  // Sample student function densely over [-4π, 4π] to inspect amplitude, midline, and periodicity
  const N = 320;
  const xStart = -4 * Math.PI;
  const xEnd = 4 * Math.PI;
  let minY = Infinity;
  let maxY = -Infinity;
  const ys = [];

  for (let i = 0; i <= N; i += 1) {
    const x = xStart + (i / N) * (xEnd - xStart);
    const y = studentFn(x);
    if (Number.isFinite(y)) {
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      ys.push(y);
    }
  }

  const issues = [];
  const lowerExpr = String(rawExpression || '').toLowerCase();
  const usesSinOrCos = lowerExpr.includes('sin') || lowerExpr.includes('cos');

  if (!usesSinOrCos) {
    issues.push('trigType');
  }

  const estAmplitude = (maxY - minY) / 2;
  const estMidline = (maxY + minY) / 2;

  if (Math.abs(estAmplitude - Math.abs(targetA)) > 0.15) {
    issues.push('amplitude');
  }

  if (Math.abs(estMidline - targetD) > 0.15) {
    issues.push('yShift');
  }

  // Check whether student function has the same period T = 2π / |targetB|
  const targetPeriod = (2 * Math.PI) / Math.abs(targetB);
  let periodMismatch = false;
  for (let i = 0; i < 16; i += 1) {
    const x = -Math.PI + (i / 16) * 2 * Math.PI;
    const y1 = studentFn(x);
    const y2 = studentFn(x + targetPeriod);
    if (!Number.isFinite(y1) || !Number.isFinite(y2) || Math.abs(y1 - y2) > 0.08) {
      periodMismatch = true;
      break;
    }
  }
  // Also check if student oscillates at a harmonic multiple (half-period repeats when target shouldn't)
  if (!periodMismatch) {
    let repeatsAtHalfPeriod = true;
    for (let i = 0; i < 12; i += 1) {
      const x = -Math.PI + (i / 12) * 2 * Math.PI;
      if (Math.abs(studentFn(x) - studentFn(x + targetPeriod / 2)) > 0.08) {
        repeatsAtHalfPeriod = false;
        break;
      }
    }
    if (repeatsAtHalfPeriod && Math.abs(estAmplitude) > 0.1) {
      periodMismatch = true;
    }
  }

  if (periodMismatch) {
    issues.push('period');
  }

  // If amplitude, midline, and period look fine (or alongside them), check horizontal shift / sin vs cos phase
  if (issues.length === 0 || (!issues.includes('period') && !eq.match)) {
    issues.push('phase');
  }

  return {
    isMatch: false,
    issues: Array.from(new Set(issues))
  };
}
