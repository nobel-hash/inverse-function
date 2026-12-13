export const DEFAULT_LANGUAGE = 'en';

export const TRANSLATIONS = {
  en: {
    docTitle: 'Math Advent Calendar – Functions',
    brand: 'Math Advent Calendar',
    navAria: 'Main navigation',
    navCalendar: 'Calendar',
    navResults: 'Results',
    toCalendar: 'Back to Calendar',
    resultsWithScore: (score, max) => `Results (${score}/${max})`,
    musicOff: 'Music off',
    musicOn: 'Silent Night (Piano)',
    musicTurnOnAria: 'Turn on Silent Night instrumental piano music',
    musicTurnOffAria: 'Turn off Silent Night piano music',
    languageToggleAria: 'Switch language between English and German',
    footerLeft:
      'Math Advent Calendar – Interactive Calculus Practice Platform (Trigonometric & Inverse Functions)',
    maxPointsShort: (max) => `Max. ${max} pts`,
    maxPointsFull: (max) => `Max. ${max} points`,

    // ScoreBoard
    scoreboardAria: 'Progress and score',
    totalScoreLabel: 'Total Score Earned',
    completedDoorsLabel: 'Completed Doors',
    areaALabel: 'Trigonometry & Bonus (Days 10–14)',
    areaBLabel: 'Inverse Functions (Days 15–19)',
    ptsUnit: 'pts',
    overallProgress: (done, total) => `Overall progress (${done} of ${total} doors completed)`,
    progressBarAria: 'Progress of completed doors',

    // AdventCalendar
    heroBadge: 'Winter Edition Calculus',
    heroTitle: 'Math Advent Calendar – Functions',
    heroDescription:
      'Open Days 10 through 19 to construct sine and cosine graphs, determine equations, unwrap your Day 14 second-week bonus gift (+4 pts), and master all five inverse functions — plus a one-time +6 gift bonus.',
    heroAlt:
      'Winter alpine landscape with snow-covered pines, reindeer, Santa sleigh in the night sky, string lights, and gifts',
    openDoorCta: (day) => `Open Door ${day}`,
    continueDayCta: (day) => `Continue with Day ${day}`,
    viewTotalResultsCta: (score, max) => `View Final Results (${score} / ${max} pts)`,
    resultsOverviewBtn: 'Results Overview',
    decemberDoorsLabel: 'December · Starting at Day 10',
    calendarHeading: 'Advent Calendar',
    calendarHint: 'Days 10–19 openable · Days 20–24 frozen',
    monthAbbr: 'Dec.',
    trigDoorTopic: 'Trigonometry',
    week2GiftDoorTopic: 'Bonus Gift · +4 pts',
    inverseDoorTopic: 'Inverse Functions',
    inverseFinaleDoorTopic: 'Inverse Finale · +6 Gift',
    openDoorAria: (day, title) => `Open Day ${day}: ${title}`,
    actionOpen: 'Open',
    actionView: 'View',
    frozenDoorAria: (day) => `Day ${day} is frozen and cannot be opened`,
    frozenCenterLabel: 'Frozen',
    frozenBottomLeft: 'Iced over',
    frozenBottomRight: 'Locked',

    // SantaTransition
    santaOpeningAria: (day) => `Opening Door ${day}`,
    santaOpeningText: (day) => `Opening Door ${day} …`,
    dayLabel: (day) => `Day ${day}`,
    skipBtn: 'Skip',

    // TaskCard
    backToCalendar: 'Back to Calendar',
    backToAdventCalendar: 'Back to Advent Calendar',
    doorLabel: (day) => `Door ${day}`,
    toFinalEvaluation: 'Go to Final Summary',
    nextDayBtn: (day) => `Continue to Day ${day}`,
    toResultsOverview: 'Go to Results Overview',
    taskScoreResult: (earned, max) => `Score: ${earned} / ${max} points`,
    taskScoreMax: (max) => `Up to ${max} points`,
    givenFunctionLabel: 'Given function:',
    stepsSectionInstruction:
      'Sort the calculation steps via drag-and-drop or using the arrow buttons.',
    retryTaskBtn: 'Try Task Again',
    checkSolutionBtn: 'Check Solution',

    // MathGraph
    graphHoverHint: 'Move pointer over graph to read coordinates',
    graphDragAnchorsHint: 'Drag the colored anchor points directly on the graph or use the sliders',
    graphSelectRegionHint: 'Click one of the three colored regions directly on the graph or below',
    graphDragDomainHint: 'Drag the golden boundary handles directly on the graph to define interval I',
    graphDragLeftBound: 'Drag left interval boundary',
    graphDragRightBound: 'Drag right interval boundary',
    graphZoomIn: 'Zoom in',
    graphZoomOut: 'Zoom out',
    graphResetZoom: 'Reset zoom',
    graphExpand: 'Enlarge',
    graphCloseZoom: 'Close',
    graphAriaDefault: 'Interactive mathematical function graph',
    graphMirrorLegend: 'Mirror line y = x',
    graphIntervalLegend: 'Defined interval I',

    // Days 10-13 Trig Views
    yourGraphLabel: 'Your constructed graph g(x)',
    yourCurrentEquation: 'Your current equation:',
    showSinReference: 'Show sin(x) reference',
    interactiveGraphTitle: 'Interactive Function Graph',
    anchorShiftTitle: 'Drag horizontally/vertically for x-Shift (c) and y-Shift (d)',
    anchorShiftLegend: 'c, d anchor (x- & y-Shift)',
    anchorAmpTitle: 'Drag vertically for Amplitude (a)',
    anchorAmpLegend: 'a anchor (Amplitude)',
    anchorPeriodTitle: 'Drag horizontally for Period / Frequency (b, T)',
    anchorPeriodLegend: 'b, T anchor (Period / Frequency)',
    adjustParametersHeading: 'Adjust Function Parameters (Synced with Graph Anchors)',
    paramAmplitude: 'Amplitude (a)',
    paramFrequency: 'Period / Frequency (b, T)',
    paramXShift: 'x-Shift (c)',
    paramYShift: 'y-Shift (d)',
    builderSubmitHelper:
      'Drag the anchor points on the graph or adjust the sliders until your graph matches the given function, then check your solution.',
    graphMatchSuccess: 'Exact match! Your graph matches the given function.',
    graphMatchRetry: 'Not quite an exact match yet',
    graphHintLead: 'Review the highlighted properties below and adjust the graph:',
    givenGraphTitle: 'Given Function Graph',
    givenGraphLegend: 'Given graph f(x)',
    selectedOptionLegend: (label) => `Your choice (${label})`,
    chooseEquationPrompt: 'Which equation matches the plotted graph?',
    mcSubmitHelper: 'Choose one equation and check your answer.',
    mcCorrectHeading: 'Correct equation identified!',
    mcWrongHeading: 'Not the matching equation yet',
    freeInputLabel: 'Enter the full function equation:',
    freeInputSyntaxHint:
      'Use sin(...) or cos(...), variable x, pi (or π), numbers, +, −, *, /, and parentheses. Example notation: 2*sin(2*x) - 1',
    freeInputPlaceholder: 'e.g. a*sin(b*x) + d',
    quickInsertLabel: 'Quick insert:',
    formulaParseError:
      'The formula could not be parsed. Please check parentheses, function names (sin, cos), and operators.',
    freeInputSubmitHelper:
      'Your equation will be checked mathematically — any equivalent sine or cosine form is accepted.',
    yourFormulaGraphLegend: 'Your entered formula',
    freeInputSuccessHeading: 'Mathematically correct! Your equation matches the graph.',
    freeInputWrongHeading: 'Your equation does not match the graph yet',
    freeInputDiagnosticLead:
      'Compare your dashed curve with the target graph and check the following hints:',
    trigHints: {
      amplitude:
        'Amplitude: Check the vertical distance from the midline to a maximum or minimum (half of max − min).',
      period:
        'Period / Frequency b: Check the horizontal length of one full wave cycle T = 2π / |b|.',
      xShift:
        'Horizontal x-shift c: Remember that (x − c) shifts right for c > 0 and left for c < 0.',
      yShift:
        'Vertical y-shift d: Check the midline halfway between maximum and minimum: d = (max + min) / 2.',
      phase:
        'Horizontal shift or trig choice (sin vs. cos): Check where the graph crosses the midline or reaches its maximum.',
      trigType:
        'Trigonometric function: Use a periodic sine (sin) or cosine (cos) function.'
    },

    // Day 14 Second-Week Bonus Gift
    giftDayBadge: 'Day 14 Surprise · Week 2 Milestone',
    giftDayClaimedBadge: 'Bonus Gift Unwrapped',
    giftDayHeadline: 'Yay! Second Week of the Calendar Completed!',
    giftDaySubtext: (pts) =>
      `Awesome work finishing the trigonometry week! Click the gift box below to unwrap your +${pts} bonus points before diving into Inverse Functions on Days 15–19.`,
    giftDayClaimBtn: (pts) => `Unwrap Bonus Gift (+${pts} Points)`,
    giftDayClaimedTitle: 'Bonus gift points credited!',
    giftDayClaimedBody: (pts) =>
      `Your +${pts} bonus points for completing the second week have been added to your total score. Ready for the Inverse Functions starting on Day 15!`,

    // Days 15-19 Inverse Functions
    invGiftUnlockedBadge: 'Milestone Reward Unlocked (One-Time Bonus)',
    invGiftLockedBadge: 'Days 15–19 Milestone Reward · +6 Gift Points',
    invGiftUnlockedTitle: 'All 5 Inverse Functions Mastered – +6 Gift Points Awarded!',
    invGiftLockedTitle: 'Master Days 15–19 for +6 Gift Points',
    invGiftUnlockedBody:
      'Congratulations! You solved all five inverse function days (Days 15–19). Your one-time +6 gift points have been added to your total score (part of the 50-point maximum).',
    invGiftLockedBody: (done, total) =>
      `${done} of ${total} inverse function days mastered. Solve Days 15 through 19 completely to unlock your one-time +6 gift point bonus.`,
    invMilestoneProgressLabel: 'Days 15–19',
    giftPtsShort: 'gift pts',
    revealInverseGraphBtn: 'Show inverse function f⁻¹(x)',
    hideInverseGraphBtn: 'Hide inverse function f⁻¹(x)',
    inverseGraphLockedNote:
      'Solve all 3 steps correctly to unlock the inverse function f⁻¹(x) on the graph',
    inverseRevealedNote: 'Reflection across y = x active — inverse function:',
    fullFunctionLegend: 'Original function f(x)',
    inverseGraphTitleOriginal: (name) => `Original Graph f(x) – Choose Colored Region (${name})`,
    inverseGraphTitleRevealed: (name) => `Graph & Inverse Reflection across y = x (${name})`,
    invStep1RegionsTitle: 'Task 1: Select the Valid Maximal Color-Coded Region for Inversion',
    invStep1RegionsDesc:
      'Three colored regions are marked on the graph above, and strictly ONLY ONE of them is the valid maximal region for defining the inverse function. Click the right maximal colored region (on the graph or below), pick its monotonicity direction, and verify it to unlock the inversion steps.',
    invStep1GateHelper: 'Verify your chosen colored region first to unlock Tasks 2 & 3.',
    invCheckRegionBtn: 'Check Region',
    invRegionVerifiedBadge: 'Verified',
    invSelectRegionMissing: 'Please select one of the three colored regions first.',
    invSelectDirectionMissing:
      'Good choice on the region — now also select whether f(x) is strictly increasing or strictly decreasing there.',
    invStepsLockedTitle: 'Tasks 2 & 3 Locked Until Step 1 Is Verified',
    invStepsLockedDesc:
      'Select the one mathematically valid maximal colored region in Task 1 and click "Check Region". Once confirmed, you can continue determining D(f), W(f), and the inverse function.',
    invMonotonicityTypeLabel: 'Behavior of f(x) on the selected region:',
    strictlyIncreasing: 'Strictly increasing',
    strictlyDecreasing: 'Strictly decreasing',
    invWrongDirectionHint:
      'You picked the right colored region, but check whether f(x) increases or decreases as x increases.',
    invStep2Title: 'Task 2: Determine Domain D(f) and Range W(f)',
    invStep2Desc:
      'Based on your verified region, specify the restricted domain D(f) and corresponding range W(f).',
    invSelectDomain: 'Restricted domain D(f):',
    invSelectRange: 'Corresponding range W(f):',
    invSwapRecognitionLabel:
      'I verify that the range W(f) of f becomes the domain D(f⁻¹) of the inverse function, and D(f) becomes W(f⁻¹).',
    invStep2Success:
      'Correct! D(f) and W(f) are identified accurately and swap roles for the inverse function f⁻¹.',
    invStep2Error:
      'Check D(f) and W(f). The restricted domain matches the verified region, and W(f) contains all y-values attained there.',
    invStep3Title: 'Task 3: Order the Algebraic Calculation Steps (2 points)',
    invDaySubmitHelper:
      'Check Tasks 2 and 3 to complete the inversion and unlock the inverse function graph.',
    invDayScoreSummary: (earned, max) => `Task evaluated: ${earned} / ${max} pts`,
    invDayAllCorrectUnlockHint:
      'All 3 steps are completely correct! You can now display the inverse function f⁻¹(x) and mirror line y = x on the graph above.',
    invDayRetryHint:
      'Review the hints above and adjust Tasks 2 or 3 to unlock the inverse function graph.',

    // DragDropSteps
    resetOrderBtn: 'Reset',
    checkOrderBtn: 'Check Order',
    checkOrderExact: 'Great job! All calculation steps are in the mathematically correct order.',
    checkOrderPartial: (exact, total, hint) =>
      `${exact} of ${total} steps are already in the right position. ${hint}`,
    sortableListAria: 'Sortable mathematical calculation steps',
    positionAria: (pos, total, text) => `Position ${pos} of ${total}: ${text}`,
    dragGripTitle: 'Drag to reorder',
    correctPosition: 'Correct position',
    wrongPosition: 'Wrong position',
    moveUpAria: (pos) => `Move step ${pos} up`,
    moveDownAria: (pos) => `Move step ${pos} down`,
    moveUpTitle: 'Move up',
    moveDownTitle: 'Move down',
    dragUsageNote:
      'Controls: Drag cards by the handle (mouse or touch), use the arrow buttons, or focus a card and press the ↑ / ↓ arrow keys.',

    // ResultPage
    resultSceneAlt:
      'Winter observatory with snow-covered pines, golden lights, reindeer, and gifts',
    exerciseCompleted: 'Exercise Completed',
    interimStatus: 'Progress Summary',
    statusAllCompleted: 'Completed · All 10 doors (Days 10–19) finished',
    statusInProgress: (done, total) => `In Progress · ${done} of ${total} doors completed`,
    pointsWord: 'points',
    perfIncomplete: (remaining) =>
      `${remaining === 1 ? '1 door is' : `${remaining} doors are`} still open. The exercise is marked complete once Days 10 through 19 have been completed.`,
    perfHigh:
      'Outstanding performance! You have mastered trigonometric graphs, equations, your Day 14 bonus gift, and all five inverse functions including the +6 gift bonus.',
    perfGood:
      'Very solid work! Your understanding of trigonometric transformations and inverse functions is strong — revisit any door to polish remaining points.',
    perfMedium:
      'Good progress! Review individual days to strengthen parameter transformations or complete all five inverse days (15–19) for the +6 gift bonus.',
    perfBase:
      'All ten days have been attempted. Revisit individual doors to practice the graphs and algebraic steps again.',
    areaASummaryTitle: 'Trigonometry & Bonus Gift (Days 10–14)',
    areaBSummaryTitle: 'Inverse Functions & Gift (Days 15–19)',
    tableHeading: 'Results Overview (Days 10–19)',
    tableTotalLabel: (score, max) => `Total Score: ${score} / ${max}`,
    colDay: 'Day',
    colTopic: 'Topic',
    colSeries: 'Focus',
    colStatus: 'Status',
    colPoints: 'Points',
    colAction: 'Action',
    rowTrigCategory: 'Trigonometric Functions',
    rowGiftCategory: 'Bonus Gift · Week 2 Completed',
    rowInverseCategory: 'Inverse Functions',
    giftRowDayLabel: 'Bonus',
    giftRowTitle: 'Inverse Functions Milestone Gift (One-Time)',
    giftRowSub: (done, total) =>
      `Unlocked upon mastering all inverse days 15–19 (${done}/${total} mastered)`,
    statusSubmitted: 'Submitted',
    statusGiftClaimed: 'Unwrapped (+4 Gift)',
    statusGiftAwarded: 'Unlocked (+6 Gift)',
    statusGiftPending: 'Locked',
    statusOpen: 'Open',
    actionRetry: 'Try again',
    totalRowLabel: (done, total) => `Total Result (${done} of ${total} doors completed)`,
    resetBtn: 'Reset',
    cancelBtn: 'Cancel',
    confirmResetBtn: 'Confirm Reset'
  },

  de: {
    docTitle: 'Mathe-Adventskalender – Funktionen',
    brand: 'Mathe-Adventskalender',
    navAria: 'Hauptnavigation',
    navCalendar: 'Kalender',
    navResults: 'Ergebnis',
    toCalendar: 'Zum Kalender',
    resultsWithScore: (score, max) => `Ergebnis (${score}/${max})`,
    musicOff: 'Musik aus',
    musicOn: 'Stille Nacht (Piano)',
    musicTurnOnAria: 'Stille Nacht Instrumental-Piano einschalten',
    musicTurnOffAria: 'Stille Nacht Piano-Musik ausschalten',
    languageToggleAria: 'Sprache zwischen Englisch und Deutsch wechseln',
    footerLeft:
      'Mathe-Adventskalender – Interaktive Übungsplattform für Analysis (Trigonometrische Funktionen & Umkehrfunktionen)',
    maxPointsShort: (max) => `Max. ${max} Pkt.`,
    maxPointsFull: (max) => `Max. ${max} Punkte`,

    // ScoreBoard
    scoreboardAria: 'Fortschritt und Punktestand',
    totalScoreLabel: 'Erreichte Gesamtpunkte',
    completedDoorsLabel: 'Bearbeitete Türchen',
    areaALabel: 'Trigonometrie & Bonus (Tage 10–14)',
    areaBLabel: 'Umkehrfunktionen (Tage 15–19)',
    ptsUnit: 'Pkt.',
    overallProgress: (done, total) => `Gesamtfortschritt (${done} von ${total} Türchen abgegeben)`,
    progressBarAria: 'Fortschritt der bearbeiteten Türchen',

    // AdventCalendar
    heroBadge: 'Winteredition Analysis',
    heroTitle: 'Mathe-Adventskalender – Funktionen',
    heroDescription:
      'Öffne die Türchen 10 bis 19, um Sinus- und Kosinusgraphen direkt zu konstruieren, Funktionsgleichungen zu bestimmen, dein Tag-14-Bonusgeschenk (+4 Pkt.) auszupacken und alle fünf Umkehrfunktionen zu meistern – inklusive einmaliger +6 Geschenk-Punkte.',
    heroAlt:
      'Winterliche Alpenlandschaft mit verschneiten Tannen, Rentier, Weihnachtsschlitten am Nachthimmel, Lichterketten und Geschenken',
    openDoorCta: (day) => `Türchen ${day} öffnen`,
    continueDayCta: (day) => `Weiter mit Tag ${day}`,
    viewTotalResultsCta: (score, max) => `Gesamtergebnis ansehen (${score} / ${max} Pkt.)`,
    resultsOverviewBtn: 'Ergebnisübersicht',
    decemberDoorsLabel: 'Dezember · Ab Tag 10',
    calendarHeading: 'Adventskalender',
    calendarHint: 'Tage 10–19 zum Öffnen · Tage 20–24 eingefroren',
    monthAbbr: 'Dez.',
    trigDoorTopic: 'Trigonometrie',
    week2GiftDoorTopic: 'Bonus-Geschenk · +4 Pkt.',
    inverseDoorTopic: 'Umkehrfunktionen',
    inverseFinaleDoorTopic: 'Umkehr-Finale · +6 Geschenk',
    openDoorAria: (day, title) => `Tag ${day} öffnen: ${title}`,
    actionOpen: 'Öffnen',
    actionView: 'Ansehen',
    frozenDoorAria: (day) => `Tag ${day} ist eingefroren und kann nicht geöffnet werden`,
    frozenCenterLabel: 'Eingefroren',
    frozenBottomLeft: 'Zugefroren',
    frozenBottomRight: 'Gesperrt',

    // SantaTransition
    santaOpeningAria: (day) => `Türchen ${day} wird geöffnet`,
    santaOpeningText: (day) => `Türchen ${day} öffnet sich …`,
    dayLabel: (day) => `Tag ${day}`,
    skipBtn: 'Überspringen',

    // TaskCard
    backToCalendar: 'Zurück zum Kalender',
    backToAdventCalendar: 'Zurück zum Adventskalender',
    doorLabel: (day) => `Türchen ${day}`,
    toFinalEvaluation: 'Zur Gesamtauswertung',
    nextDayBtn: (day) => `Weiter zu Tag ${day}`,
    toResultsOverview: 'Zur Ergebnisübersicht',
    taskScoreResult: (earned, max) => `Ergebnis: ${earned} / ${max} Punkte`,
    taskScoreMax: (max) => `Maximal ${max} Punkte`,
    givenFunctionLabel: 'Gegebene Funktion:',
    stepsSectionInstruction:
      'Ordne die Rechenschritte per Drag-and-Drop oder mit den Pfeil-Schaltflächen.',
    retryTaskBtn: 'Aufgabe nochmal versuchen',
    checkSolutionBtn: 'Lösung überprüfen',

    // MathGraph
    graphHoverHint: 'Maus über den Graphen bewegen, um Koordinaten abzulesen',
    graphDragAnchorsHint: 'Ziehe die farbigen Ankerpunkte direkt im Graphen oder nutze die Regler',
    graphSelectRegionHint: 'Klicke einen der drei farbigen Bereiche direkt im Graphen oder darunter an',
    graphDragDomainHint:
      'Ziehe die goldenen Bereichsgrenzen direkt im Graphen, um das Intervall I festzulegen',
    graphDragLeftBound: 'Linke Intervallgrenze verschieben',
    graphDragRightBound: 'Rechte Intervallgrenze verschieben',
    graphZoomIn: 'Vergrößern',
    graphZoomOut: 'Verkleinern',
    graphResetZoom: 'Zoom zurücksetzen',
    graphExpand: 'Vergrößern',
    graphCloseZoom: 'Schließen',
    graphAriaDefault: 'Interaktiver mathematischer Funktionsgraph',
    graphMirrorLegend: 'Spiegelgerade y = x',
    graphIntervalLegend: 'Definierter Bereich I',

    // Days 10-13 Trig Views
    yourGraphLabel: 'Dein konstruierter Graph g(x)',
    yourCurrentEquation: 'Deine aktuelle Funktionsgleichung:',
    showSinReference: 'Referenz sin(x) einblenden',
    interactiveGraphTitle: 'Interaktiver Funktionsgraph',
    anchorShiftTitle: 'Waagerecht/senkrecht ziehen für x-Verschiebung (c) und y-Verschiebung (d)',
    anchorShiftLegend: 'c, d-Anker (x- & y-Verschiebung)',
    anchorAmpTitle: 'Senkrecht ziehen für Amplitude (a)',
    anchorAmpLegend: 'a-Anker (Amplitude)',
    anchorPeriodTitle: 'Waagerecht ziehen für Periodenlänge / Frequenz (b, T)',
    anchorPeriodLegend: 'b, T-Anker (Periodenlänge / Frequenz)',
    adjustParametersHeading: 'Parameter anpassen (synchron mit den Ankerpunkten im Graphen)',
    paramAmplitude: 'Amplitude (a)',
    paramFrequency: 'Periodenlänge / Frequenz (b, T)',
    paramXShift: 'x-Verschiebung (c)',
    paramYShift: 'y-Verschiebung (d)',
    builderSubmitHelper:
      'Verschiebe den Graphen direkt über die Ankerpunkte oder die Regler, bis er mit der vorgegebenen Funktion übereinstimmt, und überprüfe dann deine Lösung.',
    graphMatchSuccess: 'Exakte Übereinstimmung! Dein Graph passt zur vorgegebenen Funktion.',
    graphMatchRetry: 'Noch nicht ganz übereinstimmend',
    graphHintLead: 'Prüfe die folgenden Hinweise und passe den Graphen an:',
    givenGraphTitle: 'Vorgegebener Funktionsgraph',
    givenGraphLegend: 'Vorgegebener Graph f(x)',
    selectedOptionLegend: (label) => `Deine Auswahl (${label})`,
    chooseEquationPrompt: 'Welche Funktionsgleichung gehört zum dargestellten Graphen?',
    mcSubmitHelper: 'Wähle eine Funktionsgleichung aus und überprüfe deine Antwort.',
    mcCorrectHeading: 'Richtige Funktionsgleichung erkannt!',
    mcWrongHeading: 'Diese Gleichung passt noch nicht zum Graphen',
    freeInputLabel: 'Vollständige Funktionsgleichung eingeben:',
    freeInputSyntaxHint:
      'Nutze sin(...) oder cos(...), Variable x, pi (oder π), Zahlen, +, −, *, / und Klammern. Beispielschreibweise: 2*sin(2*x) - 1',
    freeInputPlaceholder: 'z. B. a*sin(b*x) + d',
    quickInsertLabel: 'Schnelleingabe:',
    formulaParseError:
      'Die Eingabe konnte nicht interpretiert werden. Bitte prüfe Klammern, Funktionsnamen (sin, cos) und Rechenzeichen.',
    freeInputSubmitHelper:
      'Deine Eingabe wird automatisch mathematisch geprüft – jede äquivalente Sinus- oder Kosinusform wird anerkannt.',
    yourFormulaGraphLegend: 'Deine eingegebene Funktion',
    freeInputSuccessHeading: 'Mathematisch korrekt! Deine Gleichung beschreibt den Graphen exakt.',
    freeInputWrongHeading: 'Deine Gleichung stimmt noch nicht mit dem Graphen überein',
    freeInputDiagnosticLead:
      'Vergleiche deine gestrichelte Kurve mit dem Zielgraphen und beachte folgende Hinweise:',
    trigHints: {
      amplitude:
        'Amplitude: Prüfe den vertikalen Abstand von der Mittellinie zum Hoch- bzw. Tiefpunkt (Hälfte von Max − Min).',
      period:
        'Periodenlänge / Frequenzfaktor b: Prüfe die waagerechte Länge einer vollständigen Schwingung T = 2π / |b|.',
      xShift:
        'x-Verschiebung c: Beachte, dass (x − c) für c > 0 nach rechts und für c < 0 nach links verschiebt.',
      yShift:
        'y-Verschiebung d: Bestimme die Mittellinie genau zwischen Hoch- und Tiefpunkt: d = (Max + Min) / 2.',
      phase:
        'Verschiebung oder Wahl (Sinus vs. Kosinus): Prüfe, an welcher x-Stelle der Graph durch die Mittellinie geht bzw. sein Maximum annimmt.',
      trigType:
        'Trigonometrische Funktion: Verwende eine periodische Sinus- (sin) oder Kosinusfunktion (cos).'
    },

    // Tag 14 Zweite-Woche Bonus-Geschenk
    giftDayBadge: 'Tag-14-Überraschung · Meilenstein Woche 2',
    giftDayClaimedBadge: 'Bonus-Geschenk ausgepackt',
    giftDayHeadline: 'Jo! Zweite Woche im Kalender geschafft!',
    giftDaySubtext: (pts) =>
      `Stark gemacht! Du hast die zweite Woche gemeistert. Klicke auf das Geschenk unten, um deine +${pts} Bonus-Punkte auszupacken, bevor es an den Tagen 15–19 mit den Umkehrfunktionen weitergeht.`,
    giftDayClaimBtn: (pts) => `Bonus-Geschenk auspacken (+${pts} Punkte)`,
    giftDayClaimedTitle: 'Bonus-Punkte gutgeschrieben!',
    giftDayClaimedBody: (pts) =>
      `Deine +${pts} Bonus-Punkte für die zweite Woche wurden zu deinem Gesamtpunktestand hinzugefügt. Weiter geht es ab Tag 15 mit den Umkehrfunktionen!`,

    // Days 15-19 Inverse Functions
    invGiftUnlockedBadge: 'Meilenstein-Belohnung freigeschaltet (einmalig)',
    invGiftLockedBadge: 'Belohnung Tage 15–19 · +6 Geschenk-Punkte',
    invGiftUnlockedTitle: 'Alle 5 Umkehrfunktionen gemeistert – +6 Geschenk-Punkte!',
    invGiftLockedTitle: 'Alle 5 Umkehrfunktionstage (15–19) lösen für +6 Geschenk-Punkte',
    invGiftUnlockedBody:
      'Herzlichen Glückwunsch! Du hast alle fünf Umkehrfunktionstage (Tage 15–19) vollständig gelöst. Deine einmaligen +6 Geschenk-Punkte wurden gutgeschrieben (Bestandteil der 50 Gesamtpunkte).',
    invGiftLockedBody: (done, total) =>
      `${done} von ${total} Umkehrfunktionstagen gemeistert. Löse die Tage 15 bis 19 vollständig, um einmalig +6 Geschenk-Punkte freizuschalten.`,
    invMilestoneProgressLabel: 'Tage 15–19',
    giftPtsShort: 'Geschenk-Pkt.',
    revealInverseGraphBtn: 'Umkehrfunktion f⁻¹(x) anzeigen',
    hideInverseGraphBtn: 'Umkehrfunktion f⁻¹(x) ausblenden',
    inverseGraphLockedNote:
      'Löse alle 3 Schritte korrekt, um die Umkehrfunktion f⁻¹(x) im Graphen anzeigen zu lassen',
    inverseRevealedNote: 'Spiegelung an y = x aktiv – Umkehrfunktion:',
    fullFunctionLegend: 'Ausgangsfunktion f(x)',
    inverseGraphTitleOriginal: (name) => `Ausgangsgraph f(x) – Farbigen Bereich wählen (${name})`,
    inverseGraphTitleRevealed: (name) => `Graph & Spiegelung an y = x (${name})`,
    invStep1RegionsTitle: 'Aufgabe 1: Richtigen maximalen farbig markierten Bereich für die Umkehrung wählen',
    invStep1RegionsDesc:
      'Im Graphen oben sind drei Bereiche farbig markiert – genau EIN einziger davon ist der richtige maximale Bereich für die Umkehrfunktion. Wähle den richtigen maximalen farbigen Bereich aus (im Graphen oder darunter), gib das Monotonieverhalten an und prüfe deine Wahl, um die Umkehrung freizuschalten.',
    invStep1GateHelper: 'Prüfe zuerst deinen gewählten farbigen Bereich, um die Aufgaben 2 & 3 freizuschalten.',
    invCheckRegionBtn: 'Bereich überprüfen',
    invRegionVerifiedBadge: 'Bestätigt',
    invSelectRegionMissing: 'Bitte wähle zuerst einen der drei farbig markierten Bereiche aus.',
    invSelectDirectionMissing:
      'Der farbige Bereich stimmt bereits – wähle nun zusätzlich aus, ob f(x) dort streng monoton steigt oder fällt.',
    invStepsLockedTitle: 'Aufgaben 2 & 3 werden erst nach richtigem Bereich freigeschaltet',
    invStepsLockedDesc:
      'Wähle in Aufgabe 1 den einzigen mathematisch geeigneten maximalen farbigen Bereich aus und klicke auf „Bereich überprüfen“. Erst wenn dieser korrekt ist, kannst du mit der Umkehrung fortfahren.',
    invMonotonicityTypeLabel: 'Monotonieverhalten von f(x) auf dem gewählten Bereich:',
    strictlyIncreasing: 'Streng monoton steigend',
    strictlyDecreasing: 'Streng monoton fallend',
    invWrongDirectionHint:
      'Der gewählte farbige Bereich ist richtig, aber prüfe noch einmal, ob f(x) dort steigt oder fällt.',
    invStep2Title: 'Aufgabe 2: Definitions- und Wertebereich bestimmen',
    invStep2Desc:
      'Gib anhand des bestätigten Bereichs den eingeschränkten Definitionsbereich D(f) und den zugehörigen Wertebereich W(f) an.',
    invSelectDomain: 'Eingeschränkter Definitionsbereich D(f):',
    invSelectRange: 'Zugehöriger Wertebereich W(f):',
    invSwapRecognitionLabel:
      'Ich bestätige, dass der Wertebereich W(f) zum Definitionsbereich D(f⁻¹) der Umkehrfunktion wird und D(f) zu W(f⁻¹).',
    invStep2Success:
      'Richtig! D(f) und W(f) wurden korrekt bestimmt und tauschen bei der Umkehrfunktion f⁻¹ ihre Rollen.',
    invStep2Error:
      'Prüfe D(f) und W(f). D(f) entspricht dem bestätigten Bereich, und W(f) umfasst alle Funktionswerte darauf.',
    invStep3Title: 'Aufgabe 3: Umkehrfunktion rechnerisch bestimmen (2 Punkte)',
    invDaySubmitHelper:
      'Überprüfe die Aufgaben 2 und 3, um die Umkehrung abzuschließen und die Umkehrfunktion im Graphen freizuschalten.',
    invDayScoreSummary: (earned, max) => `Aufgabe ausgewertet: ${earned} / ${max} Pkt.`,
    invDayAllCorrectUnlockHint:
      'Alles korrekt gelöst! Du kannst dir jetzt oben im Graphen die Umkehrfunktion f⁻¹(x) inklusive Spiegelachse y = x anzeigen lassen.',
    invDayRetryHint:
      'Prüfe die Hinweise oben und korrigiere Aufgaben 2 oder 3, um die Umkehrfunktion im Graphen freizuschalten.',

    // DragDropSteps
    resetOrderBtn: 'Zurücksetzen',
    checkOrderBtn: 'Reihenfolge prüfen',
    checkOrderExact: 'Sehr gut! Alle Lösungsschritte stehen in der mathematisch korrekten Reihenfolge.',
    checkOrderPartial: (exact, total, hint) =>
      `${exact} von ${total} Schritten stehen bereits an der richtigen Position. ${hint}`,
    sortableListAria: 'Sortierbare mathematische Lösungsschritte',
    positionAria: (pos, total, text) => `Position ${pos} von ${total}: ${text}`,
    dragGripTitle: 'Zum Verschieben ziehen',
    correctPosition: 'Richtige Position',
    wrongPosition: 'Falsche Position',
    moveUpAria: (pos) => `Schritt ${pos} nach oben verschieben`,
    moveDownAria: (pos) => `Schritt ${pos} nach unten verschieben`,
    moveUpTitle: 'Nach oben',
    moveDownTitle: 'Nach unten',
    dragUsageNote:
      'Bedienung: Ziehe Karten über das Griff-Symbol (Maus oder Touch), nutze die Pfeil-Schaltflächen oder markiere eine Karte und drücke die Pfeiltasten ↑ / ↓.',

    // ResultPage
    resultSceneAlt:
      'Winterliche Sternwarte mit verschneiten Tannen, goldenen Lichtern, Rentieren und Geschenken',
    exerciseCompleted: 'Übung abgeschlossen',
    interimStatus: 'Zwischenstand',
    statusAllCompleted: 'Abgeschlossen · Alle 10 Türchen (Tage 10–19) abgeschlossen',
    statusInProgress: (done, total) => `In Bearbeitung · ${done} von ${total} Türchen abgegeben`,
    pointsWord: 'Punkte',
    perfIncomplete: (remaining) =>
      `Es ${remaining === 1 ? 'ist noch 1 Türchen' : `sind noch ${remaining} Türchen`} offen. Erst nach Abschluss der Tage 10 bis 19 gilt die Übung als abgeschlossen.`,
    perfHigh:
      'Hervorragende Leistung! Du beherrschst trigonometrische Graphen, Funktionsgleichungen, dein Tag-14-Bonusgeschenk und alle fünf Umkehrfunktionen inklusive der +6 Geschenk-Punkte sehr sicher.',
    perfGood:
      'Sehr solide Bearbeitung! Dein Verständnis für trigonometrische Transformationen und Umkehrfunktionen sitzt zuverlässig – schau dir bei Bedarf noch einzelne Tage an.',
    perfMedium:
      'Gute Grundlage! Bearbeite einzelne Tage bei Bedarf erneut oder schließe alle fünf Umkehrfunktionstage (15–19) ab, um die +6 Geschenk-Punkte freizuschalten.',
    perfBase:
      'Alle zehn Tage wurden bearbeitet. Nutze die einzelnen Türchen zur gezielten Wiederholung der Graphen und Rechenwege.',
    areaASummaryTitle: 'Trigonometrie & Bonus-Geschenk (Tage 10–14)',
    areaBSummaryTitle: 'Umkehrfunktionen & Geschenk (Tage 15–19)',
    tableHeading: 'Ergebnisübersicht (Tage 10–19)',
    tableTotalLabel: (score, max) => `Gesamtpunktzahl: ${score} / ${max}`,
    colDay: 'Tag',
    colTopic: 'Thema',
    colSeries: 'Inhalt',
    colStatus: 'Status',
    colPoints: 'Punkte',
    colAction: 'Aktion',
    rowTrigCategory: 'Trigonometrische Funktionen',
    rowGiftCategory: 'Bonus-Geschenk · 2. Woche geschafft',
    rowInverseCategory: 'Umkehrfunktionen',
    giftRowDayLabel: 'Bonus',
    giftRowTitle: 'Umkehrfunktionen-Geschenk (einmalig)',
    giftRowSub: (done, total) =>
      `Freigeschaltet nach vollständigem Lösen der Tage 15–19 (${done}/${total} gemeistert)`,
    statusSubmitted: 'Abgegeben',
    statusGiftClaimed: 'Ausgepackt (+4 Geschenk)',
    statusGiftAwarded: 'Freigeschaltet (+6 Geschenk)',
    statusGiftPending: 'Noch gesperrt',
    statusOpen: 'Offen',
    actionRetry: 'Nochmal versuchen',
    totalRowLabel: (done, total) => `Gesamtergebnis (${done} von ${total} Türchen abgegeben)`,
    resetBtn: 'Zurücksetzen',
    cancelBtn: 'Abbrechen',
    confirmResetBtn: 'Zurücksetzen'
  }
};

export function getTranslations(lang) {
  return TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANGUAGE];
}
