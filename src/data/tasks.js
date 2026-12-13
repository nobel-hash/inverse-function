export const MAX_TOTAL_POINTS = 50;
export const INVERSE_GIFT_BONUS_POINTS = 6;
export const INVERSE_TASK_IDS = ['D15', 'D16', 'D17', 'D18', 'D19'];

export const AREAS = {
  A: {
    id: 'A',
    title: 'Bereich A: Trigonometrie & Wochen-Geschenk',
    titleEn: 'Section A: Trigonometry & Week 2 Gift',
    shortTitle: 'Trigonometrie & Bonus',
    shortTitleEn: 'Trigonometry & Bonus',
    subtitle: 'Graphen konstruieren, Gleichungen bestimmen & Bonus-Geschenk (Tage 10–14)',
    subtitleEn: 'Construct graphs, determine equations & bonus gift (Days 10–14)',
    maxPoints: 24,
    taskIds: ['D10', 'D11', 'D12', 'D13', 'D14']
  },
  B: {
    id: 'B',
    title: 'Bereich B: Umkehrfunktionen & Belohnung',
    titleEn: 'Section B: Inverse Functions & Reward',
    shortTitle: 'Umkehrfunktionen',
    shortTitleEn: 'Inverse Functions',
    subtitle: '5 Funktionstypen (Tage 15–19) + einmalig 6 Geschenk-Punkte',
    subtitleEn: '5 function types (Days 15–19) + one-time 6 gift points',
    maxPoints: 26,
    taskIds: INVERSE_TASK_IDS
  }
};

export const TASKS = [
  // =========================================================================
  // TAG 10 – SINUSFUNKTION: GRAPH KONSTRUIEREN (5 Punkte)
  // =========================================================================
  {
    id: 'D10',
    doorNumber: 10,
    area: 'A',
    type: 'trig-builder',
    fnType: 'sin',
    title: 'Sinusfunktion – Graph konstruieren',
    titleEn: 'Sine Function – Construct the Graph',
    shortLabel: 'Sinusgraph',
    shortLabelEn: 'Sine Graph',
    maxPoints: 5,
    equationDisplay: {
      tex: 'f(x) = 2 \\cdot \\sin\\!\\left(x - \\frac{\\pi}{2}\\right) + 1',
      plain: 'f(x) = 2 · sin(x − π/2) + 1'
    },
    prompt:
      'Konstruiere den Graphen der vorgegebenen Sinusfunktion direkt über die Ankerpunkte im Graphen oder mithilfe der Regler für Amplitude, Periodenlänge, x- und y-Verschiebung.',
    promptEn:
      'Construct the graph of the given sine function by dragging the anchor points directly on the graph or using the sliders for amplitude, period, x-shift, and y-shift.',
    targetParams: {
      fnType: 'sin',
      a: 2,
      b: 1,
      c: Math.PI / 2,
      d: 1
    },
    initialParams: {
      a: 1,
      b: 1,
      c: 0,
      d: 0
    },
    fullSolution: {
      summary:
        'Amplitude a = 2, Frequenzfaktor b = 1 (Standardperiode T = 2π), Verschiebung um π/2 nach rechts (c = π/2) und um 1 nach oben (d = 1).',
      summaryEn:
        'Amplitude a = 2, frequency factor b = 1 (standard period T = 2π), shifted π/2 to the right (c = π/2) and 1 unit upward (d = 1).',
      keyResult: 'a = 2 · b = 1 (T = 2π) · c = π/2 · d = 1',
      keyResultEn: 'a = 2 · b = 1 (T = 2π) · c = π/2 · d = 1'
    }
  },

  // =========================================================================
  // TAG 11 – KOSINUSFUNKTION: GRAPH KONSTRUIEREN (5 Punkte)
  // =========================================================================
  {
    id: 'D11',
    doorNumber: 11,
    area: 'A',
    type: 'trig-builder',
    fnType: 'cos',
    title: 'Kosinusfunktion – Graph konstruieren',
    titleEn: 'Cosine Function – Construct the Graph',
    shortLabel: 'Kosinusgraph',
    shortLabelEn: 'Cosine Graph',
    maxPoints: 5,
    equationDisplay: {
      tex: 'f(x) = 2 \\cdot \\cos(2x) - 1',
      plain: 'f(x) = 2 · cos(2x) − 1'
    },
    prompt:
      'Konstruiere den Graphen der vorgegebenen Kosinusfunktion über die Ankerpunkte direkt im Graphen oder über die Regler und vergleiche ihn mit der Sinusfunktion.',
    promptEn:
      'Construct the graph of the given cosine function by dragging the anchor points directly on the graph or using the sliders, and compare it with sine.',
    targetParams: {
      fnType: 'cos',
      a: 2,
      b: 2,
      c: 0,
      d: -1
    },
    initialParams: {
      a: 1,
      b: 1,
      c: 0,
      d: 0
    },
    fullSolution: {
      summary:
        'Amplitude a = 2, Frequenzfaktor b = 2 (Periodenlänge T = π), keine x-Verschiebung (c = 0, Hochpunkt auf der y-Achse bei (0 | 1)) und Verschiebung um 1 nach unten (d = −1).',
      summaryEn:
        'Amplitude a = 2, frequency factor b = 2 (period T = π), no horizontal shift (c = 0, maximum on the y-axis at (0, 1)), and shifted 1 unit downward (d = −1).',
      keyResult: 'a = 2 · b = 2 (T = π) · c = 0 · d = −1',
      keyResultEn: 'a = 2 · b = 2 (T = π) · c = 0 · d = −1'
    }
  },

  // =========================================================================
  // TAG 12 – FUNKTIONSGLEICHUNG ANHAND EINES GRAPHEN (MULTIPLE CHOICE, 5 Punkte)
  // =========================================================================
  {
    id: 'D12',
    doorNumber: 12,
    area: 'A',
    type: 'trig-mc',
    title: 'Funktionsgleichung bestimmen (Multiple Choice)',
    titleEn: 'Identify the Function Equation (Multiple Choice)',
    shortLabel: 'Graph ablesen',
    shortLabelEn: 'Read the Graph',
    maxPoints: 5,
    equationDisplay: {
      tex: 'f(x) = \\;?',
      plain: 'Sinus- oder Kosinusgraph analysieren',
      plainEn: 'Analyze sine or cosine graph'
    },
    prompt:
      'Untersuche den vorgegebenen Graphen hinsichtlich Amplitude, Periodenlänge, Verschiebungen sowie Sinus/Kosinus und wähle die passende Funktionsgleichung.',
    promptEn:
      'Examine the given graph for amplitude, period, shifts, and sine vs. cosine, then choose the matching function equation.',
    targetParams: {
      fnType: 'cos',
      a: 2,
      b: 0.5,
      c: Math.PI / 2,
      d: 1
    },
    correctOptionId: 'opt_b',
    options: [
      {
        id: 'opt_a',
        label: 'A',
        tex: 'f(x) = 2 \\cdot \\sin\\!\\left(\\frac{1}{2}\\left(x - \\frac{\\pi}{2}\\right)\\right) + 1',
        plain: 'f(x) = 2·sin(0.5(x − π/2)) + 1',
        params: { fnType: 'sin', a: 2, b: 0.5, c: Math.PI / 2, d: 1 },
        feedback:
          'Amplitude (2), Periodenlänge (4π) und y-Verschiebung (+1) stimmen, aber prüfe die Wahl zwischen Sinus und Kosinus: Bei x = π/2 liegt ein Hochpunkt (y = 3), während sin(0) = 0 auf der Mittellinie y = 1 läge.',
        feedbackEn:
          'Amplitude (2), period (4π), and vertical shift (+1) match, but check sine vs. cosine: at x = π/2 the graph reaches a maximum (y = 3), whereas sin(0) = 0 would lie on the midline y = 1.'
      },
      {
        id: 'opt_b',
        label: 'B',
        tex: 'f(x) = 2 \\cdot \\cos\\!\\left(\\frac{1}{2}\\left(x - \\frac{\\pi}{2}\\right)\\right) + 1',
        plain: 'f(x) = 2·cos(0.5(x − π/2)) + 1',
        params: { fnType: 'cos', a: 2, b: 0.5, c: Math.PI / 2, d: 1 },
        feedback:
          'Genau richtig! Der Graph ist eine Kosinusfunktion mit Amplitude 2, Mittellinie y = 1, Periodenlänge 4π (b = 1/2) und Hochpunkt bei x = π/2.',
        feedbackEn:
          'Exactly right! The graph is a cosine function with amplitude 2, midline y = 1, period 4π (b = 1/2), and maximum at x = π/2.'
      },
      {
        id: 'opt_c',
        label: 'C',
        tex: 'f(x) = 2 \\cdot \\cos\\!\\left(2\\left(x - \\frac{\\pi}{2}\\right)\\right) + 1',
        plain: 'f(x) = 2·cos(2(x − π/2)) + 1',
        params: { fnType: 'cos', a: 2, b: 2, c: Math.PI / 2, d: 1 },
        feedback:
          'Kosinus, Amplitude (2) und y-Verschiebung (+1) passen, aber prüfe die Periodenlänge: Mit b = 2 wäre T = 2π/2 = π. Im Graphen liegt der Abstand zwischen Hochpunkt (π/2) und Tiefpunkt (−3π/2) jedoch bei 2π, also T = 4π (b = 1/2).',
        feedbackEn:
          'Cosine, amplitude (2), and vertical shift (+1) match, but check the period: b = 2 gives T = π, whereas the graph goes from maximum (π/2) to minimum (−3π/2) in distance 2π, meaning T = 4π (b = 1/2).'
      },
      {
        id: 'opt_d',
        label: 'D',
        tex: 'f(x) = 2 \\cdot \\cos\\!\\left(\\frac{1}{2}\\left(x + \\frac{\\pi}{2}\\right)\\right) + 1',
        plain: 'f(x) = 2·cos(0.5(x + π/2)) + 1',
        params: { fnType: 'cos', a: 2, b: 0.5, c: -Math.PI / 2, d: 1 },
        feedback:
          'Achte auf das Vorzeichen der x-Verschiebung: (x + π/2) verschiebt den Hochpunkt nach links auf x = −π/2. Im vorgegebenen Graphen liegt der Hochpunkt jedoch rechts bei x = +π/2.',
        feedbackEn:
          'Watch the sign of the horizontal shift: (x + π/2) shifts the maximum left to x = −π/2, whereas the shown graph has its maximum on the right at x = +π/2.'
      },
      {
        id: 'opt_e',
        label: 'E',
        tex: 'f(x) = 3 \\cdot \\cos\\!\\left(\\frac{1}{2}\\left(x - \\frac{\\pi}{2}\\right)\\right) - 1',
        plain: 'f(x) = 3·cos(0.5(x − π/2)) − 1',
        params: { fnType: 'cos', a: 3, b: 0.5, c: Math.PI / 2, d: -1 },
        feedback:
          'Prüfe Hochpunkt (y = 3) und Tiefpunkt (y = −1): Die Mittellinie liegt bei d = (3 + (−1))/2 = +1 (nicht −1) und die Amplitude beträgt a = (3 − (−1))/2 = 2 (nicht 3).',
        feedbackEn:
          'Check the maximum (y = 3) and minimum (y = −1): the midline is d = (3 + (−1))/2 = +1 (not −1), and the amplitude is a = (3 − (−1))/2 = 2 (not 3).'
      }
    ],
    fullSolution: {
      summary:
        'Hochpunkt bei (π/2 | 3) und Tiefpunkt bei (−3π/2 | −1) liefern Mittellinie d = 1, Amplitude a = 2, Periodenlänge T = 4π (b = 1/2) und eine um π/2 nach rechts verschobene Kosinusfunktion.',
      summaryEn:
        'Maximum at (π/2, 3) and minimum at (−3π/2, −1) give midline d = 1, amplitude a = 2, period T = 4π (b = 1/2), and a cosine function shifted π/2 to the right.',
      keyResult: 'f(x) = 2 · cos(0.5(x − π/2)) + 1',
      keyResultEn: 'f(x) = 2 · cos(0.5(x − π/2)) + 1'
    }
  },

  // =========================================================================
  // TAG 13 – FUNKTIONSGLEICHUNG SELBSTSTÄNDIG BESTIMMEN (FREIE EINGABE, 5 Punkte)
  // =========================================================================
  {
    id: 'D13',
    doorNumber: 13,
    area: 'A',
    type: 'trig-input',
    title: 'Funktionsgleichung selbstständig bestimmen',
    titleEn: 'Determine the Function Equation Yourself',
    shortLabel: 'Freie Eingabe',
    shortLabelEn: 'Free Formula Input',
    maxPoints: 5,
    equationDisplay: {
      tex: 'f(x) = \\;\\text{?}',
      plain: 'Eigene Funktionsgleichung eingeben',
      plainEn: 'Enter your own function equation'
    },
    prompt:
      'Bestimme die vollständige Funktionsgleichung des abgebildeten Graphen selbstständig und gib sie mathematisch ein. Jede äquivalente Darstellung wird automatisch erkannt.',
    promptEn:
      'Determine the full equation of the plotted graph yourself and enter it mathematically. Any mathematically equivalent formula is automatically accepted.',
    targetParams: {
      fnType: 'sin',
      a: 2,
      b: 2,
      c: 0,
      d: -1
    },
    canonicalTex: 'f(x) = 2 \\cdot \\sin(2x) - 1',
    fullSolution: {
      summary:
        'Steigender Mittelliniendurchgang bei (0 | −1) zeigt eine unverschobene Sinusfunktion (c = 0) mit Mittellinie d = −1. Hochpunkt bei (π/4 | 1) und Tiefpunkt bei (3π/4 | −3) ergeben Amplitude a = 2 und Periodenlänge T = π (b = 2).',
      summaryEn:
        'A rising midline crossing at (0, −1) reveals an unshifted sine function (c = 0) with midline d = −1. Maximum at (π/4, 1) and minimum at (3π/4, −3) give amplitude a = 2 and period T = π (b = 2).',
      keyResult: 'f(x) = 2 · sin(2x) − 1',
      keyResultEn: 'f(x) = 2 · sin(2x) − 1'
    }
  },

  // =========================================================================
  // TAG 14 – BONUS-GESCHENK: ZWEITE WOCHE GESCHAFFT! (4 Punkte)
  // =========================================================================
  {
    id: 'D14',
    doorNumber: 14,
    area: 'A',
    type: 'gift-day',
    title: 'Bonus-Geschenk – Zweite Woche geschafft!',
    titleEn: 'Bonus Gift – Second Week Completed!',
    shortLabel: 'Wochen-Geschenk',
    shortLabelEn: 'Week 2 Bonus Gift',
    maxPoints: 4,
    equationDisplay: {
      tex: '+4\\text{ Pkt.}',
      plain: 'Bonus-Geschenk (+4 Pkt.)',
      plainEn: 'Bonus Gift (+4 pts)'
    },
    prompt:
      'Jo! Zweite Woche im Kalender geschafft! Öffne dein Bonus-Geschenk und sichere dir 4 zusätzliche Punkte, bevor ab Tag 15 die Umkehrfunktionen starten.',
    promptEn:
      'Yay! Second week of the calendar completed! Unwrap your bonus gift to claim 4 extra points before continuing with Inverse Functions starting on Day 15.'
  },

  // =========================================================================
  // TAG 15 – UMKEHRFUNKTION: LINEARE FUNKTION (4 Punkte)
  // =========================================================================
  {
    id: 'D15',
    doorNumber: 15,
    area: 'B',
    type: 'inverse-day',
    title: 'Umkehrfunktion – Lineare Funktion',
    titleEn: 'Inverse Function – Linear Function',
    shortLabel: 'Lineare Funktion',
    shortLabelEn: 'Linear Function',
    maxPoints: 4,
    equationDisplay: {
      tex: 'f(x) = x + 4',
      plain: 'f(x) = x + 4'
    },
    prompt:
      'Im Graphen sind drei farbig markierte Bereiche vorgegeben – nur ein einziger ist der richtige maximale Bereich für die Umkehrfunktion. Wähle zuerst den richtigen Bereich aus; erst danach werden die Schritte zur Umkehrung freigeschaltet.',
    promptEn:
      'Three color-coded regions are marked on the graph — only one is the correct maximal domain for inversion. First select and verify the right region; only then will the inversion steps unlock.',
    inverseConfig: {
      letter: 'A',
      name: 'Lineare Funktion',
      nameEn: 'Linear Function',
      fnTex: 'f(x) = x + 4',
      invTex: 'f^{-1}(x) = x - 4',
      graphKey: 'linear',
      graphRange: { xMin: -6, xMax: 6, yMin: -6, yMax: 6, trigTicks: false },
      correctRegionId: 'lin_amber',
      correctMonotonicity: 'increasing',
      candidateRegions: [
        {
          id: 'lin_blue',
          tag: '1',
          color: '#2563eb',
          colorName: 'Blau',
          colorNameEn: 'Blue',
          tex: 'I_1 = [-4, 0]',
          plain: 'I₁ = [−4, 0]',
          range: [-4, 0],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Der blaue Bereich [−4, 0] schränkt die lineare Funktion unnötig stark ein: Da f(x) = x + 4 überall die konstante Steigung m = 1 besitzt, ist sie auf ganz ℝ eindeutig umkehrbar.',
          feedbackEn:
            'The blue region [−4, 0] restricts the linear function unnecessarily: since f(x) = x + 4 has constant slope m = 1 everywhere, it is uniquely invertible on all of ℝ.'
        },
        {
          id: 'lin_amber',
          tag: '2',
          color: '#d97706',
          colorName: 'Orange',
          colorNameEn: 'Amber',
          tex: 'I_2 = (-\\infty, +\\infty) = \\mathbb{R}',
          plain: 'I₂ = (−∞, +∞) = ℝ',
          range: [-10, 10],
          leftUnbounded: true,
          rightUnbounded: true,
          leftOpen: true,
          rightOpen: true,
          feedback:
            'Richtig! Der orangefarbene Bereich ℝ = (−∞, +∞) deckt die gesamte lineare Funktion f(x) = x + 4 ab, da sie überall streng monoton steigend und eindeutig umkehrbar ist.',
          feedbackEn:
            'Correct! The amber region ℝ = (−∞, +∞) covers the entire linear function f(x) = x + 4, which is strictly increasing and uniquely invertible everywhere.'
        },
        {
          id: 'lin_purple',
          tag: '3',
          color: '#7c3aed',
          colorName: 'Violett',
          colorNameEn: 'Purple',
          tex: 'I_3 = [1, 5]',
          plain: 'I₃ = [1, 5]',
          range: [1, 5],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Der violette Bereich [1, 5] erfasst nur ein kleines Teilstück. Eine lineare Funktion mit Steigung m ≠ 0 muss nicht eingeschränkt werden – wähle den gesamten Definitionsbereich ℝ.',
          feedbackEn:
            'The purple region [1, 5] only covers a small piece. A linear function with slope m ≠ 0 needs no restriction — choose the full domain ℝ.'
        }
      ],
      correctDomainId: 'dom_r',
      correctRangeId: 'ran_r',
      domainOptions: [
        { id: 'dom_r', tex: 'D(f) = \\mathbb{R}' },
        { id: 'dom_pos', tex: 'D(f) = [0, \\infty)' },
        { id: 'dom_m4', tex: 'D(f) = [-4, \\infty)' }
      ],
      rangeOptions: [
        { id: 'ran_r', tex: 'W(f) = \\mathbb{R}' },
        { id: 'ran_4', tex: 'W(f) = [4, \\infty)' },
        { id: 'ran_pos', tex: 'W(f) = [0, \\infty)' }
      ],
      steps: [
        {
          id: 'inva_s1',
          tex: '\\text{Funktionsgleichung aufschreiben: }\\; y = x + 4',
          texEn: '\\text{Write the equation: }\\; y = x + 4',
          text: 'Funktionsgleichung aufschreiben: y = x + 4',
          textEn: 'Write the equation: y = x + 4'
        },
        {
          id: 'inva_s2',
          tex: '\\text{Nach } x \\text{ auflösen: }\\; y = x + 4 \\;\\mid -4 \\implies y - 4 = x',
          texEn: '\\text{Solve for } x\\text{: }\\; y = x + 4 \\;\\mid -4 \\implies y - 4 = x',
          text: 'Nach x auflösen: y = x + 4 | −4 ⇒ y − 4 = x',
          textEn: 'Solve for x: y = x + 4 | −4 ⇒ y − 4 = x'
        },
        {
          id: 'inva_s3',
          tex: '\\text{Variablen } x \\text{ und } y \\text{ vertauschen: }\\; f^{-1}(x) = x - 4',
          texEn: '\\text{Swap variables } x \\text{ and } y\\text{: }\\; f^{-1}(x) = x - 4',
          text: 'Variablen x und y vertauschen: f⁻¹(x) = x − 4',
          textEn: 'Swap variables x and y: f⁻¹(x) = x − 4'
        },
        {
          id: 'inva_s4',
          tex: '\\text{Bereiche vertauschen: }\\; D(f^{-1}) = W(f) = \\mathbb{R}, \\quad W(f^{-1}) = D(f) = \\mathbb{R}',
          texEn: '\\text{Swap domain and range: }\\; D(f^{-1}) = W(f) = \\mathbb{R}, \\quad W(f^{-1}) = D(f) = \\mathbb{R}',
          text: 'Definitions- und Wertebereich vertauschen: D(f⁻¹) = W(f) = ℝ, W(f⁻¹) = D(f) = ℝ',
          textEn: 'Swap domain and range: D(f⁻¹) = W(f) = ℝ, W(f⁻¹) = D(f) = ℝ'
        }
      ],
      initialOrder: ['inva_s3', 'inva_s1', 'inva_s4', 'inva_s2'],
      orderHint:
        'Schreibe zuerst y = x + 4 auf, löse nach x auf, vertausche x und y und gib zuletzt D(f⁻¹) und W(f⁻¹) an.',
      orderHintEn:
        'Write y = x + 4 first, solve for x, swap x and y, and finish by stating D(f⁻¹) and W(f⁻¹).'
    }
  },

  // =========================================================================
  // TAG 16 – UMKEHRFUNKTION: QUADRATISCHE FUNKTION (4 Punkte)
  // =========================================================================
  {
    id: 'D16',
    doorNumber: 16,
    area: 'B',
    type: 'inverse-day',
    title: 'Umkehrfunktion – Quadratische Funktion',
    titleEn: 'Inverse Function – Quadratic Function',
    shortLabel: 'Quadratische Funktion',
    shortLabelEn: 'Quadratic Function',
    maxPoints: 4,
    equationDisplay: {
      tex: 'f(x) = x^2 - 1',
      plain: 'f(x) = x² − 1'
    },
    prompt:
      'Untersuche die drei farbig markierten Bereiche im Parabel-Graphen. Nur ein einziger Bereich ist streng monoton und damit eindeutig umkehrbar – wähle diesen aus, um die Umkehrung freizuschalten.',
    promptEn:
      'Inspect the three color-coded regions on the parabola graph. Only one region is strictly monotonic and uniquely invertible — select and verify it to unlock the inversion steps.',
    inverseConfig: {
      letter: 'B',
      name: 'Quadratische Funktion',
      nameEn: 'Quadratic Function',
      fnTex: 'f(x) = x^2 - 1',
      invTex: 'f^{-1}(x) = \\sqrt{x + 1}',
      graphKey: 'quadratic',
      graphRange: { xMin: -3.5, xMax: 5.5, yMin: -3.5, yMax: 5.5, trigTicks: false },
      correctRegionId: 'quad_purple',
      correctMonotonicity: 'increasing',
      candidateRegions: [
        {
          id: 'quad_blue',
          tag: '1',
          color: '#2563eb',
          colorName: 'Blau',
          colorNameEn: 'Blue',
          tex: 'I_1 = [-2, 2]',
          plain: 'I₁ = [−2, 2]',
          range: [-2, 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Der blaue Bereich [−2, 2] enthält den Scheitelpunkt x = 0 im Inneren: Links fällt die Parabel, rechts steigt sie (z. B. f(−1) = f(1) = 0) – nicht eindeutig umkehrbar!',
          feedbackEn:
            'The blue region [−2, 2] contains the vertex x = 0 inside: the parabola decreases on the left and increases on the right (e.g., f(−1) = f(1) = 0) — not uniquely invertible!'
        },
        {
          id: 'quad_amber',
          tag: '2',
          color: '#d97706',
          colorName: 'Orange',
          colorNameEn: 'Amber',
          tex: 'I_2 = (-\\infty, +\\infty) = \\mathbb{R}',
          plain: 'I₂ = (−∞, +∞) = ℝ',
          range: [-5, 7],
          leftUnbounded: true,
          rightUnbounded: true,
          leftOpen: true,
          rightOpen: true,
          feedback:
            'Auf dem gesamten orangefarbenen Bereich ℝ ist f(x) = x² − 1 nicht monoton (erst fallend, ab x = 0 steigend) und somit nicht umkehrbar.',
          feedbackEn:
            'On the full amber region ℝ, f(x) = x² − 1 is not monotonic (decreasing then increasing after x = 0) and therefore cannot be inverted.'
        },
        {
          id: 'quad_purple',
          tag: '3',
          color: '#7c3aed',
          colorName: 'Violett',
          colorNameEn: 'Purple',
          tex: 'I_3 = [0, +\\infty)',
          plain: 'I₃ = [0, +∞)',
          range: [0, 7],
          leftUnbounded: false,
          rightUnbounded: true,
          leftOpen: false,
          rightOpen: true,
          feedback:
            'Richtig! Ab dem Scheitelpunkt x = 0 ist f(x) = x² − 1 auf dem violetten Bereich [0, +∞) streng monoton steigend und eindeutig umkehrbar.',
          feedbackEn:
            'Correct! Starting at the vertex x = 0, f(x) = x² − 1 is strictly increasing and uniquely invertible on the purple region [0, +∞).'
        }
      ],
      correctDomainId: 'q_dom_0',
      correctRangeId: 'q_ran_m1',
      domainOptions: [
        { id: 'q_dom_0', tex: 'D(f) = [0, \\infty)' },
        { id: 'q_dom_m1', tex: 'D(f) = [-1, \\infty)' },
        { id: 'q_dom_r', tex: 'D(f) = \\mathbb{R}' }
      ],
      rangeOptions: [
        { id: 'q_ran_0', tex: 'W(f) = [0, \\infty)' },
        { id: 'q_ran_m1', tex: 'W(f) = [-1, \\infty)' },
        { id: 'q_ran_r', tex: 'W(f) = \\mathbb{R}' }
      ],
      steps: [
        {
          id: 'invb_s1',
          tex: '\\text{Funktionsgleichung aufschreiben: }\\; y = x^2 - 1',
          texEn: '\\text{Write the equation: }\\; y = x^2 - 1',
          text: 'Funktionsgleichung aufschreiben: y = x² − 1',
          textEn: 'Write the equation: y = x² − 1'
        },
        {
          id: 'invb_s2',
          tex: '\\text{Nach } x \\text{ auflösen: }\\; y = x^2 - 1 \\;\\mid +1 \\implies y + 1 = x^2 \\;\\mid \\sqrt{\\phantom{x}} \\implies \\pm\\sqrt{y + 1} = x',
          texEn: '\\text{Solve for } x\\text{: }\\; y = x^2 - 1 \\;\\mid +1 \\implies y + 1 = x^2 \\;\\mid \\sqrt{\\phantom{x}} \\implies \\pm\\sqrt{y + 1} = x',
          text: 'Nach x auflösen: y + 1 = x² ⇒ ±√(y + 1) = x',
          textEn: 'Solve for x: y + 1 = x² ⇒ ±√(y + 1) = x'
        },
        {
          id: 'invb_s3',
          tex: '\\text{Positive Wurzel wählen: Da } x \\ge 0 \\text{ gilt, ist nur } x = +\\sqrt{y + 1} \\text{ zulässig.}',
          texEn: '\\text{Select the positive root: Since } x \\ge 0\\text{, only } x = +\\sqrt{y + 1} \\text{ is valid.}',
          text: 'Positive Wurzel auswählen: Da x ≥ 0 vorausgesetzt wird, wird ausschließlich die positive Wurzel verwendet.',
          textEn: 'Select the positive root: Since x ≥ 0 is assumed, only the positive square root is used.'
        },
        {
          id: 'invb_s4',
          tex: '\\text{Variablen } x \\text{ und } y \\text{ vertauschen: }\\; f^{-1}(x) = \\sqrt{x + 1}',
          texEn: '\\text{Swap variables } x \\text{ and } y\\text{: }\\; f^{-1}(x) = \\sqrt{x + 1}',
          text: 'Variablen x und y vertauschen: f⁻¹(x) = √(x + 1)',
          textEn: 'Swap variables x and y: f⁻¹(x) = √(x + 1)'
        },
        {
          id: 'invb_s5',
          tex: '\\text{Bereiche vertauschen: }\\; D(f^{-1}) = W(f) = [-1, \\infty), \\quad W(f^{-1}) = D(f) = [0, \\infty)',
          texEn: '\\text{Swap domain and range: }\\; D(f^{-1}) = W(f) = [-1, \\infty), \\quad W(f^{-1}) = D(f) = [0, \\infty)',
          text: 'Definitions- und Wertebereich vertauschen: D(f⁻¹) = [−1, ∞), W(f⁻¹) = [0, ∞)',
          textEn: 'Swap domain and range: D(f⁻¹) = [−1, ∞), W(f⁻¹) = [0, ∞)'
        }
      ],
      initialOrder: ['invb_s4', 'invb_s2', 'invb_s1', 'invb_s5', 'invb_s3'],
      orderHint:
        'Starte mit y = x² − 1, löse mit ±√ auf, begründe wegen x ≥ 0 die positive Wurzel, vertausche x und y und gib D(f⁻¹) sowie W(f⁻¹) an.',
      orderHintEn:
        'Start with y = x² − 1, solve with ±√, justify choosing the positive root because x ≥ 0, swap x and y, and state D(f⁻¹) and W(f⁻¹).'
    }
  },

  // =========================================================================
  // TAG 17 – UMKEHRFUNKTION: KOSINUSFUNKTION (4 Punkte)
  // =========================================================================
  {
    id: 'D17',
    doorNumber: 17,
    area: 'B',
    type: 'inverse-day',
    title: 'Umkehrfunktion – Kosinusfunktion',
    titleEn: 'Inverse Function – Cosine Function',
    shortLabel: 'Kosinusfunktion',
    shortLabelEn: 'Cosine Function',
    maxPoints: 4,
    equationDisplay: {
      tex: 'f(x) = \\cos(x)',
      plain: 'f(x) = cos(x)'
    },
    prompt:
      'Vergleiche die drei farbig markierten Bereiche im Kosinus-Graphen. Nur einer der Bereiche ist streng monoton und für die Umkehrung geeignet – wähle ihn aus, um fortzufahren.',
    promptEn:
      'Compare the three color-coded regions on the cosine graph. Only one region is strictly monotonic and invertible — select and verify it to continue with the inversion.',
    inverseConfig: {
      letter: 'C',
      name: 'Kosinusfunktion',
      nameEn: 'Cosine Function',
      fnTex: 'f(x) = \\cos(x)',
      invTex: 'f^{-1}(x) = \\arccos(x)',
      graphKey: 'cos',
      graphRange: { xMin: -2.2, xMax: 5.2, yMin: -2.2, yMax: 4.2, trigTicks: true },
      correctRegionId: 'cos_blue',
      correctMonotonicity: 'decreasing',
      candidateRegions: [
        {
          id: 'cos_blue',
          tag: '1',
          color: '#2563eb',
          colorName: 'Blau',
          colorNameEn: 'Blue',
          tex: 'I_1 = [0, \\pi]',
          plain: 'I₁ = [0, π]',
          range: [0, Math.PI],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Richtig! Auf dem blauen Bereich [0, π] fällt cos(x) streng monoton von 1 bis −1 und nimmt jeden Wert aus [−1, 1] genau einmal an.',
          feedbackEn:
            'Correct! On the blue region [0, π], cos(x) decreases strictly from 1 down to −1 and attains every value in [−1, 1] exactly once.'
        },
        {
          id: 'cos_amber',
          tag: '2',
          color: '#d97706',
          colorName: 'Orange',
          colorNameEn: 'Amber',
          tex: 'I_2 = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
          plain: 'I₂ = [−π/2, π/2]',
          range: [-Math.PI / 2, Math.PI / 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Der orangefarbene Bereich [−π/2, π/2] enthält das Maximum bei x = 0 im Inneren: Links steigt cos(x), rechts fällt cos(x) – dort ist die Funktion nicht umkehrbar!',
          feedbackEn:
            'The amber region [−π/2, π/2] contains the maximum at x = 0 inside: cos(x) rises then falls — not invertible there!'
        },
        {
          id: 'cos_purple',
          tag: '3',
          color: '#7c3aed',
          colorName: 'Violett',
          colorNameEn: 'Purple',
          tex: 'I_3 = \\left[\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\right]',
          plain: 'I₃ = [π/2, 3π/2]',
          range: [Math.PI / 2, (3 * Math.PI) / 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Der violette Bereich [π/2, 3π/2] enthält den Tiefpunkt bei x = π im Inneren: cos(x) fällt erst und steigt danach wieder – keine strenge Monotonie!',
          feedbackEn:
            'The purple region [π/2, 3π/2] contains the minimum at x = π inside: cos(x) decreases then increases again — not strictly monotonic!'
        }
      ],
      correctDomainId: 'c_dom_0_pi',
      correctRangeId: 'c_ran_m1_1',
      domainOptions: [
        { id: 'c_dom_0_pi', tex: 'D(f) = [0, \\pi]' },
        { id: 'c_dom_half', tex: 'D(f) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]' },
        { id: 'c_dom_m1_1', tex: 'D(f) = [-1, 1]' }
      ],
      rangeOptions: [
        { id: 'c_ran_m1_1', tex: 'W_I(f) = [-1, 1]' },
        { id: 'c_ran_0_pi', tex: 'W_I(f) = [0, \\pi]' },
        { id: 'c_ran_r', tex: 'W_I(f) = \\mathbb{R}' }
      ],
      steps: [
        {
          id: 'invc_s1',
          tex: '\\text{Ausgangsgleichung aufschreiben: }\\; y = \\cos(x)',
          texEn: '\\text{Write the starting equation: }\\; y = \\cos(x)',
          text: 'Ausgangsgleichung aufschreiben: y = cos(x)',
          textEn: 'Write the starting equation: y = cos(x)'
        },
        {
          id: 'invc_s2',
          tex: '\\text{Nach } x \\text{ auflösen: }\\; x = \\arccos(y)',
          texEn: '\\text{Solve for } x\\text{: }\\; x = \\arccos(y)',
          text: 'Nach x auflösen: x = arccos(y)',
          textEn: 'Solve for x: x = arccos(y)'
        },
        {
          id: 'invc_s3',
          tex: '\\text{Variablen vertauschen: }\\; f^{-1}(x) = \\arccos(x)',
          texEn: '\\text{Swap variables: }\\; f^{-1}(x) = \\arccos(x)',
          text: 'Variablen vertauschen: f⁻¹(x) = arccos(x)',
          textEn: 'Swap variables: f⁻¹(x) = arccos(x)'
        },
        {
          id: 'invc_s4',
          tex: '\\text{Definitions- und Wertebereich: }\\; D(f^{-1}) = [-1, 1], \\quad W(f^{-1}) = [0, \\pi]',
          texEn: '\\text{Domain and range: }\\; D(f^{-1}) = [-1, 1], \\quad W(f^{-1}) = [0, \\pi]',
          text: 'Definitions- und Wertebereich bestimmen: D(f⁻¹) = [−1, 1], W(f⁻¹) = [0, π]',
          textEn: 'Determine domain and range: D(f⁻¹) = [−1, 1], W(f⁻¹) = [0, π]'
        }
      ],
      initialOrder: ['invc_s2', 'invc_s4', 'invc_s1', 'invc_s3'],
      orderHint:
        'Notiere y = cos(x), löse mit arccos nach x auf, vertausche x und y und gib zuletzt D(f⁻¹) und W(f⁻¹) an.',
      orderHintEn:
        'Write y = cos(x), solve for x using arccos, swap x and y, and conclude with D(f⁻¹) and W(f⁻¹).'
    }
  },

  // =========================================================================
  // TAG 18 – UMKEHRFUNKTION: SINUSFUNKTION (4 Punkte)
  // =========================================================================
  {
    id: 'D18',
    doorNumber: 18,
    area: 'B',
    type: 'inverse-day',
    title: 'Umkehrfunktion – Sinusfunktion',
    titleEn: 'Inverse Function – Sine Function',
    shortLabel: 'Sinusfunktion',
    shortLabelEn: 'Sine Function',
    maxPoints: 4,
    equationDisplay: {
      tex: 'f(x) = \\sin(x)',
      plain: 'f(x) = sin(x)'
    },
    prompt:
      'Prüfe die drei farbig markierten Bereiche im Sinus-Graphen. Nur ein einziger Bereich ist streng monoton und eindeutig umkehrbar – wähle ihn aus, um die Umkehrung freizuschalten.',
    promptEn:
      'Check the three color-coded regions on the sine graph. Only one region is strictly monotonic and uniquely invertible — select and verify it to unlock the inversion steps.',
    inverseConfig: {
      letter: 'D',
      name: 'Sinusfunktion',
      nameEn: 'Sine Function',
      fnTex: 'f(x) = \\sin(x)',
      invTex: 'f^{-1}(x) = \\arcsin(x)',
      graphKey: 'sin',
      graphRange: { xMin: -3.5, xMax: 3.5, yMin: -2.6, yMax: 2.6, trigTicks: true },
      correctRegionId: 'sin_amber',
      correctMonotonicity: 'increasing',
      candidateRegions: [
        {
          id: 'sin_blue',
          tag: '1',
          color: '#2563eb',
          colorName: 'Blau',
          colorNameEn: 'Blue',
          tex: 'I_1 = [0, \\pi]',
          plain: 'I₁ = [0, π]',
          range: [0, Math.PI],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Im blauen Bereich [0, π] liegt bei x = π/2 ein Hochpunkt im Inneren: sin(x) steigt erst und fällt dann wieder – nicht eindeutig umkehrbar!',
          feedbackEn:
            'The blue region [0, π] contains a maximum at x = π/2 inside: sin(x) rises then falls — not uniquely invertible!'
        },
        {
          id: 'sin_amber',
          tag: '2',
          color: '#d97706',
          colorName: 'Orange',
          colorNameEn: 'Amber',
          tex: 'I_2 = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
          plain: 'I₂ = [−π/2, π/2]',
          range: [-Math.PI / 2, Math.PI / 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Richtig! Auf dem orangefarbenen Bereich [−π/2, π/2] steigt sin(x) streng monoton von −1 bis 1 und ist eindeutig umkehrbar.',
          feedbackEn:
            'Correct! On the amber region [−π/2, π/2], sin(x) increases strictly from −1 to 1 and is uniquely invertible.'
        },
        {
          id: 'sin_purple',
          tag: '3',
          color: '#7c3aed',
          colorName: 'Violett',
          colorNameEn: 'Purple',
          tex: 'I_3 = [-\\pi, 0]',
          plain: 'I₃ = [−π, 0]',
          range: [-Math.PI, 0],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Im violetten Bereich [−π, 0] liegt der Tiefpunkt bei x = −π/2 im Inneren: sin(x) fällt erst und steigt danach wieder – keine strenge Monotonie!',
          feedbackEn:
            'The purple region [−π, 0] contains a minimum at x = −π/2 inside: sin(x) decreases then increases again — not strictly monotonic!'
        }
      ],
      correctDomainId: 's_dom_half',
      correctRangeId: 's_ran_m1_1',
      domainOptions: [
        { id: 's_dom_half', tex: 'D(f) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]' },
        { id: 's_dom_0_pi', tex: 'D(f) = [0, \\pi]' },
        { id: 's_dom_m1_1', tex: 'D(f) = [-1, 1]' }
      ],
      rangeOptions: [
        { id: 's_ran_m1_1', tex: 'W_I(f) = [-1, 1]' },
        { id: 's_ran_half', tex: 'W_I(f) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]' },
        { id: 's_ran_r', tex: 'W_I(f) = \\mathbb{R}' }
      ],
      steps: [
        {
          id: 'invd_s1',
          tex: '\\text{Ausgangsgleichung aufschreiben: }\\; y = \\sin(x)',
          texEn: '\\text{Write the starting equation: }\\; y = \\sin(x)',
          text: 'Ausgangsgleichung aufschreiben: y = sin(x)',
          textEn: 'Write the starting equation: y = sin(x)'
        },
        {
          id: 'invd_s2',
          tex: '\\text{Nach } x \\text{ auflösen: }\\; x = \\arcsin(y)',
          texEn: '\\text{Solve for } x\\text{: }\\; x = \\arcsin(y)',
          text: 'Nach x auflösen: x = arcsin(y)',
          textEn: 'Solve for x: x = arcsin(y)'
        },
        {
          id: 'invd_s3',
          tex: '\\text{Variablen vertauschen: }\\; f^{-1}(x) = \\arcsin(x)',
          texEn: '\\text{Swap variables: }\\; f^{-1}(x) = \\arcsin(x)',
          text: 'Variablen vertauschen: f⁻¹(x) = arcsin(x)',
          textEn: 'Swap variables: f⁻¹(x) = arcsin(x)'
        },
        {
          id: 'invd_s4',
          tex: '\\text{Definitions- und Wertebereich: }\\; D(f^{-1}) = [-1, 1], \\quad W(f^{-1}) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
          texEn: '\\text{Domain and range: }\\; D(f^{-1}) = [-1, 1], \\quad W(f^{-1}) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
          text: 'Definitions- und Wertebereich bestimmen: D(f⁻¹) = [−1, 1], W(f⁻¹) = [−π/2, π/2]',
          textEn: 'Determine domain and range: D(f⁻¹) = [−1, 1], W(f⁻¹) = [−π/2, π/2]'
        }
      ],
      initialOrder: ['invd_s3', 'invd_s1', 'invd_s4', 'invd_s2'],
      orderHint:
        'Notiere y = sin(x), löse mit arcsin nach x auf, vertausche x und y und gib zuletzt D(f⁻¹) und W(f⁻¹) an.',
      orderHintEn:
        'Write y = sin(x), solve for x using arcsin, swap x and y, and conclude with D(f⁻¹) and W(f⁻¹).'
    }
  },

  // =========================================================================
  // TAG 19 – UMKEHRFUNKTION: TANGENSFUNKTION (4 Punkte; Abschluss schaltet +6 Geschenk frei)
  // =========================================================================
  {
    id: 'D19',
    doorNumber: 19,
    area: 'B',
    type: 'inverse-day',
    title: 'Umkehrfunktion – Tangensfunktion',
    titleEn: 'Inverse Function – Tangent Function',
    shortLabel: 'Tangensfunktion',
    shortLabelEn: 'Tangent Function',
    maxPoints: 4,
    equationDisplay: {
      tex: 'f(x) = \\tan(x)',
      plain: 'f(x) = tan(x)'
    },
    prompt:
      'Achte bei der Tangensfunktion besonders auf Polstellen und offene/abgeschlossene Ränder! Nur einer der drei farbig markierten Bereiche ist richtig – wähle ihn aus, um die Umkehrung freizuschalten.',
    promptEn:
      'Pay special attention to vertical asymptotes and open vs. closed endpoints for tangent! Only one of the three color-coded regions is valid — select and verify it to unlock the inversion.',
    inverseConfig: {
      letter: 'E',
      name: 'Tangensfunktion',
      nameEn: 'Tangent Function',
      fnTex: 'f(x) = \\tan(x)',
      invTex: 'f^{-1}(x) = \\arctan(x)',
      graphKey: 'tan',
      graphRange: { xMin: -4.2, xMax: 4.2, yMin: -4.2, yMax: 4.2, trigTicks: true },
      correctRegionId: 'tan_purple',
      correctMonotonicity: 'increasing',
      candidateRegions: [
        {
          id: 'tan_blue',
          tag: '1',
          color: '#2563eb',
          colorName: 'Blau',
          colorNameEn: 'Blue',
          tex: 'I_1 = (0, \\pi)',
          plain: 'I₁ = (0, π)',
          range: [0, Math.PI],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: true,
          rightOpen: true,
          feedback:
            'Im blauen Bereich (0, π) liegt bei x = π/2 eine senkrechte Asymptote (Polstelle), an der tan(x) nicht definiert ist und von +∞ nach −∞ springt!',
          feedbackEn:
            'The blue region (0, π) crosses the vertical asymptote at x = π/2, where tan(x) is undefined and jumps from +∞ to −∞!'
        },
        {
          id: 'tan_amber',
          tag: '2',
          color: '#d97706',
          colorName: 'Orange',
          colorNameEn: 'Amber',
          tex: 'I_2 = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]',
          plain: 'I₂ = [−π/2, π/2]',
          range: [-Math.PI / 2, Math.PI / 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: false,
          rightOpen: false,
          feedback:
            'Vorsicht bei den Rändern des orangefarbenen Bereichs [−π/2, π/2]: An den Stellen x = ±π/2 besitzt tan(x) Polstellen und ist dort nicht definiert – das Intervall muss offen sein!',
          feedbackEn:
            'Watch the endpoints of the amber region [−π/2, π/2]: at x = ±π/2, tan(x) has vertical asymptotes and is undefined — the interval must be open!'
        },
        {
          id: 'tan_purple',
          tag: '3',
          color: '#7c3aed',
          colorName: 'Violett',
          colorNameEn: 'Purple',
          tex: 'I_3 = \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)',
          plain: 'I₃ = (−π/2, π/2)',
          range: [-Math.PI / 2, Math.PI / 2],
          leftUnbounded: false,
          rightUnbounded: false,
          leftOpen: true,
          rightOpen: true,
          feedback:
            'Richtig! Auf dem offenen violetten Bereich (−π/2, π/2) ist tan(x) überall definiert, steigt streng monoton von −∞ bis +∞ und ist eindeutig umkehrbar.',
          feedbackEn:
            'Correct! On the open purple region (−π/2, π/2), tan(x) is defined everywhere, increases strictly from −∞ to +∞, and is uniquely invertible.'
        }
      ],
      correctDomainId: 't_dom_open',
      correctRangeId: 't_ran_r',
      domainOptions: [
        { id: 't_dom_open', tex: 'D(f) = \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)' },
        { id: 't_dom_closed', tex: 'D(f) = \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]' },
        { id: 't_dom_r', tex: 'D(f) = \\mathbb{R}' }
      ],
      rangeOptions: [
        { id: 't_ran_r', tex: 'W_I(f) = \\mathbb{R}' },
        { id: 't_ran_m1_1', tex: 'W_I(f) = [-1, 1]' },
        { id: 't_ran_open', tex: 'W_I(f) = \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)' }
      ],
      steps: [
        {
          id: 'inve_s1',
          tex: '\\text{Ausgangsgleichung aufschreiben: }\\; y = \\tan(x)',
          texEn: '\\text{Write the starting equation: }\\; y = \\tan(x)',
          text: 'Ausgangsgleichung aufschreiben: y = tan(x)',
          textEn: 'Write the starting equation: y = tan(x)'
        },
        {
          id: 'inve_s2',
          tex: '\\text{Nach } x \\text{ auflösen: }\\; x = \\arctan(y)',
          texEn: '\\text{Solve for } x\\text{: }\\; x = \\arctan(y)',
          text: 'Nach x auflösen: x = arctan(y)',
          textEn: 'Solve for x: x = arctan(y)'
        },
        {
          id: 'inve_s3',
          tex: '\\text{Variablen vertauschen: }\\; f^{-1}(x) = \\arctan(x)',
          texEn: '\\text{Swap variables: }\\; f^{-1}(x) = \\arctan(x)',
          text: 'Variablen vertauschen: f⁻¹(x) = arctan(x)',
          textEn: 'Swap variables: f⁻¹(x) = arctan(x)'
        },
        {
          id: 'inve_s4',
          tex: '\\text{Definitions- und Wertebereich: }\\; D(f^{-1}) = \\mathbb{R}, \\quad W(f^{-1}) = \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)',
          texEn: '\\text{Domain and range: }\\; D(f^{-1}) = \\mathbb{R}, \\quad W(f^{-1}) = \\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)',
          text: 'Definitions- und Wertebereich bestimmen: D(f⁻¹) = ℝ, W(f⁻¹) = (−π/2, π/2)',
          textEn: 'Determine domain and range: D(f⁻¹) = ℝ, W(f⁻¹) = (−π/2, π/2)'
        }
      ],
      initialOrder: ['inve_s4', 'inve_s2', 'inve_s1', 'inve_s3'],
      orderHint:
        'Notiere y = tan(x), löse mit arctan nach x auf, vertausche x und y und gib zuletzt D(f⁻¹) und W(f⁻¹) an.',
      orderHintEn:
        'Write y = tan(x), solve for x using arctan, swap x and y, and conclude with D(f⁻¹) and W(f⁻¹).'
    }
  }
];

export const VALID_TASK_IDS = TASKS.map((t) => t.id);

export function getTaskById(taskId) {
  return TASKS.find((task) => task.id === taskId) || null;
}

export function localizeArea(area, lang) {
  if (!area) return null;
  const isEn = lang === 'en';
  return {
    ...area,
    title: isEn ? area.titleEn || area.title : area.title,
    shortTitle: isEn ? area.shortTitleEn || area.shortTitle : area.shortTitle,
    subtitle: isEn ? area.subtitleEn || area.subtitle : area.subtitle
  };
}

export function localizeTask(task, lang) {
  if (!task) return null;
  const isEn = lang === 'en';
  const inv = task.inverseConfig;

  return {
    ...task,
    title: isEn ? task.titleEn || task.title : task.title,
    shortLabel: isEn ? task.shortLabelEn || task.shortLabel : task.shortLabel,
    prompt: isEn ? task.promptEn || task.prompt : task.prompt,
    equationDisplay: task.equationDisplay
      ? {
          ...task.equationDisplay,
          plain: isEn
            ? task.equationDisplay.plainEn || task.equationDisplay.plain
            : task.equationDisplay.plain
        }
      : null,
    options: Array.isArray(task.options)
      ? task.options.map((opt) => ({
          ...opt,
          feedback: isEn ? opt.feedbackEn || opt.feedback : opt.feedback
        }))
      : undefined,
    inverseConfig: inv
      ? {
          ...inv,
          name: isEn ? inv.nameEn || inv.name : inv.name,
          orderHint: isEn ? inv.orderHintEn || inv.orderHint : inv.orderHint,
          candidateRegions: inv.candidateRegions.map((reg) => ({
            ...reg,
            colorName: isEn ? reg.colorNameEn || reg.colorName : reg.colorName,
            feedback: isEn ? reg.feedbackEn || reg.feedback : reg.feedback
          })),
          steps: inv.steps.map((step) => ({
            ...step,
            tex: isEn ? step.texEn || step.tex : step.tex,
            text: isEn ? step.textEn || step.text : step.text
          }))
        }
      : undefined,
    fullSolution: task.fullSolution
      ? {
          ...task.fullSolution,
          summary: isEn
            ? task.fullSolution.summaryEn || task.fullSolution.summary
            : task.fullSolution.summary,
          keyResult: isEn
            ? task.fullSolution.keyResultEn || task.fullSolution.keyResult
            : task.fullSolution.keyResult
        }
      : null
  };
}

/**
 * Evaluates calculation step ordering with transparent integer partial credit.
 */
export function evaluateStepOrder(currentOrder, correctOrder, maxPoints) {
  if (!Array.isArray(currentOrder) || currentOrder.length !== correctOrder.length) {
    return { earned: 0, exactMatches: 0, total: correctOrder.length, isExact: false };
  }

  const total = correctOrder.length;
  let exactMatches = 0;
  for (let i = 0; i < total; i += 1) {
    if (currentOrder[i] === correctOrder[i]) {
      exactMatches += 1;
    }
  }

  if (exactMatches === total) {
    return { earned: maxPoints, exactMatches, total, isExact: true };
  }

  const indexMap = new Map(correctOrder.map((id, idx) => [id, idx]));
  let orderedPairs = 0;
  let totalPairs = 0;
  for (let i = 0; i < total; i += 1) {
    for (let j = i + 1; j < total; j += 1) {
      totalPairs += 1;
      if (indexMap.get(currentOrder[i]) < indexMap.get(currentOrder[j])) {
        orderedPairs += 1;
      }
    }
  }
  const pairRatio = totalPairs > 0 ? orderedPairs / totalPairs : 0;

  if (pairRatio === 0) {
    return { earned: 0, exactMatches, total, isExact: false };
  }

  const exactRatio = exactMatches / total;
  const combined = 0.5 * exactRatio + 0.5 * pairRatio;
  const rawEarned = Math.round(combined * maxPoints);
  const earned = Math.max(0, Math.min(maxPoints - 1, rawEarned));

  return { earned, exactMatches, total, isExact: false };
}

/**
 * Evaluates the student's chosen color-coded candidate region and monotonicity direction (Days 14–18).
 */
export function evaluateInverseRegionChoice(inverseConfig, selectedRegionId, monotonicity) {
  const chosen = inverseConfig.candidateRegions.find((r) => r.id === selectedRegionId) || null;
  if (!chosen) {
    return { ok: false, reason: 'missing', feedback: null };
  }
  if (chosen.id !== inverseConfig.correctRegionId) {
    return { ok: false, reason: 'wrong-region', feedback: chosen.feedback };
  }
  if (!monotonicity) {
    return { ok: false, reason: 'missing-direction', feedback: null };
  }
  if (monotonicity !== inverseConfig.correctMonotonicity) {
    return { ok: false, reason: 'wrong-direction', feedback: null };
  }
  return { ok: true, reason: 'ok', feedback: chosen.feedback };
}

/**
 * Pure, idempotent global score calculation across Days 10–18.
 * Days 10–13 (24 pts) + Days 14–18 (20 pts) + one-time +6 gift bonus = 50 pts max.
 * Repeating or re-opening any day NEVER awards the 6 gift points more than once.
 */
export function computeScoreSummary(submitted = {}) {
  const areaAScore = AREAS.A.taskIds.reduce(
    (sum, id) => sum + (Number(submitted[id]?.earnedPoints) || 0),
    0
  );

  let inverseTasksScore = 0;
  let masteredInverseCount = 0;

  INVERSE_TASK_IDS.forEach((id) => {
    const task = getTaskById(id);
    if (!task) return;
    const pts = Math.max(0, Math.min(task.maxPoints, Number(submitted[id]?.earnedPoints) || 0));
    inverseTasksScore += pts;
    if (pts === task.maxPoints) {
      masteredInverseCount += 1;
    }
  });

  const giftUnlocked = masteredInverseCount === INVERSE_TASK_IDS.length;
  const giftBonusAwarded = giftUnlocked ? INVERSE_GIFT_BONUS_POINTS : 0;
  const areaBScore = Math.min(AREAS.B.maxPoints, inverseTasksScore + giftBonusAwarded);
  const totalScore = Math.min(MAX_TOTAL_POINTS, areaAScore + areaBScore);

  return {
    areaAScore,
    inverseTasksScore,
    masteredInverseCount,
    totalInverseCount: INVERSE_TASK_IDS.length,
    giftUnlocked,
    giftBonusAwarded,
    areaBScore,
    totalScore
  };
}
