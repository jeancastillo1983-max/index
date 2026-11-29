#!/usr/bin/env node
/* Lists text fields of the Spanish edition that are still identical to the English (3+ words).
   node rigging-signal-person-es/dev/untranslated.js */
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const REPO = path.resolve(__dirname, '..', '..');
const SKIP = new Set(['id', 'next', 'type', 'speaker', 'media', 'src', 'scene', 'bucket', 'target', 'tone', 'outcome', 'verdict',
  'variant', 'mode', 'file', 'pdf', 'hero', 'cite', 'start', 'search', 'citations', 'url', 'youtube', 'poster', 'license', 'credit', 'source', 'channel']);
const dump = c => JSON.parse(execFileSync('node', ['-e', `const {COURSE}=require('./tools/load-content').loadCourse({quiet:true});
  process.stdout.write(JSON.stringify({meta:COURSE.meta,project:COURSE.project,characters:COURSE.characters,outline:COURSE.outline,modules:COURSE.modules,scenes:COURSE.scenes,exam:COURSE.exam,media:COURSE.media}))`],
  { cwd: REPO, env: Object.assign({}, process.env, { COURSE: c }), maxBuffer: 1 << 28 }));
const en = dump('rigging-signal-person'), es = dump('rigging-signal-person-es');
const hits = [];
(function walk(a, b, p, key) {
  if (typeof a === 'string') {
    const words = a.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(w => /[a-z]{2}/i.test(w));
    if (a === b && !SKIP.has(key) && words.length >= 3) hits.push(`${p}: ${a.slice(0, 90)}`);
    return;
  }
  if (a && b && typeof a === 'object') Object.keys(a).forEach(k => walk(a[k], b[k], `${p}.${k}`, Array.isArray(a) ? key : k));
})(en, es, 'COURSE', '');
console.log(hits.length ? hits.join('\n') + `\n${hits.length} untranslated string(s)` : 'No untranslated text found (3+ word strings identical to English)');
