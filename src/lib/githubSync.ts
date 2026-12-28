import { SUBJECT_DATA } from '../data';
import type {
  AptitudeSection,
  AptitudeSet,
  McqItem,
  SamplePaper,
  SamplePaperSection,
  SamplePaperSubQuestion,
  SubjectData,
  SubjectId,
  TheoryQuestion,
} from '../types/exam';

const REPO_OWNER = 'jaintulya';
const REPO_NAME = 'CGxSU_Semester_1';
const COMMITS_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits?path=Semester_3&per_page=1`;
const RAW_ROOT = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}`;

const STORAGE_KEY = 'sem3_github_sync_v2';
const DATASET_VERSION = '2026-12-28-verified-v2';
const CHECK_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes between automatic checks

const BUNDLED_DSA_IMAGES = new Set([
  'adjlist.png',
  'array.png',
  'bst1.png',
  'bst2.png',
  'chain.png',
  'dll.png',
  'graph1.png',
  'hanoi.png',
  'indexfile.png',
  'merge.png',
  'pointer.png',
  'queue.png',
  'seqfile.png',
  'sll.png',
  'sllins.png',
  'stack.png',
  'trav.png',
  'treeterms.png',
]);

const BUNDLED_APT_IMAGES = new Set([
  'set-a-bar-chart.png',
  'set-a-line-chart.png',
  'set-a-pie-chart.png',
  'set-b-bar-chart.png',
  'set-b-line-chart.png',
  'set-b-pie-chart.png',
  'setc-bar-chart.png',
  'setc-data-table.png',
  'setc-line-chart.png',
  'setc-pie-chart.png',
]);

const PENDING_THEORY_ANSWER =
  '> **New question synced from GitHub.** No answer is included in the repository file yet.';

export interface SyncCache {
  datasetVersion?: string;
  commitSha: string;
  lastCheckedAt: number;
  syncedAt: number;
  data: Record<SubjectId, SubjectData>;
}

export type SyncStatus = 'idle' | 'checking' | 'synced' | 'updated' | 'error';

function norm(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function buildMcqLookup(mcqs: McqItem[]): Map<string, McqItem> {
  const map = new Map<string, McqItem>();
  for (const m of mcqs) {
    map.set(norm(m.question), m);
  }
  return map;
}

function buildTheoryLookup(items: TheoryQuestion[]): Map<string, TheoryQuestion> {
  const map = new Map<string, TheoryQuestion>();
  for (const q of items) {
    map.set(norm(q.question), q);
  }
  return map;
}

function buildSampleLookup(papers: SamplePaper[]) {
  const mcqMap = new Map<string, McqItem>();
  const qMap = new Map<string, SamplePaperSubQuestion>();
  for (const p of papers) {
    for (const sec of p.sections) {
      for (const m of sec.mcqs ?? []) mcqMap.set(norm(m.question), m);
      for (const q of sec.questions ?? []) qMap.set(norm(q.question), q);
    }
  }
  return { mcqMap, qMap };
}

function matchCorrectIndexFromExisting(
  newOpts: { label: string; text: string }[],
  existing?: McqItem
): number | undefined {
  if (!existing || existing.correctIndex === undefined) return undefined;
  const rawTarget = existing.options[existing.correctIndex]?.text.trim();
  if (!rawTarget) return undefined;

  const exactMatches = newOpts
    .map((o, idx) => (o.text.trim() === rawTarget ? idx : -1))
    .filter((idx) => idx >= 0);
  if (exactMatches.length === 1) return exactMatches[0];
  if (exactMatches.length > 1) return undefined;

  const targetNorm = norm(rawTarget);
  if (!targetNorm) return undefined;
  const normMatches = newOpts
    .map((o, idx) => (norm(o.text) === targetNorm ? idx : -1))
    .filter((idx) => idx >= 0);
  return normMatches.length === 1 ? normMatches[0] : undefined;
}

async function fetchRaw(relPath: string, commitSha: string): Promise<string> {
  const encoded = relPath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const res = await fetch(
    `${RAW_ROOT}/${encodeURIComponent(commitSha)}/Semester_3/${encoded}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error(`Failed to fetch ${relPath}: ${res.status}`);
  return res.text();
}

// ---------- DLD Parsers ----------
function syncDld(
  mcqMd: string,
  qbMd: string,
  sp1Md: string,
  sp2Md: string,
  base: SubjectData
): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const base3Map = buildTheoryLookup(base.threeMarks);
  const base6Map = buildTheoryLookup(base.sixMarks);
  const spLookup = buildSampleLookup(base.samplePapers);

  // Parse MCQs (supports both **1.** format and fallback 1. format)
  const mcqs: McqItem[] = [];
  const lines = mcqMd.split(/\r?\n/);
  let curTopic = 'Digital Logic and Design';
  let i = 0;
  while (i < lines.length) {
    const ls = lines[i].trim();
    if (ls.startsWith('## ')) {
      curTopic = ls.replace(/^##\s+/, '').trim();
    }
    const mq = ls.match(/^\*\*(\d+)\.\*\*\s+(.+)$/);
    if (mq) {
      const num = Number(mq[1]);
      const qtext = mq[2].trim();
      const opts: { label: string; text: string }[] = [];
      let cidx = 0;
      let j = i + 1;
      while (j < lines.length) {
        const ol = lines[j].trim();
        if (/^\*\*\d+\.\*\*/.test(ol) || ol.startsWith('## ')) break;
        const mo = ol.match(/^-\s*([a-d])\)\s*(.+)$/i);
        const ma = ol.match(/^\*\*Answer:\*\*\s*([a-d])\)/i);
        if (mo) {
          opts.push({ label: mo[1].toUpperCase(), text: mo[2].trim() });
        } else if (ma) {
          cidx = ma[1].toLowerCase().charCodeAt(0) - 97;
          j++;
          break;
        }
        j++;
      }
      if (opts.length === 4) {
        const prev = baseMcqMap.get(norm(qtext));
        const verifiedIdx = matchCorrectIndexFromExisting(opts, prev) ?? cidx;
        mcqs.push({
          id: `dld-mcq-${num}`,
          number: num,
          topic: prev?.topic || curTopic,
          question: prev?.question || qtext,
          options: opts,
          correctIndex: verifiedIdx,
          explanation: prev?.explanation || `Correct option: ${opts[verifiedIdx]?.label}) ${opts[verifiedIdx]?.text}`,
          memoryTip: prev?.memoryTip,
        });
      }
      i = j;
      continue;
    }
    i++;
  }

  // Parse DLD Question Bank
  const threeMarks: TheoryQuestion[] = [];
  const sixMarks: TheoryQuestion[] = [];
  const qlines = qbMd.split(/\r?\n/);
  let mode: '3M' | '6M' | null = null;
  let qi = 0;
  while (qi < qlines.length) {
    const raw = qlines[qi].replace(/\s+$/, '');
    const ls = raw.trim();
    if (ls.startsWith('## Section A')) mode = '3M';
    else if (ls.startsWith('## Section B')) mode = '6M';
    else {
      const m = raw.match(/^(\d+)\.\s+(.+)$/);
      if (m && mode) {
        const num = Number(m[1]);
        const qParts = [m[2].trim()];
        let j = qi + 1;
        while (j < qlines.length) {
          const nl = qlines[j].replace(/\s+$/, '');
          const nls = nl.trim();
          if (/^\d+\.\s+/.test(nl) || nls.startsWith('## ')) break;
          if (nls || qParts[qParts.length - 1] !== '') {
            qParts.push(nl.startsWith('    ') ? nl.slice(4) : nls);
          }
          j++;
        }
        const qtext = qParts.join('\n').trim();
        if (mode === '3M') {
          const prev = base3Map.get(norm(qtext)) ?? spLookup.qMap.get(norm(qtext));
          threeMarks.push({
            id: `dld-3m-${num}`,
            number: num,
            marks: 3,
            topic: (prev && 'topic' in prev ? prev.topic : undefined) ?? 'DLD Core',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        } else {
          const prev = base6Map.get(norm(qtext)) ?? spLookup.qMap.get(norm(qtext));
          sixMarks.push({
            id: `dld-6m-${num}`,
            number: num,
            marks: 6,
            topic: (prev && 'topic' in prev ? prev.topic : undefined) ?? 'DLD Core',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        }
        qi = j;
        continue;
      }
    }
    qi++;
  }

  const parseDldSp = (md: string, pid: string, title: string): SamplePaper => {
    const slines = md.split(/\r?\n/);
    const instructions: string[] = [];
    let inInst = false;
    for (const l of slines) {
      if (l.startsWith('**Instructions:**')) {
        inInst = true;
        continue;
      }
      if (inInst) {
        if (l.trim() === '---') break;
        const mi = l.trim().match(/^\d+\.\s+(.+)$/);
        if (mi) instructions.push(mi[1]);
      }
    }

    const spMcqs: McqItem[] = [];
    let idx = 0;
    while (idx < slines.length) {
      const ls = slines[idx].trim();
      if (ls.startsWith('## Q.2')) break;
      const mq = ls.match(/^\*\*(\d+)\.\*\*\s+(.+)$/);
      if (mq) {
        const num = Number(mq[1]);
        const qtext = mq[2].trim();
        const opts: { label: string; text: string }[] = [];
        let j = idx + 1;
        while (j < slines.length) {
          const ol = slines[j].trim();
          const mo = ol.match(/^-\s*\(([A-D])\)\s*(.+)$/);
          if (mo) opts.push({ label: mo[1], text: mo[2].trim() });
          else if (ol.startsWith('**') || ol === '---') break;
          j++;
        }
        const prev = spLookup.mcqMap.get(norm(qtext)) ?? baseMcqMap.get(norm(qtext));
        const cidx = matchCorrectIndexFromExisting(opts, prev);
        spMcqs.push({
          id: `${pid}-q1-${num}`,
          number: num,
          question: qtext,
          options: opts,
          correctIndex: cidx,
          explanation: cidx !== undefined ? prev?.explanation : undefined,
          memoryTip: cidx !== undefined ? prev?.memoryTip : undefined,
        });
        idx = j;
        continue;
      }
      idx++;
    }

    const sections: SamplePaperSection[] = [
      { title: 'Q.1 Multiple Choice Questions (1 mark each) — [12]', mcqs: spMcqs },
    ];
    let curSec: SamplePaperSection | null = null;
    let isOrNext = false;
    for (const l of slines) {
      const ls = l.trim();
      const msec = ls.match(/^## (Q\.[2-5].+)$/);
      if (msec) {
        curSec = { title: msec[1], questions: [] };
        sections.push(curSec);
        isOrNext = false;
        continue;
      }
      if (ls === '**OR**') {
        isOrNext = true;
        continue;
      }
      const mq = ls.match(/^\*\*\(([a-c])\)\*\*\s+(.+?)\s+\*\*\[0?([36])\]\*\*$/);
      if (mq && curSec) {
        const part = mq[1];
        const qtext = mq[2].trim();
        const marks = Number(mq[3]);
        const prev =
          spLookup.qMap.get(norm(qtext)) ??
          (marks === 3 ? base3Map.get(norm(qtext)) : base6Map.get(norm(qtext)));
        const qPrefix = curSec.title.split(' ')[0];
        curSec.questions!.push({
          id: `${pid}-${qPrefix}-${part}${isOrNext ? '-or' : ''}`,
          label: `${qPrefix} (${part})${isOrNext ? ' [OR]' : ''}`,
          marks,
          question: qtext,
          answer: prev?.answer ?? PENDING_THEORY_ANSWER,
          studyGuide: prev?.studyGuide,
          isOrOption: isOrNext,
        });
        isOrNext = false;
      }
    }

    return {
      id: pid,
      title,
      totalMarks: 60,
      subtitle: 'Full 60-Mark Theory Examination Paper (with solutions)',
      instructions,
      sections,
    };
  };

  return {
    id: 'dld',
    mcqs: mcqs.length ? mcqs : base.mcqs,
    threeMarks: threeMarks.length ? threeMarks : base.threeMarks,
    sixMarks: sixMarks.length ? sixMarks : base.sixMarks,
    samplePapers: [
      parseDldSp(sp1Md, 'dld-sp-1', 'DLD Sample Paper 1'),
      parseDldSp(sp2Md, 'dld-sp-2', 'DLD Sample Paper 2'),
    ],
  };
}

// ---------- DBMS Parsers ----------
function syncDbms(mcqMd: string, qbMd: string, base: SubjectData): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const base3Map = buildTheoryLookup(base.threeMarks);
  const base6Map = buildTheoryLookup(base.sixMarks);

  const [mainM, keyM = ''] = mcqMd.split('## Answer Key');
  const ansMap = new Map<number, number>();
  for (const m of keyM.matchAll(/\|\s*(\d+)\s*\|\s*([a-d])\s*/gi)) {
    ansMap.set(Number(m[1]), m[2].toLowerCase().charCodeAt(0) - 97);
  }

  const mcqs: McqItem[] = [];
  const lines = mainM.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const ls = lines[i].trim();
    const mq = ls.match(/^###\s*(\d+)\.\s*(.+)$/);
    if (mq) {
      const num = Number(mq[1]);
      const q = mq[2].trim();
      const opts: { label: string; text: string }[] = [];
      let j = i + 1;
      while (j < lines.length) {
        const ol = lines[j].trim();
        if (ol.startsWith('###')) break;
        const mo = ol.match(/^-\s*([a-d])\)\s*(.+)$/i);
        if (mo) opts.push({ label: mo[1].toUpperCase(), text: mo[2].trim() });
        j++;
      }
      if (opts.length === 4) {
        const cidx = ansMap.get(num) ?? 0;
        const prev = baseMcqMap.get(norm(q));
        const verifiedIdx = matchCorrectIndexFromExisting(opts, prev) ?? cidx;
        mcqs.push({
          id: `dbms-mcq-${num}`,
          number: num,
          topic: prev?.topic || 'DBMS & Microservices',
          question: prev?.question || q,
          options: opts,
          correctIndex: verifiedIdx,
          explanation: prev?.explanation || `Correct option: ${opts[verifiedIdx]?.label}) ${opts[verifiedIdx]?.text}`,
          memoryTip: prev?.memoryTip,
        });
      }
      i = j;
      continue;
    }
    i++;
  }

  const threeMarks: TheoryQuestion[] = [];
  const sixMarks: TheoryQuestion[] = [];
  const qlines = qbMd.split(/\r?\n/);
  let mode: '3M' | '6M' | null = null;
  let qi = 0;
  while (qi < qlines.length) {
    const raw = qlines[qi].replace(/\s+$/, '');
    const ls = raw.trim();
    if (ls.startsWith('## Section B')) mode = '3M';
    else if (ls.startsWith('## Section C')) mode = '6M';
    else {
      const m = raw.match(/^(\d+)\.\s+(.+)$/);
      if (m && mode) {
        const num = Number(m[1]);
        const parts = [m[2].trim()];
        let j = qi + 1;
        while (j < qlines.length) {
          const nl = qlines[j].replace(/\s+$/, '');
          const nls = nl.trim();
          if (/^\d+\.\s+/.test(nl) || nls.startsWith('## ')) break;
          if (nls) parts.push(nls);
          j++;
        }
        const qtext = parts.join('\n').trim();
        if (mode === '3M') {
          const prev = base3Map.get(norm(qtext));
          threeMarks.push({
            id: `dbms-3m-${num}`,
            number: num,
            marks: 3,
            topic: prev?.topic ?? 'DBMS Theory',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        } else {
          const prev = base6Map.get(norm(qtext));
          sixMarks.push({
            id: `dbms-6m-${num}`,
            number: num,
            marks: 6,
            topic: prev?.topic ?? 'DBMS Theory & SQL',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        }
        qi = j;
        continue;
      }
    }
    qi++;
  }

  return {
    id: 'dbms',
    mcqs: mcqs.length ? mcqs : base.mcqs,
    threeMarks: threeMarks.length ? threeMarks : base.threeMarks,
    sixMarks: sixMarks.length ? sixMarks : base.sixMarks,
    samplePapers: [],
  };
}

// ---------- NextJS Parsers ----------
function syncNextjs(
  mcqMd: string,
  qbMd: string,
  sylMd: string,
  base: SubjectData
): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const base3Map = buildTheoryLookup(base.threeMarks);
  const base6Map = buildTheoryLookup(base.sixMarks);

  const mcqs: McqItem[] = [];
  const lines = mcqMd.split(/\r?\n/);
  let curTopic = 'Foundations';
  let i = 0;
  while (i < lines.length) {
    const ls = lines[i].trim();
    if (ls.startsWith('## ') && !ls.includes('Answer')) {
      curTopic = ls.replace(/^##\s+/, '').trim();
    }
    const mq = ls.match(/^\*\*(\d+)\.\*\*\s+(.+)$/);
    if (mq) {
      const num = Number(mq[1]);
      const qLines = [mq[2].trim()];
      const opts: { label: string; text: string }[] = [];
      let cidx = 0;
      let ansTail = '';
      let j = i + 1;
      while (j < lines.length) {
        const nl = lines[j];
        const nls = nl.trim();
        if (/^\*\*\d+\.\*\*/.test(nls) || nls.startsWith('## ')) break;
        const mo = nls.match(/^-\s*\(([A-D])\)\s*(.+)$/);
        const ma = nls.match(/^\*\*Answer:\s*\(([A-D])\)\*\*\s*(.*)$/);
        if (mo) opts.push({ label: mo[1], text: mo[2].trim() });
        else if (ma) {
          cidx = ma[1].charCodeAt(0) - 65;
          ansTail = ma[2].trim();
        } else if (opts.length === 0) {
          qLines.push(nl);
        }
        j++;
      }
      if (opts.length === 4) {
        const qtext = qLines.join('\n').trim();
        const prev = baseMcqMap.get(norm(qtext));
        const verifiedIdx = matchCorrectIndexFromExisting(opts, prev) ?? cidx;
        mcqs.push({
          id: `njs-mcq-${num}`,
          number: num,
          topic: prev?.topic || curTopic,
          question: prev?.question || qtext,
          options: opts,
          correctIndex: verifiedIdx,
          explanation: prev?.explanation || (ansTail ? `Correct answer: (${opts[verifiedIdx]?.label}) ${ansTail}` : opts[verifiedIdx]?.text),
          memoryTip: prev?.memoryTip,
        });
      }
      i = j;
      continue;
    }
    i++;
  }

  const threeMarks: TheoryQuestion[] = [];
  const sixMarks: TheoryQuestion[] = [];
  let topic = 'Introduction to Next.js';
  for (const l of qbMd.split(/\r?\n/)) {
    const ls = l.trim();
    if (ls.startsWith('### ')) topic = ls.replace(/^###\s+/, '').trim();
    const m = ls.match(/^\*\*(\d+)\.\*\*\s+(.+?)\s+\*\*\[([36])\]\*\*$/);
    if (m) {
      const qtext = m[2].trim();
      const marks = Number(m[3]) as 3 | 6;
      if (marks === 3) {
        const prev = base3Map.get(norm(qtext));
        threeMarks.push({
          id: `njs-3m-${threeMarks.length + 1}`,
          number: threeMarks.length + 1,
          marks: 3,
          topic: prev?.topic ?? topic,
          question: qtext,
          answer: prev?.answer ?? PENDING_THEORY_ANSWER,
          studyGuide: prev?.studyGuide,
        });
      } else {
        const prev = base6Map.get(norm(qtext));
        sixMarks.push({
          id: `njs-6m-${sixMarks.length + 1}`,
          number: sixMarks.length + 1,
          marks: 6,
          topic: prev?.topic ?? topic,
          question: qtext,
          answer: prev?.answer ?? PENDING_THEORY_ANSWER,
          studyGuide: prev?.studyGuide,
        });
      }
    }
  }

  const cleanSyl = sylMd.includes('## Course Material')
    ? sylMd.split('## Course Material')[0].trim()
    : sylMd.trim();

  return {
    id: 'nextjs',
    mcqs: mcqs.length ? mcqs : base.mcqs,
    threeMarks: threeMarks.length ? threeMarks : base.threeMarks,
    sixMarks: sixMarks.length ? sixMarks : base.sixMarks,
    samplePapers: base.samplePapers, // .docx sample paper stays from build
    syllabusMarkdown: cleanSyl || base.syllabusMarkdown,
  };
}

// ---------- DSA Parser ----------
function syncDsa(pqMd: string, base: SubjectData, rawCommitBase: string): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const base3Map = buildTheoryLookup(base.threeMarks);
  const base6Map = buildTheoryLookup(base.sixMarks);
  // Rewrite image links: bundled local PNG if we have it, else raw GitHub URL
  const fixedMd = pqMd.replace(/!\[([^\]]*)\]\(images\/([^)]+)\)/g, (_all, alt, fname) => {
    if (BUNDLED_DSA_IMAGES.has(fname)) {
      return `![${alt}](/images/dsa/${fname})`;
    }
    return `![${alt}](${rawCommitBase}/DSA/Practice_Question/images/${encodeURIComponent(fname)})`;
  });

  const lines = fixedMd.split(/\r?\n/);
  const threeMarks: TheoryQuestion[] = [];
  const sixMarks: TheoryQuestion[] = [];
  const mcqs: McqItem[] = [];
  let curUnit = 'General';
  let inMcq = false;
  let i = 0;

  while (i < lines.length) {
    const ls = lines[i].trim();
    if (ls.startsWith('## MCQ Practice')) {
      inMcq = true;
      i++;
      continue;
    }
    if (ls.startsWith('## Unit ')) {
      curUnit = ls.replace(/^##\s+/, '').trim();
      inMcq = false;
      i++;
      continue;
    }

    if (!inMcq) {
      const mq = ls.match(/^###\s*Q\d+\.\s*(.+?)\s*\[([36])\s*Marks?\]\s*$/);
      if (mq) {
        const qtext = mq[1].trim();
        const marks = Number(mq[2]) as 3 | 6;
        const body: string[] = [];
        let j = i + 1;
        while (j < lines.length) {
          const nls = lines[j].trim();
          if (nls.startsWith('### Q') || nls.startsWith('## Unit ') || nls.startsWith('## MCQ')) break;
          body.push(lines[j]);
          j++;
        }
        let ans = body.join('\n').trim();
        ans = ans.replace(/^\*\*Answer:\*\*\s*/, '').trim();
        ans = ans.replace(/\n+---\s*$/, '').trim();
        if (marks === 3) {
          const prev = base3Map.get(norm(qtext));
          threeMarks.push({
            id: `dsa-3m-${threeMarks.length + 1}`,
            number: threeMarks.length + 1,
            marks: 3,
            topic: prev?.topic ?? curUnit,
            question: qtext,
            answer: prev?.answer ?? ans,
            studyGuide: prev?.studyGuide,
          });
        } else {
          const prev = base6Map.get(norm(qtext));
          sixMarks.push({
            id: `dsa-6m-${sixMarks.length + 1}`,
            number: sixMarks.length + 1,
            marks: 6,
            topic: prev?.topic ?? curUnit,
            question: qtext,
            answer: prev?.answer ?? ans,
            studyGuide: prev?.studyGuide,
          });
        }
        i = j;
        continue;
      }
    } else {
      const mm = ls.match(/^\*\*(\d+)\.\s*(.+?)\*\*\s*$/);
      if (mm) {
        const num = Number(mm[1]);
        const qtext = mm[2].trim();
        const opts: { label: string; text: string }[] = [];
        let cidx = 0;
        let j = i + 1;
        while (j < lines.length) {
          const ol = lines[j].trim();
          const mo = ol.match(/^-\s*\(([A-D])\)\s*(.+)$/);
          const ma = ol.match(/^\*\*Ans:\s*\(([A-D])\)/);
          if (mo) opts.push({ label: mo[1], text: mo[2].trim() });
          else if (ma) {
            cidx = ma[1].charCodeAt(0) - 65;
            j++;
            break;
          } else if (/^\*\*\d+\./.test(ol)) break;
          j++;
        }
        if (opts.length === 4) {
          const prev = baseMcqMap.get(norm(qtext));
          const verifiedIdx = matchCorrectIndexFromExisting(opts, prev) ?? cidx;
          mcqs.push({
            id: `dsa-mcq-${num}`,
            number: num,
            topic: prev?.topic || 'DSA All Units',
            question: prev?.question || qtext,
            options: opts,
            correctIndex: verifiedIdx,
            explanation: prev?.explanation || `Correct option: (${opts[verifiedIdx]?.label}) ${opts[verifiedIdx]?.text}`,
            memoryTip: prev?.memoryTip,
          });
        }
        i = j;
        continue;
      }
    }
    i++;
  }

  return {
    id: 'dsa',
    mcqs: mcqs.length ? mcqs : base.mcqs,
    threeMarks: threeMarks.length ? threeMarks : base.threeMarks,
    sixMarks: sixMarks.length ? sixMarks : base.sixMarks,
    samplePapers: [],
  };
}

// ---------- Aptitude Parser ----------
function syncAptitude(
  s1Md: string,
  s2Md: string,
  s3Md: string,
  base: SubjectData,
  rawCommitBase: string
): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const baseSetMcqMap = new Map<string, McqItem>();
  for (const st of base.aptitudeSets ?? []) {
    for (const sec of st.sections) {
      for (const m of sec.questions) {
        baseSetMcqMap.set(`${st.id}:${norm(m.question)}`, m);
        if (!baseMcqMap.has(norm(m.question))) baseMcqMap.set(norm(m.question), m);
      }
    }
  }

  const parseAptSet = (
    md: string,
    sid: string,
    title: string,
    subtitle: string,
    isOfficial: boolean
  ): AptitudeSet => {
    const [mainPart, keyPart = ''] = md.split('## Answer Key');
    const ansMap = new Map<number, number>();
    for (const m of keyPart.matchAll(/\|\s*(\d+)\s*\|\s*([A-D])\s*/g)) {
      ansMap.set(Number(m[1]), m[2].charCodeAt(0) - 65);
    }

    const lines = mainPart.split(/\r?\n/);
    const sections: AptitudeSection[] = [];
    let cur: AptitudeSection | null = null;
    const tableLines: Map<string, string[]> = new Map();

    let i = 0;
    while (i < lines.length) {
      const ls = lines[i].trim();
      if (ls.startsWith('## Section')) {
        cur = {
          id: `${sid}-sec-${sections.length + 1}`,
          title: ls.replace(/^##\s+/, '').trim(),
          questions: [],
        };
        sections.push(cur);
        tableLines.set(cur.id, []);
      } else if (cur) {
        const mimg = ls.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
        if (mimg) {
          const fname = mimg[2].split('/').pop() ?? '';
          cur.image = BUNDLED_APT_IMAGES.has(fname)
            ? `/images/aptitude/${fname}`
            : `${rawCommitBase}/Aptitude/practice-graphs/${encodeURIComponent(fname)}`;
          cur.imageCaption = mimg[1];
        } else if (ls.startsWith('|')) {
          tableLines.get(cur.id)!.push(ls);
        } else if (/^\*\*\d+\./.test(ls)) {
          const mq = ls.match(/^\*\*(\d+)\.\s*(.+?)\*\*\s*$/);
          if (mq) {
            const qnum = Number(mq[1]);
            const qtext = mq[2].trim();
            const opts: { label: string; text: string }[] = [];
            let j = i + 1;
            while (j < lines.length) {
              const ol = lines[j].trim();
              const mo = ol.match(/^-\s*([A-D])\.\s*(.+)$/);
              if (mo) opts.push({ label: mo[1], text: mo[2].trim() });
              else if (/^\*\*\d+\./.test(ol) || ol.startsWith('## ')) break;
              j++;
            }
            const prev = baseSetMcqMap.get(`${sid}:${norm(qtext)}`) ?? baseMcqMap.get(norm(qtext));
            const verifiedFromBase = matchCorrectIndexFromExisting(opts, prev);
            const cidx =
              verifiedFromBase !== undefined
                ? verifiedFromBase
                : ansMap.has(qnum)
                  ? ansMap.get(qnum)!
                  : undefined;
            cur.questions.push({
              id: `apt-${sid}-q${qnum}`,
              number: qnum,
              topic: cur.title.replace('Section A – ', '').split(':')[0].trim(),
              question: qtext,
              options: opts,
              correctIndex: cidx,
              explanation:
                cidx !== undefined
                  ? prev?.explanation || `Correct option: ${opts[cidx]?.label}. ${opts[cidx]?.text}`
                  : undefined,
              memoryTip: prev?.memoryTip,
              image: cur.image,
              imageCaption: cur.imageCaption,
            });
            i = j - 1;
          }
        }
      }
      i++;
    }

    for (const s of sections) {
      const tbl = tableLines.get(s.id);
      if (tbl && tbl.length) s.tableMarkdown = tbl.join('\n');
    }

    return { id: sid, title, subtitle, isOfficialEndSem: isOfficial, sections };
  };

  const sets = [
    parseAptSet(s1Md, 'set-1', 'Practice Set 1', '40 Aptitude + 20 Data Interpretation MCQs', false),
    parseAptSet(s2Md, 'set-2', 'Practice Set 2', '40 Aptitude + 20 Data Interpretation MCQs', false),
    parseAptSet(s3Md, 'set-3', 'End-Sem Practice Paper (Set 3)', 'Official End-Sem Format: 40 Aptitude + 20 DI MCQs', true),
  ];

  const seen = new Set<string>();
  const uniqueMcqs: McqItem[] = [];
  for (const st of sets) {
    for (const sec of st.sections) {
      for (const q of sec.questions) {
        const k = `${q.image ?? ''}::${norm(q.question)}`;
        if (seen.has(k)) continue;
        seen.add(k);
        uniqueMcqs.push({
          ...q,
          id: `apt-u-${uniqueMcqs.length + 1}`,
          number: uniqueMcqs.length + 1,
          question: sec.tableMarkdown ? `${q.question}\n\n${sec.tableMarkdown}` : q.question,
        });
      }
    }
  }

  return {
    id: 'aptitude',
    mcqs: uniqueMcqs.length ? uniqueMcqs : base.mcqs,
    threeMarks: [],
    sixMarks: [],
    samplePapers: [],
    aptitudeSets: sets,
  };
}

// ---------- React Native Parsers ----------
function syncReactNative(
  mcqMd: string,
  qbMd: string,
  sp1Md: string,
  sp2Md: string,
  base: SubjectData
): SubjectData {
  const baseMcqMap = buildMcqLookup(base.mcqs);
  const base3Map = buildTheoryLookup(base.threeMarks);
  const base6Map = buildTheoryLookup(base.sixMarks);
  const spLookup = buildSampleLookup(base.samplePapers);

  // MCQs
  const mcqs: McqItem[] = [];
  const seen = new Set<string>();
  const lines = mcqMd.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const ls = lines[i].trim();
    const mq = ls.match(/^###\s*Q(\d+)\.\s*(.+)$/);
    if (mq) {
      const qLines = [mq[2].trim()];
      const opts: { label: string; text: string }[] = [];
      let j = i + 1;
      while (j < lines.length) {
        const ol = lines[j].trim().replace(/\\$/, '');
        if (ol.startsWith('### Q')) break;
        const mo = ol.match(/^([A-D])\.\s*(.+)$/);
        if (mo) opts.push({ label: mo[1], text: mo[2].trim().replace(/\\_/g, '_') });
        else if (ol && opts.length === 0) qLines.push(ol.replace(/\\_/g, '_'));
        j++;
      }
      const qtext = qLines.join('\n').trim().replace(/\\_/g, '_');
      const k = norm(qtext);
      if (opts.length === 4 && !seen.has(k)) {
        seen.add(k);
        const prev = baseMcqMap.get(k);
        const cidx = matchCorrectIndexFromExisting(opts, prev);
        mcqs.push({
          id: `rn-mcq-${mcqs.length + 1}`,
          number: mcqs.length + 1,
          topic: prev?.topic || 'React Native & Expo',
          question: qtext,
          options: opts,
          correctIndex: cidx,
          explanation: cidx !== undefined ? prev?.explanation : undefined,
          memoryTip: cidx !== undefined ? prev?.memoryTip : undefined,
        });
      }
      i = j;
      continue;
    }
    i++;
  }

  // Question Bank
  const threeMarks: TheoryQuestion[] = [];
  const sixMarks: TheoryQuestion[] = [];
  const seen3 = new Set<string>();
  const qlines = qbMd.split(/\r?\n/);
  let mode: '3M' | '6M' | null = null;
  let qi = 0;
  while (qi < qlines.length) {
    const ls = qlines[qi].trim();
    if (ls.startsWith('## Section A')) mode = '3M';
    else if (ls.startsWith('## Section B')) mode = '6M';
    else {
      const m = ls.match(/^\*\*(\d+)\.\*\*\s+(.+)$/);
      if (m && mode) {
        const num = Number(m[1]);
        const parts = [m[2].trim()];
        let j = qi + 1;
        while (j < qlines.length) {
          const nl = qlines[j];
          const nls = nl.trim();
          if (/^\*\*\d+\.\*\*/.test(nls) || nls.startsWith('## ') || nls === '---') break;
          parts.push(nl);
          j++;
        }
        const qtext = parts.join('\n').trim();
        if (mode === '3M') {
          if (num === 23 && seen3.has(norm('Write the names of any three methods used to perform file operations in Expo File System.'))) {
            qi = j;
            continue;
          }
          seen3.add(norm(qtext));
          const prev = base3Map.get(norm(qtext));
          threeMarks.push({
            id: `rn-3m-${threeMarks.length + 1}`,
            number: threeMarks.length + 1,
            marks: 3,
            topic: prev?.topic ?? 'React Native Theory & Code',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        } else {
          const prev = base6Map.get(norm(qtext));
          sixMarks.push({
            id: `rn-6m-${sixMarks.length + 1}`,
            number: sixMarks.length + 1,
            marks: 6,
            topic: prev?.topic ?? 'React Native Apps & APIs',
            question: qtext,
            answer: prev?.answer ?? PENDING_THEORY_ANSWER,
            studyGuide: prev?.studyGuide,
          });
        }
        qi = j;
        continue;
      }
    }
    qi++;
  }

  const parseRnSp = (md: string, pid: string, title: string): SamplePaper => {
    const slines = md.split(/\r?\n/);
    const spMcqs: McqItem[] = [];
    let idx = 0;
    while (idx < slines.length) {
      const ls = slines[idx].trim();
      if (ls.startsWith('## Q.2')) break;
      const mq = ls.match(/^\*\*(\d+)\.\*\*\s+(.+)$/);
      if (mq) {
        const num = Number(mq[1]);
        const qtext = mq[2].trim();
        const opts: { label: string; text: string }[] = [];
        let j = idx + 1;
        while (j < slines.length) {
          const ol = slines[j].trim();
          const mo = ol.match(/^([A-D])\.\s*(.+)$/);
          if (mo) opts.push({ label: mo[1], text: mo[2].trim() });
          else if (ol.startsWith('**') || ol === '---') break;
          j++;
        }
        const prev = spLookup.mcqMap.get(norm(qtext)) ?? baseMcqMap.get(norm(qtext));
        const cidx = matchCorrectIndexFromExisting(opts, prev);
        spMcqs.push({
          id: `${pid}-q1-${num}`,
          number: num,
          question: qtext,
          options: opts,
          correctIndex: cidx,
          explanation: cidx !== undefined ? prev?.explanation : undefined,
          memoryTip: cidx !== undefined ? prev?.memoryTip : undefined,
        });
        idx = j;
        continue;
      }
      idx++;
    }

    const sections: SamplePaperSection[] = [
      { title: 'Q.1 Multiple Choice Questions (MCQs) — 12 Marks', mcqs: spMcqs },
    ];
    let curSec: SamplePaperSection | null = null;
    let isOrNext = false;
    while (idx < slines.length) {
      const ls = slines[idx].trim();
      const msec = ls.match(/^## (Q\.[2-5])$/);
      if (msec) {
        curSec = { title: `${msec[1]} — [12]`, questions: [] };
        sections.push(curSec);
        isOrNext = false;
        idx++;
        continue;
      }
      if (ls === '**OR**') {
        isOrNext = true;
        idx++;
        continue;
      }
      const mp = ls.match(/^\*\*([a-c])\)\*\*\s*(.+)$/);
      if (mp && curSec) {
        const part = mp[1];
        const qParts = [mp[2].trim().replace(/^[a-c]\)\s*/, '')];
        let j = idx + 1;
        while (j < slines.length) {
          const nl = slines[j];
          const nls = nl.trim();
          if (/^\*\*([a-c])\)\*\*/.test(nls) || nls === '**OR**' || nls.startsWith('## ') || nls === '---') break;
          qParts.push(nl);
          j++;
        }
        let fullQ = qParts.join('\n').trim();
        const mMarks = fullQ.match(/\*\*0?([36])\*\*/);
        const marks = mMarks ? Number(mMarks[1]) : part === 'c' ? 6 : 3;
        fullQ = fullQ.replace(/\s*\*\*0?[36]\*\*/g, '').trim();
        const qPrefix = curSec.title.split(' ')[0];
        const prev =
          spLookup.qMap.get(norm(fullQ)) ??
          (marks === 3 ? base3Map.get(norm(fullQ)) : base6Map.get(norm(fullQ)));
        curSec.questions!.push({
          id: `${pid}-${qPrefix}-${part}${isOrNext ? '-or' : ''}`,
          label: `${qPrefix} (${part})${isOrNext ? ' [OR]' : ''}`,
          marks,
          question: fullQ,
          answer: prev?.answer ?? PENDING_THEORY_ANSWER,
          studyGuide: prev?.studyGuide,
          isOrOption: isOrNext,
        });
        idx = j;
        continue;
      }
      idx++;
    }

    return {
      id: pid,
      title,
      totalMarks: 60,
      subtitle: 'Full 60-Mark React Native & Expo Sample Paper with Solutions',
      instructions: [
        'Attempt all questions.',
        'Q.1 carries 12 MCQs (1 mark each).',
        'Q.2–Q.5 carry 12 marks each (3 + 3 + 6 marks) with internal OR choices.',
      ],
      sections,
    };
  };

  return {
    id: 'react-native',
    mcqs: mcqs.length ? mcqs : base.mcqs,
    threeMarks: threeMarks.length ? threeMarks : base.threeMarks,
    sixMarks: sixMarks.length ? sixMarks : base.sixMarks,
    samplePapers: [
      parseRnSp(sp1Md, 'rn-sp-1', 'React Native Sample Paper 1'),
      parseRnSp(sp2Md, 'rn-sp-2', 'React Native Sample Paper 2'),
    ],
  };
}

export function loadCachedSync(): SyncCache | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SyncCache;
    if (parsed.datasetVersion !== DATASET_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function syncWithGitHub(force = false): Promise<{
  status: SyncStatus;
  data: Record<SubjectId, SubjectData>;
  commitSha?: string;
  syncedAt?: number;
}> {
  const cached = loadCachedSync();
  const now = Date.now();

  if (!force && cached && now - cached.lastCheckedAt < CHECK_COOLDOWN_MS) {
    return {
      status: 'synced',
      data: cached.data,
      commitSha: cached.commitSha,
      syncedAt: cached.syncedAt,
    };
  }

  try {
    const res = await fetch(COMMITS_API, {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github.v3+json' },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const commits = (await res.json()) as { sha: string }[];
    const latestSha = commits[0]?.sha;
    if (!latestSha) throw new Error('No commit SHA returned');

    if (!force && cached && cached.commitSha === latestSha) {
      const updatedCache: SyncCache = { ...cached, lastCheckedAt: now };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCache));
      } catch {
        // ignore quota errors
      }
      return {
        status: 'synced',
        data: cached.data,
        commitSha: latestSha,
        syncedAt: cached.syncedAt,
      };
    }

    // Fetch all tracked markdown files in parallel
    const [
      dldMcq,
      dldQb,
      dldSp1,
      dldSp2,
      dbmsMcq,
      dbmsQb,
      njsMcq,
      njsQb,
      njsSyl,
      dsaPq,
      apt1,
      apt2,
      apt3,
      rnMcq,
      rnQb,
      rnSp1,
      rnSp2,
    ] = await Promise.all([
      fetchRaw('Digital Logic and Design/dld-mcq-bank.md', latestSha),
      fetchRaw('Digital Logic and Design/dld-question-bank.md', latestSha),
      fetchRaw('Digital Logic and Design/dld-sample-paper-1.md', latestSha),
      fetchRaw('Digital Logic and Design/dld-sample-paper-2.md', latestSha),
      fetchRaw('DBMS/DBMS_MCQ_Bank.md', latestSha),
      fetchRaw('DBMS/DBMS_Question_Bank.md', latestSha),
      fetchRaw('NextJS/nextjs-mcq-question-bank.md', latestSha),
      fetchRaw('NextJS/nextjs-question-bank.md', latestSha),
      fetchRaw('NextJS/nextjs-syllabus-overview.md', latestSha),
      fetchRaw('DSA/Practice_Question/Practice_Question.md', latestSha),
      fetchRaw('Aptitude/practice-set.md', latestSha),
      fetchRaw('Aptitude/practice-set2.md', latestSha),
      fetchRaw('Aptitude/practice-set3.md', latestSha),
      fetchRaw('react-native/Practice_Assignment/MCQ/practice.md', latestSha),
      fetchRaw('react-native/Practice_Assignment/question_Bank.md', latestSha),
      fetchRaw('react-native/Practice_Assignment/Sample_Papaer/01.practice.md', latestSha),
      fetchRaw('react-native/Practice_Assignment/Sample_Papaer/02.practice.md', latestSha),
    ]);

    const rawCommitBase = `${RAW_ROOT}/${encodeURIComponent(latestSha)}/Semester_3`;

    const merged: Record<SubjectId, SubjectData> = {
      dld: syncDld(dldMcq, dldQb, dldSp1, dldSp2, SUBJECT_DATA.dld),
      dbms: syncDbms(dbmsMcq, dbmsQb, SUBJECT_DATA.dbms),
      nextjs: syncNextjs(njsMcq, njsQb, njsSyl, SUBJECT_DATA.nextjs),
      dsa: syncDsa(dsaPq, SUBJECT_DATA.dsa, rawCommitBase),
      aptitude: syncAptitude(apt1, apt2, apt3, SUBJECT_DATA.aptitude, rawCommitBase),
      'react-native': syncReactNative(rnMcq, rnQb, rnSp1, rnSp2, SUBJECT_DATA['react-native']),
    };

    const nextCache: SyncCache = {
      datasetVersion: DATASET_VERSION,
      commitSha: latestSha,
      lastCheckedAt: now,
      syncedAt: now,
      data: merged,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCache));
    } catch {
      // ignore storage quota errors
    }

    return {
      status: cached ? 'updated' : 'synced',
      data: merged,
      commitSha: latestSha,
      syncedAt: now,
    };
  } catch {
    return {
      status: 'error',
      data: cached?.data ?? SUBJECT_DATA,
      commitSha: cached?.commitSha,
      syncedAt: cached?.syncedAt,
    };
  }
}
