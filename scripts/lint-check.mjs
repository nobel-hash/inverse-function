import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import {
  AREAS,
  INVERSE_GIFT_BONUS_POINTS,
  INVERSE_TASK_IDS,
  MAX_TOTAL_POINTS,
  TASKS,
  computeScoreSummary,
  evaluateInverseRegionChoice
} from '../src/data/tasks.js';
import { compileMathExpression, diagnoseTrigFunction } from '../src/utils/mathEvaluator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function collectJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(full));
    } else if (/\.(js|jsx|mjs)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const filesToCheck = [
  path.join(ROOT_DIR, 'vite.config.js'),
  ...collectJsFiles(path.join(ROOT_DIR, 'src')),
  ...collectJsFiles(path.join(ROOT_DIR, 'scripts'))
];

let hasErrors = false;

for (const filePath of filesToCheck) {
  const source = fs.readFileSync(filePath, 'utf8');
  const loader = filePath.endsWith('.jsx') ? 'jsx' : 'js';
  try {
    transformSync(source, {
      loader,
      sourcefile: path.relative(ROOT_DIR, filePath),
      format: 'esm'
    });
  } catch (err) {
    hasErrors = true;
    console.error(`Syntaxfehler in ${path.relative(ROOT_DIR, filePath)}:`, err.message);
  }
}

// Domain integrity checks for Days 10–19
const doorNumbers = TASKS.map((t) => t.doorNumber);
const expectedDoors = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
if (JSON.stringify(doorNumbers) !== JSON.stringify(expectedDoors)) {
  hasErrors = true;
  console.error(`Erwartet exakt Tage 10–19, gefunden: ${JSON.stringify(doorNumbers)}`);
}

for (const id of ['D10', 'D11', 'D12', 'D13']) {
  const trigTask = TASKS.find((t) => t.id === id);
  if (!trigTask || trigTask.maxPoints !== 5) {
    hasErrors = true;
    console.error(`Erwartet exakt 5 Punkte bei ${id}, gefunden: ${trigTask?.maxPoints}`);
  }
}

const day14Gift = TASKS.find((t) => t.id === 'D14');
if (!day14Gift || day14Gift.type !== 'gift-day' || day14Gift.maxPoints !== 4) {
  hasErrors = true;
  console.error('Tag 14 muss ein Bonus-Geschenk (gift-day) mit exakt 4 Punkten sein.');
}

const taskPointsSum = TASKS.reduce((sum, t) => sum + t.maxPoints, 0);
if (taskPointsSum + INVERSE_GIFT_BONUS_POINTS !== 50 || MAX_TOTAL_POINTS !== 50) {
  hasErrors = true;
  console.error(
    `Maximale Gesamtpunktzahl (Aufgaben + Geschenk) muss exakt 50 sein, berechnet: ${taskPointsSum} + ${INVERSE_GIFT_BONUS_POINTS}`
  );
}
if (AREAS.A.maxPoints !== 24 || AREAS.B.maxPoints !== 26) {
  hasErrors = true;
  console.error(
    'Bereichspunkte müssen 24 (Tage 10–14 inkl. 4 Geschenk-Pkt.) und 26 (Tage 15–19 inkl. 6 Geschenk-Pkt.) betragen.'
  );
}

// Verify idempotent global 50-point score calculation + one-time +6 gift bonus
const perfectSubmitted = {};
TASKS.forEach((t) => {
  perfectSubmitted[t.id] = { earnedPoints: t.maxPoints };
});
const summary1 = computeScoreSummary(perfectSubmitted);
const summary2 = computeScoreSummary(perfectSubmitted);
if (
  summary1.areaAScore !== 24 ||
  summary1.areaBScore !== 26 ||
  summary1.giftBonusAwarded !== INVERSE_GIFT_BONUS_POINTS ||
  summary1.totalScore !== 50 ||
  summary2.totalScore !== 50
) {
  hasErrors = true;
  console.error('50-Punkte-Berechnung oder einmalige 6 Geschenk-Punkte fehlerhaft.');
}

// Verify color-coded candidate regions across all 5 inverse days (15–19): exactly 3 regions, strictly 1 valid
for (const id of INVERSE_TASK_IDS) {
  const task = TASKS.find((t) => t.id === id);
  const inv = task?.inverseConfig;
  if (!inv || !Array.isArray(inv.candidateRegions) || inv.candidateRegions.length !== 3) {
    hasErrors = true;
    console.error(`Erwartet exakt 3 farbig markierte Bereiche bei ${id}`);
    continue;
  }
  const passingRegions = inv.candidateRegions.filter(
    (reg) => evaluateInverseRegionChoice(inv, reg.id, inv.correctMonotonicity).ok
  );
  if (passingRegions.length !== 1 || passingRegions[0].id !== inv.correctRegionId) {
    hasErrors = true;
    console.error(`Bei ${id} muss exakt EIN farbiger Bereich gültig sein.`);
  }
  const wrongDir = inv.correctMonotonicity === 'increasing' ? 'decreasing' : 'increasing';
  if (evaluateInverseRegionChoice(inv, inv.correctRegionId, wrongDir).ok) {
    hasErrors = true;
    console.error(`Bei ${id} darf eine falsche Monotonierichtung nicht akzeptiert werden.`);
  }
}

// Verify Day 13 free math expression evaluator accepts equivalent sine & cosine equations for 2*sin(2*x) - 1
const day13 = TASKS.find((t) => t.id === 'D13');
const compiledSin = compileMathExpression('2*sin(2*x) - 1');
const compiledCos = compileMathExpression('2*cos(2*(x - pi/4)) - 1');
if (
  !compiledSin.ok ||
  !compiledCos.ok ||
  !diagnoseTrigFunction(compiledSin.fn, day13.targetParams, '2*sin(2*x) - 1').isMatch ||
  !diagnoseTrigFunction(compiledCos.fn, day13.targetParams, '2*cos(2*(x - pi/4)) - 1').isMatch
) {
  hasErrors = true;
  console.error('Tag-13-Mathe-Parser hat äquivalente Gleichungen nicht korrekt erkannt.');
}

if (hasErrors) {
  process.exit(1);
}

console.log(
  `Lint & Fachprüfung erfolgreich: ${filesToCheck.length} JS/JSX/MJS-Dateien geprüft, Tage 10–19 (10 Türchen: Tage 10–13 je 5 Pkt., Tag 14 +4 Bonus-Geschenk, Tage 15–19 Umkehrfunktionen + einmalig 6 Geschenk-Pkt.), exakt 50 Punkte.`
);
