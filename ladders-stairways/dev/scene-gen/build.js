// Course-local scene runner (modeled on tools/scene-gen/build.js; tools/ is shared and not edited).
//   node ladders-stairways/dev/scene-gen/build.js [scene-stair scene-ladders]
// Writes SVGs to ladders-stairways/assets/art and PNG previews (+ -debug.png region overlays)
// to dist/ladders-stairways/scene-previews.
'use strict';
const fs = require('fs'), path = require('path');
const COURSE_DIR = path.resolve(__dirname, '..', '..');
const ART = path.join(COURSE_DIR, 'assets', 'art');
const OUT = path.resolve(COURSE_DIR, '..', 'dist', 'ladders-stairways', 'scene-previews');
fs.mkdirSync(ART, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

function load(file, name) {
  const p = path.join(__dirname, file);
  if (!fs.existsSync(p)) return null;
  const m = require(p);
  return typeof m === 'function' ? m : (m[name] || m.default || null);
}
const jobs = {
  'scene-stair': load('stair.js', 'stair'),
  'scene-ladders': load('ladders.js', 'ladders')
};
const want = process.argv.slice(2);

(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  // scene registry for debug overlays
  const sandbox = {}; sandbox.window = sandbox;
  try {
    const vm = require('vm'); vm.createContext(sandbox);
    vm.runInContext(fs.readFileSync(path.join(COURSE_DIR, 'content', 'course.js'), 'utf8'), sandbox);
    const sc = path.join(COURSE_DIR, 'content', 'scenes.js');
    if (fs.existsSync(sc)) vm.runInContext(fs.readFileSync(sc, 'utf8'), sandbox);
  } catch (e) { console.error('scenes.js', e.message); }
  const scenes = (sandbox.COURSE && sandbox.COURSE.scenes) || {};
  for (const [name, fn] of Object.entries(jobs)) {
    if (!fn || (want.length && !want.includes(name))) continue;
    const svg = fn();
    fs.writeFileSync(path.join(ART, name + '.svg'), svg);
    await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    const sc = scenes[name.replace('scene-', '')];
    if (sc) {
      const box = (h, col, dash) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${dash} ${col};background:${col}22"><span style="background:${col};color:#fff;font:12px Arial;padding:1px 3px">${h.id}</span></div>`;
      const boxes = (sc.hazards || []).map(h => box(h, '#e00000', 'solid')).join('') + (sc.decoys || []).map(h => box(h, '#00a000', 'dashed')).join('');
      await page.setContent(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`);
      await page.screenshot({ path: path.join(OUT, name + '-debug.png') });
    }
    console.log('built', name, (svg.length / 1024).toFixed(1) + ' KB');
  }
  await browser.close();
})();
