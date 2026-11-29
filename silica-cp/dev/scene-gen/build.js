// node silica-cp/dev/scene-gen/build.js [names...] → SVGs into silica-cp/assets/art + PNG previews/debug overlays in the scratchpad
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');
const CONTENT = path.resolve(__dirname, '..', '..', 'content');
const OUT = process.env.SCENE_OUT || path.resolve(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const jobs = Object.assign({ 'scene-level1': require('./level1').level1 }, require('./illus'));
try { Object.assign(jobs, { 'scene-clinic': require('./clinic').clinic }); } catch (e) { if (!/Cannot find module/.test(e.message)) throw e; }
const want = process.argv.slice(2);
(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const sandbox = { console }; sandbox.window = sandbox; vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(CONTENT, 'course.js'), 'utf8'), sandbox);
  try { vm.runInContext(fs.readFileSync(path.join(CONTENT, 'scenes.js'), 'utf8'), sandbox); } catch (e) { console.error('scenes.js', e.message); }
  const scenes = sandbox.COURSE.scenes || {};
  for (const [name, fn] of Object.entries(jobs)) {
    if (!fn || (want.length && !want.includes(name))) continue;
    const svg = fn();
    fs.writeFileSync(path.join(ART, name + '.svg'), svg);
    const m = svg.match(/viewBox="0 0 (\d+) (\d+)"/); const w = +m[1], h = +m[2];
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const tmp = path.join(OUT, name + '.html');
    const shot = async (html, file) => { fs.writeFileSync(tmp, html); await page.goto('file://' + tmp); await page.screenshot({ path: path.join(OUT, file) }); };
    await shot(`<html><body style="margin:0">${svg}</body></html>`, name + '.png');
    const sc = scenes[name.replace('scene-', '')];
    if (sc && name.startsWith('scene-')) {
      const box = (hh, c, dash) => `<div style="position:absolute;left:${hh.x}%;top:${hh.y}%;width:${hh.w}%;height:${hh.h}%;border:3px ${dash} ${c};background:${c}22"><span style="background:${c};color:#fff;font:13px Arial;padding:1px 3px">${hh.id}</span></div>`;
      const boxes = (sc.hazards || []).map(hh => box(hh, '#e00', 'solid')).join('') + (sc.decoys || []).map(hh => box(hh, '#0a0', 'dashed')).join('');
      await shot(`<html><body style="margin:0"><div style="position:relative;width:${w}px;height:${h}px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`, name + '-debug.png');
    }
    await page.close();
    console.log('built', name, (svg.length / 1024).toFixed(1) + ' KB');
  }
  await browser.close();
})();
