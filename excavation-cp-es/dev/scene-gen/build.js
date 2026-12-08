// node excavation-cp-es/dev/scene-gen/build.js [names...] → writes SVGs to excavation-cp-es/assets/art and renders PNG previews
// (+ debug overlays with the hotspot boxes from content/scenes.js) into OUT (default: dist/excavation-cp/scene-previews).
'use strict';
const fs = require('fs'), path = require('path');
const COURSE_DIR = path.resolve(__dirname, '..', '..');
const ART = path.join(COURSE_DIR, 'assets', 'art');
const OUT = process.env.OUT || path.resolve(COURSE_DIR, '..', 'dist', 'excavation-cp', 'scene-previews');
fs.mkdirSync(OUT, { recursive: true });
const lateral = require('./lateral');
let street = {}, pit = {};
try { street = require('./street'); } catch (e) { if (!/Cannot find module '\.\/street'/.test(e.message)) throw e; }
try { pit = require('./pit'); } catch (e) { if (!/Cannot find module '\.\/pit'/.test(e.message)) throw e; }
const jobs = { 'scene-lateral': lateral.lateral, 'scene-lateral-rain': lateral.lateralRain, 'scene-street': street.street, 'scene-pit': pit.pit };
const want = process.argv.slice(2);
(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const sandbox = {}; sandbox.window = sandbox;
  const vm = require('vm'); vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(COURSE_DIR, 'content', 'course.js'), 'utf8'), sandbox);
  try { vm.runInContext(fs.readFileSync(path.join(COURSE_DIR, 'content', 'scenes.js'), 'utf8'), sandbox); } catch (e) { console.error('scenes.js', e.message); }
  const scenes = (sandbox.COURSE && sandbox.COURSE.scenes) || {};
  for (const [name, fn] of Object.entries(jobs)) {
    if (!fn || (want.length && !want.includes(name))) continue;
    const svg = fn();
    fs.writeFileSync(path.join(ART, name + '.svg'), svg);
    await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    const sc = scenes[name.replace('scene-', '')];
    if (sc) {
      const box = (h, col, dash) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${dash} ${col};background:${col}22"><span style="background:${col};color:#fff;font:13px Arial;padding:1px 3px">${h.id}</span></div>`;
      const boxes = (sc.hazards || []).map(h => box(h, '#ff0000', 'solid')).join('') + (sc.decoys || []).map(h => box(h, '#00a000', 'dashed')).join('');
      await page.setContent(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`);
      await page.screenshot({ path: path.join(OUT, name + '-debug.png') });
    }
    console.log('built', name, (svg.length / 1024).toFixed(1) + ' KB');
  }
  await browser.close();
})();
