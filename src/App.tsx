import { ArrowUp, ChevronLeft, Menu, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AptitudeSection } from './components/AptitudeSection';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { MarkdownContent } from './components/MarkdownContent';
import { McqSection } from './components/McqSection';
import { SamplePaperSection } from './components/SamplePaperSection';
import { ScrollFilm } from './components/ScrollFilm';
import { SubjectStage3D } from './components/SubjectStage3D';
import { TheorySection } from './components/TheorySection';
import { SUBJECTS, SUBJECT_DATA } from './data';
import { loadCachedSync, syncWithGitHub, type SyncStatus } from './lib/githubSync';
import type { SubjectData, SubjectId } from './types/exam';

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

export function App() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'home'>('home');
  const [activeTab, setActiveTab] = useState<SubjectTab>('3m');
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [subjectDataMap, setSubjectDataMap] = useState<Record<SubjectId, SubjectData>>(
    () => loadCachedSync()?.data ?? SUBJECT_DATA
  );
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('checking');
  const [syncSha, setSyncSha] = useState<string | undefined>(
    () => loadCachedSync()?.commitSha
  );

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

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('exam_dark_mode') !== 'false';
    } catch {
      return true;
    }
  });
  const lenis = useLenis();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { scrollY, scrollYProgress: pageScroll } = useScroll();
  const pageScaleX = useSpring(pageScroll, { stiffness: 200, damping: 32, restDelta: 0.001 });
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowBackToTop((prev) => (prev === latest > 420 ? prev : latest > 420));
  });

  const [revisedIds, setRevisedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('exam_revised_ids');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('exam_dark_mode', String(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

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

  useEffect(() => {
    if (searchOpen) lenis?.stop();
    else lenis?.start();
  }, [searchOpen, lenis]);

  const toggleRevised = (id: string) => {
    setRevisedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openSubject = (id: SubjectId, tab?: SubjectTab, qId?: string) => {
    setSelectedSubject(id);
    setActiveTab(tab ?? getDefaultTab(id));
    setFocusQuestionId(qId ?? null);
    setMobileMenuOpen(false);
    lenis?.reset();
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setSelectedSubject('home');
    setFocusQuestionId(null);
    setMobileMenuOpen(false);
    lenis?.reset();
    window.scrollTo(0, 0);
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

  const currentMeta =
    selectedSubject === 'home'
      ? null
      : SUBJECTS.find((s) => s.id === selectedSubject) ?? null;
  const currentData =
    selectedSubject === 'home' ? null : subjectDataMap[selectedSubject];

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
      <div className="relative min-h-screen bg-[#FAF8F4] dark:bg-[#09090B] text-[#141413] dark:text-zinc-100 overflow-x-clip">
        {/* Studio Architectural Grid & Subtle Warm Ember Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 studio-grid"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-40 -right-24 z-0 h-[520px] w-[520px] rounded-full bg-orange-500/10 blur-[130px] dark:bg-orange-500/14"
        />

        {/* Clean Single Floating Navbar matching Reference Studio */}
        <header className="sticky top-0 z-30 border-b border-stone-200/70 dark:border-white/10 bg-[#FAF8F4]/80 dark:bg-[#09090B]/75 backdrop-blur-xl">
          <motion.div
            aria-hidden="true"
            style={{ scaleX: pageScaleX, transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-orange-500/85"
          />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900 dark:text-white hover:opacity-80 transition-opacity shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-stone-900 dark:text-white"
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
              <span>Sem 3</span>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              <button
                type="button"
                onClick={goHome}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedSubject === 'home'
                    ? 'text-stone-900 dark:text-white'
                    : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {selectedSubject === 'home' && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-stone-300 dark:border-white/20 bg-stone-200/70 dark:bg-white/10"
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
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-stone-900 dark:text-white'
                        : 'text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-full border border-stone-300 dark:border-white/20 bg-stone-200/70 dark:bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{s.shortName}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleManualSync}
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs text-stone-600 dark:text-zinc-300 hover:border-stone-400 dark:hover:border-white/30 transition-colors"
                title={
                  syncSha
                    ? `Auto-synced with GitHub (${syncSha.slice(0, 7)}). Click to refresh.`
                    : 'Sync latest changes from GitHub'
                }
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    syncStatus === 'checking' ? 'animate-spin text-orange-500' : ''
                  }`}
                />
                <span className="hidden sm:inline">
                  {syncStatus === 'checking'
                    ? 'Syncing'
                    : syncStatus === 'updated'
                      ? 'Updated'
                      : syncStatus === 'error'
                        ? 'Cached'
                        : 'Synced'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 text-white dark:bg-white dark:text-zinc-950 px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline font-mono text-[10px] opacity-65">⌘K</kbd>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                className="rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-white/5 p-1.5 text-stone-600 dark:text-zinc-300 hover:border-stone-400 dark:hover:border-white/30 transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden rounded-full border border-stone-300 dark:border-white/15 bg-white/80 dark:bg-white/5 p-1.5 text-stone-600 dark:text-zinc-300"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Clean Responsive Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-stone-200 dark:border-white/10 bg-white/95 dark:bg-[#0D0D10]/95 backdrop-blur-xl px-4 py-3 space-y-1">
              <button
                type="button"
                onClick={goHome}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium ${
                  selectedSubject === 'home'
                    ? 'bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-white'
                    : 'text-stone-600 dark:text-zinc-400'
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
                      ? 'bg-stone-900 text-white dark:bg-white dark:text-zinc-950 font-medium'
                      : 'text-stone-700 dark:text-zinc-300'
                  }`}
                >
                  <span>
                    {s.shortName} — {s.name}
                  </span>
                  <span className="font-mono text-xs opacity-70">{s.examDateDisplay}</span>
                </button>
              ))}
            </div>
          )}
        </header>

        {/* Main Content */}
        <main
          className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 ${
            selectedSubject === 'home' ? 'pt-0 pb-12' : 'py-8 sm:py-12'
          }`}
        >
          <AnimatePresence mode="wait">
            {selectedSubject === 'home' ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <ScrollFilm
                  nextExamLabel={nextExam?.subject.shortName}
                  onOpenNextExam={
                    nextExam ? () => openSubject(nextExam.subject.id) : undefined
                  }
                />
                <SubjectStage3D
                  subjectDataMap={subjectDataMap}
                  revisedIds={revisedIds}
                  overallRevised={overallStats.totalRevised}
                  overallTotal={overallStats.totalTheory}
                  nextExam={nextExam}
                  getDaysLeft={getDaysLeft}
                  onOpenSubject={(id) => openSubject(id)}
                  onOpenSearch={() => setSearchOpen(true)}
                />
              </motion.div>
            ) : (
              currentMeta &&
              currentData && (
                <motion.div
                  key={currentMeta.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-4xl mx-auto space-y-6"
                >
                  {/* Subject Header */}
                  <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl p-5 sm:p-6">
                    <button
                      type="button"
                      onClick={goHome}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-stone-600 dark:text-zinc-300 hover:text-stone-900 dark:hover:text-white hover:border-stone-300 dark:hover:border-white/25 transition-colors mb-4"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      Overview
                    </button>

                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <div className="font-mono text-xs text-orange-600 dark:text-orange-400">
                          {currentMeta.paperCode} · {currentMeta.shortName}
                        </div>
                        <h1 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-stone-900 dark:text-zinc-100 mt-0.5">
                          {currentMeta.name}
                        </h1>
                      </div>
                      <div className="font-mono text-xs text-stone-500 dark:text-zinc-400 sm:text-right">
                        <div className="text-stone-900 dark:text-zinc-200 font-semibold">
                          {currentMeta.examDateDisplay}
                        </div>
                        <div>{currentMeta.examTime}</div>
                      </div>
                    </div>

                    {/* Clean Underline Tabs */}
                    <div className="mt-5 flex items-center gap-5 border-b border-stone-200 dark:border-white/10 overflow-x-auto">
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
                            className={`relative pb-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                              isActive
                                ? 'text-stone-900 dark:text-white'
                                : 'text-stone-500 dark:text-zinc-400 hover:text-stone-800 dark:hover:text-zinc-200'
                            }`}
                          >
                            {tab.label}
                            {isActive && (
                              <motion.span
                                layoutId="subject-tab-underline"
                                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                                className="absolute inset-x-0 bottom-0 h-0.5 bg-orange-600 dark:bg-orange-500"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Tab View */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedSubject}-${activeTab}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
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
                          key={`${selectedSubject}-papers`}
                          papers={currentData.samplePapers}
                        />
                      )}

                      {activeTab === 'sets' && currentData.aptitudeSets && (
                        <AptitudeSection sets={currentData.aptitudeSets} />
                      )}

                      {activeTab === 'syllabus' && currentData.syllabusMarkdown && (
                        <div className="rounded-2xl border border-stone-200/80 dark:border-white/10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl p-5 sm:p-6">
                          <MarkdownContent content={currentData.syllabusMarkdown} />
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                if (lenis) lenis.scrollTo(0, { duration: 0.8 });
                else window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Scroll back to top"
              className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full bg-white/90 dark:bg-[#111114]/90 backdrop-blur-xl text-stone-900 dark:text-white shadow-xl flex items-center justify-center hover:text-orange-500 transition-colors"
            >
              <svg
                viewBox="0 0 48 48"
                className="pointer-events-none absolute inset-0 w-full h-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="24"
                  cy="24"
                  r="21"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength: pageScaleX }}
                />
              </svg>
              <ArrowUp className="relative z-10 w-4 h-4" />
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
