import { ArrowRight, ChevronLeft, Menu, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AptitudeSection } from './components/AptitudeSection';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { MarkdownContent } from './components/MarkdownContent';
import { McqSection } from './components/McqSection';
import { SamplePaperSection } from './components/SamplePaperSection';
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
      return localStorage.getItem('exam_dark_mode') === 'true';
    } catch {
      return false;
    }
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

  const toggleRevised = (id: string) => {
    setRevisedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openSubject = (id: SubjectId, tab?: SubjectTab, qId?: string) => {
    setSelectedSubject(id);
    setActiveTab(tab ?? getDefaultTab(id));
    setFocusQuestionId(qId ?? null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setSelectedSubject('home');
    setFocusQuestionId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      <div className="min-h-screen bg-[#FAF8F4] dark:bg-[#0B0B0D] text-[#141413] dark:text-zinc-100">
        {/* Clean Single Navbar */}
        <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-zinc-800/80 bg-[#FAF8F4]/90 dark:bg-[#0B0B0D]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-stone-900 dark:text-zinc-100 hover:opacity-75 transition-opacity shrink-0"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-blue-700 dark:bg-blue-400" />
              <span>Sem 3 Finals</span>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {SUBJECTS.map((s) => {
                const isActive = selectedSubject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => openSubject(s.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 hover:bg-stone-200/50 dark:hover:bg-zinc-800/60'
                    }`}
                  >
                    {s.shortName}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleManualSync}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-stone-500 dark:text-zinc-400 hover:border-stone-300 dark:hover:border-zinc-700 transition-colors"
              title={
                syncSha
                  ? `Auto-synced with GitHub (${syncSha.slice(0, 7)}). Click to refresh.`
                  : 'Sync latest changes from GitHub'
              }
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  syncStatus === 'checking' ? 'animate-spin text-blue-600 dark:text-blue-400' : ''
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
              className="inline-flex items-center gap-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 sm:px-3 py-1.5 text-xs text-stone-500 dark:text-zinc-400 hover:border-stone-300 dark:hover:border-zinc-700 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline font-mono text-[10px] text-stone-400 dark:text-zinc-500">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 text-stone-600 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 text-stone-600 dark:text-zinc-300"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean Responsive Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 space-y-1">
            <button
              type="button"
              onClick={goHome}
              className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                selectedSubject === 'home'
                  ? 'bg-stone-100 dark:bg-zinc-800 text-stone-900 dark:text-zinc-100'
                  : 'text-stone-600 dark:text-zinc-400'
              }`}
            >
              <span>All Subjects</span>
            </button>
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => openSubject(s.id)}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                  selectedSubject === s.id
                    ? 'bg-stone-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-medium'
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
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {selectedSubject === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Editorial Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-zinc-800 pb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-stone-500 dark:text-zinc-400">
                    B.E. / B.Tech Semester 3 · End-Sem Schedule
                  </p>
                  <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-normal tracking-tight text-stone-900 dark:text-zinc-100">
                    Your 6 Exam Subjects
                  </h1>
                </div>

                <div className="text-xs sm:text-sm text-stone-500 dark:text-zinc-400 tabular-nums">
                  Revised{' '}
                  <span className="font-semibold text-stone-900 dark:text-zinc-100">
                    {overallStats.totalRevised}
                  </span>{' '}
                  / {overallStats.totalTheory} theory questions
                </div>
              </div>

              {nextExam && (
                <button
                  type="button"
                  onClick={() => openSubject(nextExam.subject.id)}
                  className="w-full flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-left hover:border-stone-400 dark:hover:border-zinc-600 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-blue-700 dark:text-blue-400 font-semibold shrink-0">
                      Next Exam
                    </span>
                    <span className="text-sm font-medium text-stone-900 dark:text-zinc-100 truncate">
                      {nextExam.subject.shortName} · {nextExam.subject.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs text-stone-500 dark:text-zinc-400 shrink-0">
                    <span>{nextExam.subject.examDateDisplay}</span>
                    <span className="text-stone-900 dark:text-zinc-200 font-semibold">
                      {nextExam.days === 0 ? 'Today' : `in ${nextExam.days}d`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              )}

              {/* Clean Clickable Subject Cards with Exam Dates Underneath */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUBJECTS.map((s, idx) => {
                  const data = subjectDataMap[s.id];
                  const days = getDaysLeft(s.examDate);
                  const theoryTotal = data.threeMarks.length + data.sixMarks.length;
                  const theoryRevised =
                    data.threeMarks.filter((q) => revisedIds[q.id]).length +
                    data.sixMarks.filter((q) => revisedIds[q.id]).length;
                  const progressPct =
                    theoryTotal > 0 ? Math.round((theoryRevised / theoryTotal) * 100) : 0;

                  const parts: string[] = [];
                  if (data.threeMarks.length) parts.push(`${data.threeMarks.length} 3M`);
                  if (data.sixMarks.length) parts.push(`${data.sixMarks.length} 6M`);
                  if (data.mcqs.length) parts.push(`${data.mcqs.length} MCQs`);
                  if (data.samplePapers.length) parts.push(`${data.samplePapers.length} Papers`);
                  if (data.aptitudeSets?.length) parts.push(`${data.aptitudeSets.length} Sets`);

                  return (
                    <motion.button
                      key={s.id}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -2 }}
                      onClick={() => openSubject(s.id)}
                      className="relative overflow-hidden group text-left rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between hover:border-stone-400 dark:hover:border-zinc-600 transition-colors"
                    >
                      {theoryTotal > 0 && progressPct > 0 && (
                        <span
                          className="absolute top-0 left-0 h-0.5 bg-blue-700 dark:bg-blue-400 transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      )}
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-stone-400 dark:text-zinc-500">
                            {s.paperCode}
                          </span>
                          <span className="font-mono text-xs text-stone-500 dark:text-zinc-400 tabular-nums">
                            {days > 0 ? `${days}d left` : days === 0 ? 'Today' : 'Done'}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-lg font-semibold tracking-tight text-stone-900 dark:text-zinc-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                          {s.shortName} · {s.name}
                        </h2>

                        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-stone-500 dark:text-zinc-400 line-clamp-2">
                          {s.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-stone-100 dark:border-zinc-800">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="font-mono text-xs font-semibold text-stone-900 dark:text-zinc-100">
                              {s.examDateDisplay}
                            </div>
                            <div className="font-mono text-[11px] text-stone-500 dark:text-zinc-400 mt-0.5">
                              {s.examTime}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-stone-400 dark:text-zinc-500 group-hover:text-stone-900 dark:group-hover:text-zinc-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>

                        <div className="mt-2.5 text-[11px] text-stone-400 dark:text-zinc-500 tabular-nums">
                          {parts.join(' · ')}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            currentMeta &&
            currentData && (
              <motion.div
                key={currentMeta.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl mx-auto space-y-6"
              >
                {/* Subject Header */}
                <div>
                  <button
                    type="button"
                    onClick={goHome}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 transition-colors mb-3"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    All Subjects
                  </button>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <div className="font-mono text-xs text-stone-500 dark:text-zinc-400">
                        {currentMeta.paperCode} · {currentMeta.shortName}
                      </div>
                      <h1 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-stone-900 dark:text-zinc-100 mt-0.5">
                        {currentMeta.name}
                      </h1>
                    </div>
                    <div className="font-mono text-xs text-stone-500 dark:text-zinc-400 sm:text-right">
                      <div>{currentMeta.examDateDisplay}</div>
                      <div>{currentMeta.examTime}</div>
                    </div>
                  </div>

                  {/* Clean Underline Tabs */}
                  <div className="mt-5 flex items-center gap-5 border-b border-stone-200 dark:border-zinc-800 overflow-x-auto">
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
                              ? 'text-stone-900 dark:text-zinc-100'
                              : 'text-stone-500 dark:text-zinc-400 hover:text-stone-800 dark:hover:text-zinc-200'
                          }`}
                        >
                          {tab.label}
                          {isActive && (
                            <motion.span
                              layoutId="subject-tab-underline"
                              transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                              className="absolute inset-x-0 bottom-0 h-0.5 bg-stone-900 dark:bg-zinc-100"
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
                      <div className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6">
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
