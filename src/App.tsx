import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  Menu,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AptitudeSection } from './components/AptitudeSection';
import { GlobalSearchModal, type SearchTargetTab } from './components/GlobalSearchModal';
import { HomeDashboard, type HomeLaunchTab } from './components/HomeDashboard';
import { MarkdownContent } from './components/MarkdownContent';
import { McqSection } from './components/McqSection';
import { SamplePaperSection } from './components/SamplePaperSection';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { TheorySection } from './components/TheorySection';
import { SUBJECTS, SUBJECT_DATA } from './data';
import { loadCachedSync, syncWithGitHub, type SyncStatus } from './lib/githubSync';
import { EASE_EDITORIAL, PAGE_TRANSITION, SPRING_SNAPPY } from './lib/motion';
import {
  applyFontScale,
  applyTheme,
  getInitialFontScale,
  getInitialTheme,
  type FontScaleId,
} from './lib/theme';
import type { SubjectData, SubjectId, ThemeId } from './types/exam';

type SubjectTab = '3m' | '6m' | 'mcqs' | 'papers' | 'sets' | 'syllabus';

function getDaysLeft(dateStr: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = dateStr.split('-').map(Number);
  const exam = new Date(y, m - 1, d);
  return Math.round((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function getNextExam() {
  for (const s of SUBJECTS) {
    const days = getDaysLeft(s.examDate);
    if (days >= 0) return { subject: s, days };
  }
  return null;
}

function getDefaultTab(subjectId: SubjectId): SubjectTab {
  if (subjectId === 'aptitude') return 'sets';
  return '3m';
}

function ProgressRing({ pct }: { pct: number }) {
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative h-12 w-12 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="3.5"
        />
        <motion.circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={false}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-semibold text-[var(--fg)] tabular-nums">
        {pct}%
      </span>
    </div>
  );
}

export function App() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'home'>('home');
  const [activeTab, setActiveTab] = useState<SubjectTab>('3m');
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [theme, setTheme] = useState<ThemeId>(() => getInitialTheme());
  const [fontScale, setFontScale] = useState<FontScaleId>(() => getInitialFontScale());

  // GPU-only reading progress hairline along sticky header when studying a subject
  const { scrollYProgress } = useScroll();
  const smoothScrollX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [subjectDataMap, setSubjectDataMap] = useState<Record<SubjectId, SubjectData>>(
    () => loadCachedSync()?.data ?? SUBJECT_DATA
  );
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('checking');
  const [syncSha, setSyncSha] = useState<string | undefined>(
    () => loadCachedSync()?.commitSha
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyFontScale(fontScale);
  }, [fontScale]);

  useEffect(() => {
    let cancelled = false;
    syncWithGitHub(false).then((res) => {
      if (cancelled) return;
      setSubjectDataMap(res.data);
      setSyncStatus(res.status);
      if (res.commitSha) setSyncSha(res.commitSha);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleManualSync = async () => {
    if (syncStatus === 'checking') return;
    setSyncStatus('checking');
    try {
      const res = await syncWithGitHub(true);
      setSubjectDataMap(res.data);
      setSyncStatus(res.status);
      if (res.commitSha) setSyncSha(res.commitSha);
    } catch {
      setSyncStatus('error');
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 420;
      setShowBackToTop((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [revisedIds, setRevisedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('exam_revised_ids');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('exam_revised_ids', JSON.stringify(revisedIds));
    } catch {
      // ignore storage errors
    }
  }, [revisedIds]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleRevised = (id: string) => {
    setRevisedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openSubject = (
    id: SubjectId,
    tab?: SubjectTab | SearchTargetTab | HomeLaunchTab,
    qId?: string
  ) => {
    setSelectedSubject(id);
    setActiveTab(tab ?? getDefaultTab(id));
    setFocusQuestionId(qId ?? null);
    setMobileMenuOpen(false);
    if (!qId) window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goHome = () => {
    setSelectedSubject('home');
    setFocusQuestionId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const overallStats = useMemo(() => {
    let totalTheory = 0;
    let totalRevised = 0;

    for (const s of SUBJECTS) {
      const d = subjectDataMap[s.id];
      totalTheory += d.threeMarks.length + d.sixMarks.length;
      totalRevised +=
        d.threeMarks.filter((q) => revisedIds[q.id]).length +
        d.sixMarks.filter((q) => revisedIds[q.id]).length;
    }
    return { totalTheory, totalRevised };
  }, [revisedIds, subjectDataMap]);

  const currentIndex =
    selectedSubject === 'home' ? -1 : SUBJECTS.findIndex((s) => s.id === selectedSubject);
  const currentMeta = currentIndex >= 0 ? SUBJECTS[currentIndex] : null;
  const prevSubject = currentIndex > 0 ? SUBJECTS[currentIndex - 1] : null;
  const nextSubject =
    currentIndex >= 0 && currentIndex < SUBJECTS.length - 1
      ? SUBJECTS[currentIndex + 1]
      : null;

  const currentData =
    selectedSubject === 'home' ? null : subjectDataMap[selectedSubject];

  const currentSubjectProgress = useMemo(() => {
    if (!currentData) return null;
    const total = currentData.threeMarks.length + currentData.sixMarks.length;
    if (total === 0) return null;
    const done =
      currentData.threeMarks.filter((q) => revisedIds[q.id]).length +
      currentData.sixMarks.filter((q) => revisedIds[q.id]).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [currentData, revisedIds]);

  const nextExam = getNextExam();

  const subjectTabs = useMemo(() => {
    if (!currentData) return [];
    const tabs: { id: SubjectTab; label: string }[] = [];
    if (currentData.threeMarks.length > 0)
      tabs.push({ id: '3m', label: `3-Mark (${currentData.threeMarks.length})` });
    if (currentData.sixMarks.length > 0)
      tabs.push({ id: '6m', label: `6-Mark (${currentData.sixMarks.length})` });
    if (currentData.aptitudeSets)
      tabs.push({ id: 'sets', label: `Practice Sets (${currentData.aptitudeSets.length})` });
    if (currentData.mcqs.length > 0)
      tabs.push({
        id: 'mcqs',
        label:
          selectedSubject === 'aptitude'
            ? `Unique MCQs (${currentData.mcqs.length})`
            : `MCQs (${currentData.mcqs.length})`,
      });
    if (currentData.samplePapers.length > 0)
      tabs.push({ id: 'papers', label: `Sample Papers (${currentData.samplePapers.length})` });
    if (currentData.syllabusMarkdown) tabs.push({ id: 'syllabus', label: 'Syllabus' });
    return tabs;
  }, [currentData, selectedSubject]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] overflow-x-clip">
        {/* Subtle Editorial Dot Backdrop & Soft Theme Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 study-dots opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-36 right-[-6rem] z-0 h-[440px] w-[440px] rounded-full blur-[120px]"
          style={{ backgroundColor: 'var(--aura-primary)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/3 -left-32 z-0 h-[360px] w-[360px] rounded-full blur-[120px]"
          style={{ backgroundColor: 'var(--aura-secondary)' }}
        />

        {/* Single Clean Sticky Header */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg-header)] backdrop-blur-xl">
          {selectedSubject !== 'home' && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothScrollX, transformOrigin: 'left center' }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--accent)]"
            />
          )}

          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--fg)] hover:opacity-85 transition-opacity shrink-0"
            >
              <span className="h-7 w-7 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[var(--accent)]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="5.5" r="2.6" />
                  <circle cx="6.2" cy="17" r="2.6" />
                  <circle cx="17.8" cy="17" r="2.6" />
                  <path
                    d="M12 7.5 7.4 15.5M12 7.5l4.6 8M8.5 17h7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-semibold">Sem 3</span>
            </button>

            <nav
              aria-label="Subjects"
              className="hidden md:flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-1"
            >
              <button
                type="button"
                onClick={goHome}
                className={`relative rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedSubject === 'home'
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {selectedSubject === 'home' && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                  />
                )}
                <span className="relative z-10">Overview</span>
              </button>

              {SUBJECTS.map((s) => {
                const isActive = selectedSubject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => openSubject(s.id)}
                    className={`relative rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                      />
                    )}
                    <span className="relative z-10">{s.shortName}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleManualSync}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)] transition-colors"
                title={
                  syncSha
                    ? `Synced with GitHub (${syncSha.slice(0, 7)}) while preserving verified local answers. Click to check updates.`
                    : 'Check GitHub for newly added questions'
                }
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    syncStatus === 'checking' ? 'animate-spin text-[var(--accent)]' : ''
                  }`}
                />
                <span className="hidden lg:inline">
                  {syncStatus === 'checking'
                    ? 'Syncing'
                    : syncStatus === 'updated'
                      ? 'Updated'
                      : syncStatus === 'error'
                        ? 'Local'
                        : 'Synced'}
                </span>
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity"
                aria-label="Search questions"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline font-mono text-[10px] opacity-65">⌘K</kbd>
              </motion.button>

              <ThemeSwitcher
                theme={theme}
                onChange={setTheme}
                fontScale={fontScale}
                onFontScaleChange={setFontScale}
                variant="popover"
              />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1.5 text-[var(--fg-secondary)]"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Responsive Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                className="md:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--bg-elevated)]"
              >
                <div className="px-4 py-3.5 space-y-3.5">
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={goHome}
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium ${
                        selectedSubject === 'home'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--fg-secondary)]'
                      }`}
                    >
                      <span>Overview — All 6 Subjects</span>
                    </button>
                    {SUBJECTS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => openSubject(s.id)}
                        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-sm ${
                          selectedSubject === s.id
                            ? 'bg-[var(--accent)] text-[var(--accent-fg)] font-semibold'
                            : 'text-[var(--fg-secondary)]'
                        }`}
                      >
                        <span className="truncate pr-2">
                          {s.shortName} — {s.name}
                        </span>
                        <span className="font-mono text-xs opacity-75 shrink-0">
                          {s.examDateDisplay}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border)]">
                    <ThemeSwitcher
                      theme={theme}
                      onChange={setTheme}
                      fontScale={fontScale}
                      onFontScaleChange={setFontScale}
                      variant="inline"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content with Smooth Page & Tab Transitions */}
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9">
          <AnimatePresence mode="wait">
            {selectedSubject === 'home' ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={PAGE_TRANSITION}
              >
                <HomeDashboard
                  subjectDataMap={subjectDataMap}
                  revisedIds={revisedIds}
                  overallRevised={overallStats.totalRevised}
                  overallTotal={overallStats.totalTheory}
                  nextExam={nextExam}
                  getDaysLeft={getDaysLeft}
                  onOpenSubject={(id, tab) => openSubject(id, tab)}
                  onOpenSearch={() => setSearchOpen(true)}
                />
              </motion.div>
            ) : (
              currentMeta &&
              currentData && (
                <motion.div
                  key={currentMeta.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={PAGE_TRANSITION}
                  className="max-w-4xl mx-auto space-y-5 sm:space-y-6"
                >
                  {/* Elevated Subject Header with Animated Progress Ring */}
                  <div className="surface-card rounded-3xl p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <button
                        type="button"
                        onClick={goHome}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-inset)] px-3 py-1 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Overview
                      </button>

                      <span className="font-mono text-[11px] rounded-full border border-[var(--border)] bg-[var(--bg-inset)] px-2.5 py-1 text-[var(--fg-muted)]">
                        {currentMeta.paperCode} · {currentMeta.shortName}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="min-w-0">
                        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-[var(--fg)] leading-[1.06]">
                          {currentMeta.name}
                        </h1>
                        <p className="mt-1.5 text-xs sm:text-sm text-[var(--fg-muted)] max-w-2xl">
                          {currentMeta.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--border)] shrink-0">
                        <div className="font-mono text-xs text-[var(--fg-muted)] sm:text-right">
                          <div className="text-[var(--fg)] font-semibold">
                            {currentMeta.examDateDisplay}
                          </div>
                          <div>{currentMeta.examTime}</div>
                        </div>
                        {currentSubjectProgress && (
                          <div
                            className="flex items-center gap-2 pl-3 border-l border-[var(--border)]"
                            title={`${currentSubjectProgress.done} of ${currentSubjectProgress.total} theory questions revised`}
                          >
                            <ProgressRing pct={currentSubjectProgress.pct} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Animated Underline Tabs */}
                    <div className="mt-5 flex items-center gap-4 sm:gap-6 border-b border-[var(--border)] overflow-x-auto no-scrollbar">
                      {subjectTabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setActiveTab(tab.id);
                              setFocusQuestionId(null);
                            }}
                            className={`relative pb-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                              isActive
                                ? 'text-[var(--fg)] font-semibold'
                                : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                            }`}
                          >
                            {tab.label}
                            {isActive && (
                              <motion.span
                                layoutId="subject-tab-underline"
                                transition={SPRING_SNAPPY}
                                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[var(--accent)]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Tab View with Smooth Crossfade */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedSubject}-${activeTab}`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                    >
                      {activeTab === '3m' && (
                        <TheorySection
                          key={`${selectedSubject}-3m-${focusQuestionId ?? ''}`}
                          questions={currentData.threeMarks}
                          marksLabel="3-Mark"
                          revisedIds={revisedIds}
                          onToggleRevised={toggleRevised}
                          focusQuestionId={focusQuestionId}
                        />
                      )}

                      {activeTab === '6m' && (
                        <TheorySection
                          key={`${selectedSubject}-6m-${focusQuestionId ?? ''}`}
                          questions={currentData.sixMarks}
                          marksLabel="6-Mark"
                          revisedIds={revisedIds}
                          onToggleRevised={toggleRevised}
                          focusQuestionId={focusQuestionId}
                        />
                      )}

                      {activeTab === 'mcqs' && (
                        <McqSection
                          key={`${selectedSubject}-mcqs-${focusQuestionId ?? ''}`}
                          mcqs={currentData.mcqs}
                          focusQuestionId={focusQuestionId}
                        />
                      )}

                      {activeTab === 'papers' && (
                        <SamplePaperSection
                          key={`${selectedSubject}-papers-${focusQuestionId ?? ''}`}
                          papers={currentData.samplePapers}
                          focusQuestionId={focusQuestionId}
                        />
                      )}

                      {activeTab === 'sets' && currentData.aptitudeSets && (
                        <AptitudeSection sets={currentData.aptitudeSets} />
                      )}

                      {activeTab === 'syllabus' && currentData.syllabusMarkdown && (
                        <div className="surface-card rounded-2xl p-5 sm:p-6">
                          <MarkdownContent content={currentData.syllabusMarkdown} />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Clean Prev / Overview / Next Subject Switcher Footer */}
                  <nav
                    aria-label="Switch subject"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2"
                  >
                    {prevSubject ? (
                      <motion.button
                        type="button"
                        whileHover={{ x: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => openSubject(prevSubject.id)}
                        className="surface-card-interactive rounded-2xl px-4 py-3 text-left flex items-center gap-2.5"
                      >
                        <ArrowLeft className="w-4 h-4 text-[var(--accent)] shrink-0" />
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            Previous
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] truncate">
                            {prevSubject.shortName}
                          </div>
                        </div>
                      </motion.button>
                    ) : (
                      <div className="hidden sm:block" />
                    )}

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={goHome}
                      className="hidden sm:flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--border-strong)] px-4 py-3 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors"
                    >
                      All 6 Subjects
                    </motion.button>

                    {nextSubject ? (
                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => openSubject(nextSubject.id)}
                        className="surface-card-interactive rounded-2xl px-4 py-3 text-right flex items-center justify-end gap-2.5 col-start-2 sm:col-start-auto"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            Next Exam
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] truncate">
                            {nextSubject.shortName}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
                      </motion.button>
                    ) : (
                      <div />
                    )}
                  </nav>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </main>

        {/* Subtle Back-to-Top Floating Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.93 }}
              transition={SPRING_SNAPPY}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="fixed bottom-5 right-5 z-40 h-10 w-10 rounded-full surface-card text-[var(--fg)] flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {searchOpen && (
            <GlobalSearchModal
              dataMap={subjectDataMap}
              onClose={() => setSearchOpen(false)}
              onSelect={(subj, tab, qId) => openSubject(subj, tab, qId)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
