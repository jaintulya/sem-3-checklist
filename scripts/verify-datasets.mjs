import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DATASETS = [
  ['src/data/dld.ts', 'dldData'],
  ['src/data/dbms.ts', 'dbmsData'],
  ['src/data/nextjs.ts', 'nextjsData'],
  ['src/data/dsa.ts', 'dsaData'],
  ['src/data/aptitude.ts', 'aptitudeData'],
  ['src/data/reactNative.ts', 'reactNativeData'],
];

for (const [relPath, exportName] of DATASETS) {
  const raw = fs.readFileSync(relPath, 'utf8');
  const match = raw.match(new RegExp(`export const ${exportName}:\\s*SubjectData\\s*=\\s*(\\{[\\s\\S]*\\})\\s*;`));
  assert.ok(match, `Missing ${exportName} export in ${relPath}`);
  const data = JSON.parse(match[1]);

  const allMcqs = [
    ...(data.mcqs ?? []),
    ...(data.samplePapers ?? []).flatMap((p) => (p.sections ?? []).flatMap((s) => s.mcqs ?? [])),
    ...(data.aptitudeSets ?? []).flatMap((st) => (st.sections ?? []).flatMap((s) => s.questions ?? [])),
  ];

  for (const m of allMcqs) {
    assert.ok(m.explanation && m.explanation.trim().length > 0, `${relPath} missing explanation on ${m.id}`);
    assert.ok(
      Number.isInteger(m.correctIndex) && m.correctIndex >= 0 && m.correctIndex < m.options.length,
      `${relPath} invalid correctIndex on ${m.id}`
    );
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
}

console.log(`Verified ${DATASETS.length} subject datasets cleanly.`);
