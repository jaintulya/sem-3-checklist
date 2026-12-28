import {
  ArrowUp,
  ChevronLeft,
  Menu,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AptitudeSection } from './components/AptitudeSection';
import { GlobalSearchModal, type SearchTargetTab } from './components/GlobalSearchModal';
import { HomeDashboard } from './components/HomeDashboard';
import { MarkdownContent } from './components/MarkdownContent';
import { McqSection } from './components/McqSection';
import { SamplePaperSection } from './components/SamplePaperSection';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { TheorySection } from './components/TheorySection';
import { SUBJECTS, SUBJECT_DATA } from './data';
import { loadCachedSync, syncWithGitHub, type SyncStatus } from './lib/githubSync';
import { applyTheme, getInitialTheme } from './lib/theme';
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

export function App() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'home'>('home');
  const [activeTab, setActiveTab] = useState<SubjectTab>('3m');
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [theme, setTheme] = useState<ThemeId>(() => getInitialTheme());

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

  const openSubject = (id: SubjectId, tab?: SubjectTab | SearchTargetTab, qId?: string) => {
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
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] overflow-x-clip">
        {/* Subtle Editorial Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 study-grid"
        />

        {/* Single Clean Sticky Header */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg-header)] backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--fg)] hover:opacity-80 transition-opacity shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[var(--accent)]"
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

            <nav aria-label="Subjects" className="hidden md:flex items-center gap-1">
              <button
                type="button"
                onClick={goHome}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedSubject === 'home'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)] border border-transparent'
                }`}
              >
                Overview
              </button>

              {SUBJECTS.map((s) => {
                const isActive = selectedSubject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => openSubject(s.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)] border border-transparent'
                    }`}
                  >
                    {s.shortName}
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
                    ? `Synced with GitHub (${syncSha.slice(0, 7)}) while preserving local verified answers. Click to check updates.`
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

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fg)] text-[var(--bg)] px-3 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity"
                aria-label="Search questions"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline font-mono text-[10px] opacity-65">⌘K</kbd>
              </button>

              <ThemeSwitcher theme={theme} onChange={setTheme} variant="popover" />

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
                transition={{ duration: 0.16 }}
                className="md:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--bg-elevated)]"
              >
                <div className="px-4 py-3 space-y-3">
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

                  <div className="pt-2 border-t border-[var(--border)]">
                    <ThemeSwitcher theme={theme} onChange={setTheme} variant="inline" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Main Content */}
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9">
          {selectedSubject === 'home' ? (
            <HomeDashboard
              subjectDataMap={subjectDataMap}
              revisedIds={revisedIds}
              overallRevised={overallStats.totalRevised}
              overallTotal={overallStats.totalTheory}
              nextExam={nextExam}
              getDaysLeft={getDaysLeft}
              onOpenSubject={(id) => openSubject(id)}
              onOpenSearch={() => setSearchOpen(true)}
            />
          ) : (
            currentMeta &&
            currentData && (
              <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
                {/* Subject Header */}
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-6 shadow-[var(--shadow-card)]">
                  <button
                    type="button"
                    onClick={goHome}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-inset)] px-3 py-1 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors mb-3.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Overview
                  </button>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
                    <div className="min-w-0">
                      <div className="font-mono text-xs text-[var(--accent)]">
                        {currentMeta.paperCode} · {currentMeta.shortName}
                      </div>
                      <h1 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[var(--fg)] mt-0.5 leading-tight">
                        {currentMeta.name}
                      </h1>
                    </div>
                    <div className="font-mono text-xs text-[var(--fg-muted)] sm:text-right shrink-0">
                      <div className="text-[var(--fg)] font-semibold">
                        {currentMeta.examDateDisplay}
                      </div>
                      <div>{currentMeta.examTime}</div>
                    </div>
                  </div>

                  {/* Clean Responsive Underline Tabs (no visible ugly scrollbar) */}
                  <div className="mt-4 flex items-center gap-4 sm:gap-5 border-b border-[var(--border)] overflow-x-auto no-scrollbar">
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
                          className={`relative pb-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
                            isActive
                              ? 'text-[var(--fg)]'
                              : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                          }`}
                        >
                          {tab.label}
                          {isActive && (
                            <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--accent)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Tab View */}
                <div>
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
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
                      <MarkdownContent content={currentData.syllabusMarkdown} />
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </main>

        {/* Subtle Back-to-Top Floating Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.16 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="fixed bottom-5 right-5 z-40 h-10 w-10 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-lg flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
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
