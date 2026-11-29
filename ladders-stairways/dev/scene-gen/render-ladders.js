// node ladders-stairways/dev/scene-gen/render-ladders.js → writes assets/art/scene-ladders.svg + PNG preview and debug overlay
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.resolve(ROOT, '..', 'dist', 'ladders-stairways', 'scene-previews');
fs.mkdirSync(OUT, { recursive: true });
const svg = require('./ladders').ladders();
fs.writeFileSync(path.join(ROOT, 'assets', 'art', 'scene-ladders.svg'), svg);
globalThis.COURSE = { scenes: {}, addScene(id, sc) { this.scenes[id] = sc; } };
delete require.cache[require.resolve('../scene-ladders.js')];
require('../scene-ladders.js');
const sc = COURSE.scenes.ladders;
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await page.screenshot({ path: path.join(OUT, 'scene-ladders.png') });
  const box = (h, c, dash) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${dash} ${c};background:rgba(255,0,0,.1)"><span style="background:${c};color:#fff;font:13px Arial;padding:1px 3px">${h.id}</span></div>`;
  const boxes = sc.hazards.map(h => box(h, 'red', 'solid')).join('') + (sc.decoys || []).map(h => box(h, '#0a0', 'dashed')).join('');
  await page.setContent(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`);
  await page.screenshot({ path: path.join(OUT, 'scene-ladders-debug.png') });
  await b.close();
  console.log('ok', (svg.length / 1024).toFixed(1) + ' KB', sc.hazards.length, 'hazards', (sc.decoys || []).length, 'decoys');
})();
