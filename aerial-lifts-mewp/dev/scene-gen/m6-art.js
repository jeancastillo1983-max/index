// M6 labeled diagram: overhead crush zone and secondary guarding on a scissor platform (800×500).
//   node aerial-lifts-mewp/dev/scene-gen/m6-art.js → assets/art/m6-crush-zones.svg
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, rect, line, circ, poly, polyNS, worker, svgDoc, limb } = L;
const W = 800, H = 500;
let s = `<rect width="${W}" height="${H}" fill="#E3E9EE"/>`;
// overhead steel beam + duct
s += rect(-5, 40, W + 10, 34, C.steel) + line(0, 50, W, 50, C.steelL, 3);
s += rect(330, 74, 470, 40, '#C9D1D8');
// floor
s += polyNS([[0, 440], [W, 440], [W, H], [0, H]], '#B9C0C6') + line(0, 440, W, 440, C.ink, 3);
// lift: chassis, stack, platform
const cx = 420, py = 250, gy = 440;
for (let i = 0; i < 2; i++) { const y1 = py + 14 + i * 64, y2 = y1 + 64; s += limb([[cx - 110, y1], [cx + 110, y2]], C.yellow, 10) + limb([[cx + 110, y1], [cx - 110, y2]], C.yellow, 10) + circ(cx, (y1 + y2) / 2, 6, C.dark); }
s += rect(cx - 150, 392, 300, 34, C.steel) + circ(cx - 105, 426, 16, C.dark) + circ(cx + 105, 426, 16, C.dark);
s += rect(cx - 170, py, 340, 16, C.steel);
// worker leaning over the controls, head near the duct
const wk = worker(cx + 40, py, 0.95, { lean: 14, arms: 'hold', shirt: C.orange, hat: '#3DAA4F', skin: C.skinA });
s += wk.svg;
// rails
s += line(cx - 165, py - 72, cx + 165, py - 72, C.yellow, 7) + line(cx - 165, py - 36, cx + 165, py - 36, C.yellow, 7);
[cx - 165, cx, cx + 165].forEach(x => { s += line(x, py, x, py - 72, C.yellow, 7); });
// control box + secondary guarding bar (pressure-sensing frame over the controls)
s += rect(cx + 70, py - 92, 44, 26, C.dark) + circ(cx + 104, py - 79, 5, '#E8492A', 'stroke-width="1.5"');
s += `<path d="M${cx + 60} ${py - 74} L${cx + 60} ${py - 112} L${cx + 124} ${py - 112} L${cx + 124} ${py - 74}" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M${cx + 60} ${py - 74} L${cx + 60} ${py - 112} L${cx + 124} ${py - 112} L${cx + 124} ${py - 74}" fill="none" stroke="${C.orange}" stroke-width="5" stroke-linejoin="round"/>`;
// crush gap hatch between top rail / head and duct
s += `<rect x="${cx - 165}" y="114" width="330" height="${py - 72 - 114}" fill="#E8492A" opacity=".14"/>`;
// ground crush zone hatch around the stack
s += `<rect x="${cx - 170}" y="${py + 16}" width="340" height="${392 - py - 16}" fill="#E8492A" opacity=".10"/>`;
// cones at the base
const cone = x => poly([[x - 12, 440], [x + 12, 440], [x + 4, 406], [x - 4, 406]], C.orange) + `<rect x="${x - 9}" y="418" width="18" height="6" fill="#F7F8F6"/>`;
s += cone(180) + cone(660);
const svg = svgDoc(W, H, '', s, 'Crush zones on a scissor lift: overhead, at the controls, and at the scissor stack');
fs.writeFileSync(path.resolve(__dirname, '..', '..', 'assets', 'art', 'm6-crush-zones.svg'), svg);
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const OUT = path.resolve(__dirname, '..', '..', '..', 'dist', 'aerial-lifts-mewp', 'scene-previews'); fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(OUT, '_m6.html'); fs.writeFileSync(tmp, `<html><body style="margin:0">${svg}</body></html>`); await p.goto('file://' + tmp);
  await p.screenshot({ path: path.join(OUT, 'm6-crush-zones.png') }); await b.close(); console.log('m6-crush-zones built');
})();
