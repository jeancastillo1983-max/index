#!/usr/bin/env node
/* Proves the Spanish edition has the same structure as the English course:
   same modules, lessons, blocks (types, ids, order, counts), interactions (node keys, next links, tones,
   scores, buckets, targets, calculator inputs), scenes (hazard ids, regions), exam (slots, pools, question
   types, option counts, correct-answer positions, numeric answers, hotspot keys) and citations.
   Every translatable string is reduced to "S"; ids, keys, numbers, booleans and citations must match exactly.
     node rigging-signal-person-es/dev/compare-structure.js                                              */
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..');

const KEEP = new Set(['id', 'next', 'type', 'speaker', 'media', 'src', 'scene', 'bucket', 'target', 'tone', 'outcome',
  'verdict', 'variant', 'mode', 'file', 'pdf', 'hero', 'cite', 'start', 'connector', 'ask', 'area_id', 'module',
  'skips', 'icon', 'mood', 'poster', 'youtube', 'size', 'art', 'critical', 'scenario', 'citations', 'characters', 'lang', 'signal', 'signals', 'hitch', 'hitches', 'kind', 'correct', 'answer', 'unit_id']);
const IGNORE_TOP = new Set(['audio']);

function load(course) {
  const js = `
    const { loadCourse } = require('./tools/load-content');
    const { COURSE } = loadCourse({ quiet: true });
    const KEEP = new Set(${JSON.stringify([...KEEP])});
    function sk(v, key) {
      if (Array.isArray(v)) return v.map(x => sk(x, key));
      if (v && typeof v === 'object') { const o = {}; Object.keys(v).sort().forEach(k => { if (typeof v[k] !== 'function') o[k] = sk(v[k], k); }); return o; }
      if (typeof v === 'string') {
        if (KEEP.has(key)) return v;
        const cites = (v.match(/<cite>[^<]*<\\/cite>/g) || []);
        return cites.length ? 'S' + cites.join('') : 'S';
      }
      return v;
    }
    const out = { modules: sk(COURSE.modules), scenes: sk(COURSE.scenes), exam: sk(COURSE.exam),
                  media: Object.keys(COURSE.media).sort(), order: COURSE.order,
                  outline: sk(COURSE.outline), characters: Object.keys(COURSE.characters).sort(),
                  fieldVerification: (COURSE.meta.fieldVerification || []).length, minutes: COURSE.meta.minutes,
                  examMinutes: COURSE.meta.examMinutes };
    process.stdout.write(JSON.stringify(out));`;
  return JSON.parse(execFileSync('node', ['-e', js], { cwd: REPO, env: Object.assign({}, process.env, { COURSE: course }), maxBuffer: 1 << 28 }));
}

const en = load('rigging-signal-person'), es = load('rigging-signal-person-es');
const diffs = [];
function cmp(a, b, p) {
  if (diffs.length > 60) return;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return diffs.push(`${p}: array vs non-array`);
    if (a.length !== b.length) diffs.push(`${p}: length ${a.length} vs ${b.length}`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) cmp(a[i], b[i], `${p}[${i}]`);
    return;
  }
  if (a && typeof a === 'object' && b && typeof b === 'object') {
    const ks = new Set(Object.keys(a).concat(Object.keys(b)));
    ks.forEach(k => { if (!(k in a)) diffs.push(`${p}.${k}: only in es`); else if (!(k in b)) diffs.push(`${p}.${k}: only in en`); else cmp(a[k], b[k], `${p}.${k}`); });
    return;
  }
  if (a !== b) diffs.push(`${p}: ${JSON.stringify(a).slice(0, 80)} ≠ ${JSON.stringify(b).slice(0, 80)}`);
}
cmp(en, es, 'COURSE');

// summary counts
let blocks = 0, inter = 0, q = 0;
en.modules.forEach(m => m.lessons.forEach(l => l.blocks.forEach(b => { blocks++; if (b.id) inter++; })));
en.exam.slots.forEach(s => q += s.pool.length);
console.log(`compared ${en.modules.length} modules · ${blocks} blocks (${inter} with ids) · ${en.exam.slots.length} exam slots / ${q} questions · ${Object.keys(en.scenes).length} scenes · ${en.media.length} media ids`);
if (diffs.length) { console.log(`${diffs.length} structural difference(s):\n  ` + diffs.join('\n  ')); process.exitCode = 1; }
else console.log('IDENTICAL structure — ids, order, counts, links, answer keys and citations match the English course');
