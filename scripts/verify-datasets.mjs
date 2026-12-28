import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ALL_DATASETS = [
  ['dld', 'src/data/dld.ts', 'dldData'],
  ['dbms', 'src/data/dbms.ts', 'dbmsData'],
  ['nextjs', 'src/data/nextjs.ts', 'nextjsData'],
  ['dsa', 'src/data/dsa.ts', 'dsaData'],
  ['aptitude', 'src/data/aptitude.ts', 'aptitudeData'],
  ['react-native', 'src/data/reactNative.ts', 'reactNativeData'],
];

const targetFilter = process.argv[2]?.toLowerCase();
const DATASETS = targetFilter
  ? ALL_DATASETS.filter(([id]) => id === targetFilter)
  : ALL_DATASETS;

assert.ok(DATASETS.length > 0, `Unknown dataset filter: ${targetFilter}`);

function checkMarkdownTables(md, contextLabel) {
  const lines = md.split(/\r?\n/);
  let inCode = false;
  let expectedCols = null;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('```')) {
      inCode = !inCode;
      expectedCols = null;
      continue;
    }
    if (inCode) continue;

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed
        .slice(1, -1)
        .split(/(?<!\\)\|/)
        .map((c) => c.trim());
      if (expectedCols === null) {
        const nextLine = (lines[i + 1] ?? '').trim();
        if (nextLine.startsWith('|') && /^\|[\s:-]+(\|[\s:-]+)+\|$/.test(nextLine)) {
          expectedCols = cells.length;
        }
      } else {
        assert.equal(
          cells.length,
          expectedCols,
          `${contextLabel} has malformed markdown table row (${cells.length} cols, expected ${expectedCols}): ${trimmed}`
        );
      }
    } else {
      expectedCols = null;
    }
  }
}

function validateStudyGuide(sg, label) {
  assert.ok(sg && typeof sg === 'object', `${label} missing studyGuide`);
  assert.ok(
    typeof sg.concept === 'string' && sg.concept.trim().length >= 30,
    `${label} studyGuide.concept is missing or too short`
  );
  assert.ok(
    typeof sg.memoryTrick === 'string' && sg.memoryTrick.trim().length >= 12,
    `${label} studyGuide.memoryTrick is missing or too short`
  );
  assert.ok(
    Array.isArray(sg.relatedQuestions) && sg.relatedQuestions.length >= 2,
    `${label} studyGuide.relatedQuestions must contain at least 2 items`
  );
  for (const rq of sg.relatedQuestions) {
    assert.ok(
      typeof rq === 'string' && rq.trim().length >= 15,
      `${label} has empty/too-short relatedQuestion entry`
    );
  }
}

function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

for (const [id, relPath, exportName] of DATASETS) {
  const raw = fs.readFileSync(relPath, 'utf8');
  const match = raw.match(
    new RegExp(`export const ${exportName}:\\s*SubjectData\\s*=\\s*(\\{[\\s\\S]*\\})\\s*;`)
  );
  assert.ok(match, `Missing ${exportName} export in ${relPath}`);
  const data = JSON.parse(match[1]);

  const allMcqs = [
    ...(data.mcqs ?? []),
    ...(data.samplePapers ?? []).flatMap((p) => (p.sections ?? []).flatMap((s) => s.mcqs ?? [])),
    ...(data.aptitudeSets ?? []).flatMap((st) =>
      (st.sections ?? []).flatMap((s) => s.questions ?? [])
    ),
  ];

  for (const m of allMcqs) {
    assert.ok(
      Array.isArray(m.options) && m.options.length >= 2,
      `${relPath} invalid options on ${m.id}`
    );
    assert.ok(
      m.explanation && m.explanation.trim().length >= 15,
      `${relPath} missing or too-short explanation on ${m.id}`
    );
    assert.ok(
      !/^Correct (option|answer):/i.test(m.explanation.trim()),
      `${relPath} has generic placeholder explanation on ${m.id}: ${m.explanation}`
    );
    assert.ok(
      Number.isInteger(m.correctIndex) && m.correctIndex >= 0 && m.correctIndex < m.options.length,
      `${relPath} invalid correctIndex on ${m.id}`
    );
  }

  // Validate 3M & 6M theory questions
  for (const q of data.threeMarks ?? []) {
    assert.ok(
      q.answer && q.answer.trim().length >= 200,
      `${relPath} 3M answer too short (${q.answer?.length ?? 0} chars) on ${q.id}`
    );
    checkMarkdownTables(q.answer, `${relPath}:${q.id}`);
    validateStudyGuide(q.studyGuide, `${relPath}:${q.id}`);
  }

  for (const q of data.sixMarks ?? []) {
    assert.ok(
      q.answer && q.answer.trim().length >= 600,
      `${relPath} 6M answer too short (${q.answer?.length ?? 0} chars) on ${q.id}`
    );
    checkMarkdownTables(q.answer, `${relPath}:${q.id}`);
    validateStudyGuide(q.studyGuide, `${relPath}:${q.id}`);
  }

  // Validate sample paper subjective questions
  for (const sp of data.samplePapers ?? []) {
    for (const sec of sp.sections ?? []) {
      for (const q of sec.questions ?? []) {
        const minLen = q.marks >= 6 ? 600 : 200;
        assert.ok(
          q.answer && q.answer.trim().length >= minLen,
          `${relPath} sample paper ${q.marks}M answer too short (${q.answer?.length ?? 0} chars) on ${q.id}`
        );
        checkMarkdownTables(q.answer, `${relPath}:${q.id}`);
        validateStudyGuide(q.studyGuide, `${relPath}:${q.id}`);
      }
    }
  }

  // Cross-check aptitude unique MCQs vs aptitudeSets consistency (keyed by image + question so distinct DI charts don't collide)
  if (id === 'aptitude' && data.aptitudeSets?.length) {
    const uniqueByKey = new Map();
    for (const m of data.mcqs) {
      const baseQ = m.question.split('\n\n|')[0];
      uniqueByKey.set(`${m.image ?? ''}::${norm(baseQ)}`, m);
    }
    for (const st of data.aptitudeSets) {
      for (const sec of st.sections) {
        for (const q of sec.questions) {
          const matchUnique = uniqueByKey.get(`${q.image ?? ''}::${norm(q.question)}`);
          if (matchUnique) {
            const setAnsText = q.options[q.correctIndex]?.text?.trim();
            const uniqAnsText = matchUnique.options[matchUnique.correctIndex]?.text?.trim();
            assert.equal(
              setAnsText,
              uniqAnsText,
              `Aptitude mismatch between ${q.id} (${setAnsText}) and ${matchUnique.id} (${uniqAnsText})`
            );
          }
        }
      }
    }
  }

  for (const sec of (data.aptitudeSets ?? []).flatMap((st) => st.sections ?? [])) {
    if (sec.image?.startsWith('/images/')) {
      assert.ok(fs.existsSync(path.join('public', sec.image)), `Missing image ${sec.image}`);
    }
  }

  const mdImages = raw.matchAll(/!\[[^\]]*\]\((\/images\/[^)]+)\)/g);
  for (const imgMatch of mdImages) {
    assert.ok(fs.existsSync(path.join('public', imgMatch[1])), `Missing diagram ${imgMatch[1]}`);
  }

  console.log(
    `[OK] ${id}: ${data.threeMarks.length} 3M, ${data.sixMarks.length} 6M, ${data.mcqs.length} MCQs, ${data.samplePapers.length} papers${data.aptitudeSets ? `, ${data.aptitudeSets.length} sets` : ''}`
  );
}

console.log(`Verified ${DATASETS.length} subject dataset(s) cleanly.`);
