#!/usr/bin/env node
/* Loads the course content files in a sandbox and returns the COURSE object.
   Used by validate.js, build-storyboard.js, build-pptx, build-jobaids. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = require('./paths').CD;   // course folder (COURSE env, default fall-protection-cp)

/* content/m0.js, m1.js … in numeric order (any number of modules) */
function moduleFiles(root) {
  const dir = path.join(root, 'content');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => /^m\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1))).map(f => `content/${f}`);
}

function loadCourse(opts) {
  opts = opts || {};
  const sandbox = { console, Math, JSON, Date, Object, Array, String, Number };
  sandbox.window = sandbox; sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  // js/i18n.js (player strings, FP.t) is optional so courses synced before it existed still load
  const files = ['js/core.js'].concat(fs.existsSync(path.join(ROOT, 'js/i18n.js')) ? ['js/i18n.js'] : []).concat(['content/course.js', 'content/media.js', 'content/scenes.js'])
    .concat(fs.existsSync(path.join(ROOT, 'content/blocks.js')) ? ['content/blocks.js'] : [])   // optional course-local block types
    .concat(moduleFiles(ROOT))
    .concat(['content/exam.js', 'content/audio.js']);
  const loaded = [], missing = [], errors = [];
  for (const f of files) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) { missing.push(f); continue; }
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f }); loaded.push(f); }
    catch (e) { errors.push(`${f}: ${e.message}`); }
  }
  const COURSE = sandbox.COURSE;
  if (!opts.quiet) {
    if (missing.length) console.error('missing:', missing.join(', '));
    if (errors.length) console.error('LOAD ERRORS:\n  ' + errors.join('\n  '));
  }
  return { COURSE, FP: sandbox.FP, loaded, missing, errors, ROOT };
}

module.exports = { loadCourse, moduleFiles, ROOT };
if (require.main === module) {
  const { COURSE, loaded } = loadCourse();
  console.log('loaded', loaded.length, 'files;', COURSE.modules.length, 'modules');
}
