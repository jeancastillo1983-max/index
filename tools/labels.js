/* Labels the build tools write into deliverables, in the course language (COURSE.meta.lang, default 'en').
   Strings live in tools/labels.json (shared with the Python tools via paths.py).
     const T = require('./labels')(COURSE.meta);
     T('sb.row.on')                       → "On-screen text" / "Texto en pantalla"
     T('moduleN', { n: 3 })               → "Module 3" / "Módulo 3"
     T('sb.variant.' + v, null, fallback) → language entry, else English entry, else fallback
   A key missing in the course language falls back to English (and is reported once). */
'use strict';
const DATA = require('./labels.json');

const fill = (s, vars) => (vars && typeof s === 'string') ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

function labels(meta) {
  const lang = (meta && meta.lang) || 'en';
  const L = DATA[lang] || {}, EN = DATA.en, warned = new Set();
  if (lang !== 'en' && !DATA[lang]) console.error(`labels: no "${lang}" table in tools/labels.json, using English`);
  function T(key, vars, fallback) {
    let s = L[key];
    if (s == null) {
      s = EN[key];
      if (s != null && lang !== 'en' && DATA[lang] && !warned.has(key)) { warned.add(key); console.error(`labels: "${key}" missing for ${lang}, using English`); }
    }
    if (s == null) s = fallback != null ? fallback : key;
    return fill(s, vars);
  }
  T.lang = lang;
  return T;
}

module.exports = labels;
module.exports.fill = fill;
module.exports.DATA = DATA;
