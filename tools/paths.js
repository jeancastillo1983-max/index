/* Which course the build tools work on. Default: fall-protection-cp.
   Run any tool for another course with COURSE=<folder>, e.g.  COURSE=excavation-cp node tools/validate.js
   Outputs for the default course stay where they always were (deliverables/, dist/);
   every other course gets its own deliverables/<course>/ and dist/<course>/. */
'use strict';
const path = require('path');
const REPO = path.resolve(__dirname, '..');
const COURSE = process.env.COURSE || 'fall-protection-cp';
const IS_DEFAULT = COURSE === 'fall-protection-cp';
const CD = path.join(REPO, COURSE);
const DELIV = IS_DEFAULT ? path.join(REPO, 'deliverables') : path.join(REPO, 'deliverables', COURSE);
const DIST = IS_DEFAULT ? path.join(REPO, 'dist') : path.join(REPO, 'dist', COURSE);
/* File-name prefix for deliverables, e.g. "FallProtection-CP" → FallProtection-CP_Storyboard.docx.
   A course sets COURSE.meta.filePrefix in content/course.js. */
function prefix(meta) { return (meta && meta.filePrefix) || 'FallProtection-CP'; }
module.exports = { REPO, COURSE, IS_DEFAULT, CD, DELIV, DIST, prefix };
