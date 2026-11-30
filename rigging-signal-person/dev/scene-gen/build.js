// node rigging-signal-person/dev/scene-gen/build.js [scene-liftzone scene-roofset]
// Writes SVGs to rigging-signal-person/assets/art and PNG previews (+ hazard-box debug overlays) to dist/rigging-signal-person/scene-previews.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const CD = path.resolve(__dirname, '..', '..');
const ART = path.join(CD, 'assets', 'art');
const OUT = path.resolve(CD, '..', 'dist', 'rigging-signal-person', 'scene-previews');
fs.mkdirSync(OUT, { recursive: true });
const jobs = { 'scene-liftzone': require('./liftzone').liftzone, 'scene-roofset': require('./roofset').roofset };
const want = process.argv.slice(2);
(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const sandbox = {}; sandbox.window = sandbox; vm.createContext(sandbox);
  try {
    vm.runInContext(fs.readFileSync(path.join(CD, 'content', 'course.js'), 'utf8'), sandbox);
    vm.runInContext(fs.readFileSync(path.join(CD, 'content', 'scenes.js'), 'utf8'), sandbox);
  } catch (e) { console.error('scenes.js', e.message); }
  const scenes = (sandbox.COURSE && sandbox.COURSE.scenes) || {};
  for (const [name, fn] of Object.entries(jobs)) {
    if (want.length && !want.includes(name)) continue;
    const svg = fn();
    fs.writeFileSync(path.join(ART, name + '.svg'), svg);
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    const sc = scenes[name.replace('scene-', '')];
    if (sc) {
      const box = (h, c, dash) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${dash ? 'dashed' : 'solid'} ${c};background:rgba(255,0,0,.08)"><span style="background:${c};color:#fff;font:13px Arial;padding:1px 3px">${h.id}</span></div>`;
      const boxes = (sc.hazards || []).map(h => box(h, 'red')).join('') + (sc.decoys || []).map(h => box(h, '#0a0', true)).join('');
      await page.setContent(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`);
      await page.screenshot({ path: path.join(OUT, name + '-debug.png') });
    }
    // phone-width check
    await page.setViewportSize({ width: 390, height: 220 });
    await page.setContent(`<html><body style="margin:0"><img style="width:390px;display:block" src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`);
    await page.screenshot({ path: path.join(OUT, name + '-phone.png') });
    console.log('built', name, (svg.length / 1024).toFixed(1) + ' KB');
  }
  await browser.close();
})();
