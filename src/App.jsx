import React, { useCallback, useEffect, useState } from 'react';
import { Globe, Volume2, VolumeX } from 'lucide-react';
import AdventCalendar from './components/AdventCalendar';
import ResultPage from './components/ResultPage';
import SantaTransition from './components/SantaTransition';
import ScoreBoard from './components/ScoreBoard';
import TaskCard from './components/TaskCard';
import { SnowfallLayer } from './components/WinterBackdrop';
import { jingleBellsPlayer } from './audio/jingleBellsAudio';
import { MAX_TOTAL_POINTS, TASKS, getTaskById } from './data/tasks';
import { DEFAULT_LANGUAGE, getTranslations } from './i18n/translations';
import {
  initScormSession,
  resetLocalProgress,
  saveProgress,
  updateLessonLocation
} from './scorm/scormService';

function resolveViewFromLocation(location) {
  if (!location || location === 'calendar') {
    return { view: 'calendar', taskId: null };
  }
  if (location === 'result') {
    return { view: 'result', taskId: null };
  }
  if (getTaskById(location)) {
    return { view: 'task', taskId: location };
  }
  return { view: 'calendar', taskId: null };
}

export default function App() {
  const [lang, setLang] = useState(DEFAULT_LANGUAGE);
  const [progress, setProgress] = useState({
    submitted: {},
    location: 'calendar',
    totalScore: 0,
    completedCount: 0,
    status: 'incomplete'
  });
  const [viewState, setViewState] = useState({ view: 'calendar', taskId: null });
  const [flyingTaskId, setFlyingTaskId] = useState(null);
  const [scormConnected, setScormConnected] = useState(false);
  const [audioState, setAudioState] = useState(() => jingleBellsPlayer.getState());

  const t = getTranslations(lang);

  // Keep HTML lang attribute, document title, and vocal music language in sync
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    jingleBellsPlayer.setLanguage(lang);
  }, [lang, t.docTitle]);

  // Initialize SCORM 1.2 exactly once; never call SCORM.quit() on React unmount.
  useEffect(() => {
    const session = initScormSession();
    setScormConnected(session.connected);
    setProgress(session.state);
    setViewState(resolveViewFromLocation(session.state.location));
  }, []);

  // Start looping cheerful Christmas bakery background melody (unlocking automatically on first gesture if required)
  useEffect(() => {
    const unsubscribe = jingleBellsPlayer.subscribe(setAudioState);
    jingleBellsPlayer.initAutoplay();
    return () => {
      unsubscribe();
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToCalendar() {
    setFlyingTaskId(null);
    setViewState({ view: 'calendar', taskId: null });
    setProgress((prev) => ({ ...prev, location: 'calendar' }));
    updateLessonLocation('calendar');
    scrollToTop();
  }

  function navigateToTaskDirect(taskId) {
    if (!getTaskById(taskId)) return;
    setFlyingTaskId(null);
    setViewState({ view: 'task', taskId });
    setProgress((prev) => ({ ...prev, location: taskId }));
    updateLessonLocation(taskId);
    scrollToTop();
  }

  // Opening a day from the calendar plays the Santa sleigh flight animation first
  function openTaskWithSanta(taskId) {
    if (!getTaskById(taskId)) return;
    setFlyingTaskId(taskId);
  }

  const handleSantaFlightComplete = useCallback(() => {
    setFlyingTaskId((pendingId) => {
      if (pendingId && getTaskById(pendingId)) {
        setViewState({ view: 'task', taskId: pendingId });
        setProgress((prev) => ({ ...prev, location: pendingId }));
        updateLessonLocation(pendingId);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return null;
    });
  }, []);

  function navigateToResults() {
    setFlyingTaskId(null);
    setViewState({ view: 'result', taskId: null });
    setProgress((prev) => ({ ...prev, location: 'result' }));
    updateLessonLocation('result');
    scrollToTop();
  }

  function handleTaskSubmit(taskId, evaluationResult) {
    setProgress((prev) => {
      const nextSubmitted = {
        ...(prev.submitted || {}),
        [taskId]: evaluationResult
      };

      return saveProgress({
        submitted: nextSubmitted,
        location: taskId
      });
    });
  }

  function handleResetLocal() {
    const cleared = resetLocalProgress();
    setProgress(cleared);
    setFlyingTaskId(null);
    setViewState({ view: 'calendar', taskId: null });
    scrollToTop();
  }

  function handleToggleMusic() {
    jingleBellsPlayer.toggleMute();
  }

  function handleToggleLanguage() {
    setLang((prev) => (prev === 'en' ? 'de' : 'en'));
  }

  const activeTask = viewState.view === 'task' ? getTaskById(viewState.taskId) : null;
  const flyingTask = flyingTaskId ? getTaskById(flyingTaskId) : null;
  const allCompleted = progress.completedCount >= TASKS.length;

  return (
    <div className="relative min-h-screen flex flex-col">
      <SnowfallLayer />

      {/* Flying Santa Claus & Reindeer Transition Overlay */}
      {flyingTask && (
        <SantaTransition
          task={flyingTask}
          lang={lang}
          onComplete={handleSantaFlightComplete}
        />
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="relative z-20 bg-white/92 backdrop-blur-sm border-b border-[#cde0ef]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={navigateToCalendar}
            className="font-display text-base sm:text-xl font-semibold tracking-tight text-[#0c2138] hover:text-[#163759] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brand}
          </button>

          {/* Zone 2: Clean Single-Line Nav Controls */}
          <nav
            aria-label={t.navAria}
            className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-[#324d69]"
          >
            <button
              type="button"
              onClick={navigateToCalendar}
              className={`hidden md:inline-block hover:text-[#0c2138] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer ${
                viewState.view === 'calendar' ? 'text-[#0c2138] underline' : ''
              }`}
            >
              {t.navCalendar}
            </button>
            <button
              type="button"
              onClick={navigateToResults}
              className={`hidden md:inline-block hover:text-[#0c2138] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer ${
                viewState.view === 'result' ? 'text-[#0c2138] underline' : ''
              }`}
            >
              {t.navResults}
            </button>
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-pressed={audioState.isPlaying}
              aria-label={audioState.isPlaying ? t.musicTurnOffAria : t.musicTurnOnAria}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                audioState.isPlaying
                  ? 'border-[#e5c478] bg-[#fdf7e7] text-[#8a5d10] hover:bg-[#faf0d4]'
                  : 'border-[#cde0ef] bg-[#f5fafe] text-[#163759] hover:bg-[#eaf4fc]'
              }`}
            >
              {audioState.isPlaying ? (
                <Volume2 className="w-4 h-4 text-[#b8862b]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#46607a]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {audioState.isPlaying ? t.musicOn : t.musicOff}
              </span>
            </button>

            {/* EN / DE Language Toggle */}
            <button
              type="button"
              onClick={handleToggleLanguage}
              aria-label={t.languageToggleAria}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-lg border border-[#cde0ef] bg-[#f5fafe] hover:bg-[#eaf4fc] text-[#0c2138] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#163759]" aria-hidden="true" />
              <span className={lang === 'en' ? 'text-[#0c2138]' : 'text-[#6c859e] font-normal'}>
                EN
              </span>
              <span className="text-[#9fb8cf]" aria-hidden="true">
                /
              </span>
              <span className={lang === 'de' ? 'text-[#0c2138]' : 'text-[#6c859e] font-normal'}>
                DE
              </span>
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {viewState.view === 'result' ? (
              <button
                type="button"
                onClick={navigateToCalendar}
                className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.toCalendar}
              </button>
            ) : (
              <button
                type="button"
                onClick={navigateToResults}
                className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg bg-[#0c2138] hover:bg-[#163759] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.resultsWithScore(progress.totalScore, MAX_TOTAL_POINTS)}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* High-level ScoreBoard */}
        {viewState.view !== 'result' && (
          <ScoreBoard
            submitted={progress.submitted}
            totalScore={progress.totalScore}
            completedCount={progress.completedCount}
            lang={lang}
          />
        )}

        {viewState.view === 'calendar' && (
          <AdventCalendar
            submitted={progress.submitted}
            totalScore={progress.totalScore}
            completedCount={progress.completedCount}
            lang={lang}
            onOpenTask={openTaskWithSanta}
            onOpenResults={navigateToResults}
          />
        )}

        {viewState.view === 'task' && activeTask && (
          <TaskCard
            task={activeTask}
            submission={progress.submitted[activeTask.id] || null}
            allSubmitted={progress.submitted}
            lang={lang}
            onSubmitTask={handleTaskSubmit}
            onBackToCalendar={navigateToCalendar}
            onNavigateTask={navigateToTaskDirect}
            onOpenResults={navigateToResults}
            allCompleted={allCompleted}
          />
        )}

        {viewState.view === 'result' && (
          <ResultPage
            submitted={progress.submitted}
            totalScore={progress.totalScore}
            completedCount={progress.completedCount}
            scormConnected={scormConnected}
            lang={lang}
            onOpenTask={openTaskWithSanta}
            onBackToCalendar={navigateToCalendar}
            onResetLocal={handleResetLocal}
          />
        )}
      </main>

      {/* Clean Academic Footer */}
      <footer className="relative z-10 border-t border-[#cde0ef] bg-white/80 mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#46607a]">
          <p>{t.footerLeft}</p>
          <p className="font-mono-tabular whitespace-nowrap">{t.maxPointsFull(MAX_TOTAL_POINTS)}</p>
        </div>
      </footer>
    </div>
  );
}
