// Scene: pre-start walkaround of a 45-ft articulating boom lift, north lot, Riverside (1600×900).
// node aerial-lifts-mewp/dev/scene-gen/boom-inspect.js  → assets/art/scene-boom-inspect.svg (+ previews in dist/aerial-lifts-mewp/scene-previews)
'use strict';
const path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, poly, line, rect, circ, worker, svgDoc, r } = L;
const W = 1600, H = 900;

function bg() {
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  // Riverside north face: steel frame with curtain-wall mullions partly glazed
  s += rect(60, 70, 1480, 430, '#C9CFD4');
  for (let fl = 0; fl < 4; fl++) {
    const y = 90 + fl * 100;
    s += `<rect x="60" y="${y + 84}" width="1480" height="16" fill="${C.concD}"/>`;
    for (let x = 80; x < 1530; x += 92) {
      const glazed = (fl >= 2 && x < 900) || (fl === 1 && x < 420);
      s += `<rect x="${x}" y="${y}" width="84" height="80" fill="${glazed ? C.glass : '#E3E7EA'}" stroke="#55626E" stroke-width="3"/>`;
      if (glazed) s += `<path d="M${x + 10} ${y + 68} L${x + 34} ${y + 12}" stroke="#E9F3FA" stroke-width="4" opacity=".7"/>`;
    }
  }
  // parking lot
  s += `<rect x="0" y="500" width="${W}" height="400" fill="#7E878F"/>`;
  s += `<rect x="0" y="500" width="${W}" height="14" fill="#B9BDB8"/>`;
  for (let x = 40; x < W; x += 260) s += `<path d="M${x} 560 L${x - 60} 900" stroke="#F3F1E6" stroke-width="5" opacity=".75"/>`;
  return s;
}

function wheel(cx, cy, rr, damaged) {
  let s = circ(cx, cy, rr, '#2B2F33') + circ(cx, cy, rr * 0.52, '#C9CED3') + circ(cx, cy, rr * 0.18, '#7E878F');
  // tread blocks
  for (let a = 0; a < 360; a += 20) {
    const t = a * Math.PI / 180;
    s += line(cx + Math.cos(t) * rr * 0.8, cy + Math.sin(t) * rr * 0.8, cx + Math.cos(t) * rr * 0.98, cy + Math.sin(t) * rr * 0.98, '#454B51', 5);
  }
  if (damaged) {
    // chunk torn out of the tread (upper right) exposing pale foam fill, plus a long cut
    s += `<path d="M${cx + rr * 0.1} ${cy - rr * 1.0} L${cx + rr * 0.85} ${cy - rr * 0.55} L${cx + rr * 1.0} ${cy - rr * 0.05} L${cx + rr * 0.6} ${cy - rr * 0.1} L${cx + rr * 0.52} ${cy - rr * 0.45} L${cx + rr * 0.2} ${cy - rr * 0.6} Z" fill="#E6D3A3" stroke="${C.ink}" stroke-width="3"/>`;
    s += `<path d="M${cx + rr * 0.55} ${cy - rr * 0.38} l6 -4 M${cx + rr * 0.7} ${cy - rr * 0.6} l5 -3" stroke="#B89A55" stroke-width="2"/>`;
    s += `<path d="M${cx - rr * 0.95} ${cy + rr * 0.1} Q${cx - rr * 0.8} ${cy + rr * 0.6} ${cx - rr * 0.35} ${cy + rr * 0.9}" fill="none" stroke="#E6D3A3" stroke-width="5"/>`;
  }
  return s;
}

function chassis() {
  let s = '';
  // hydraulic fluid puddle under the chassis (drawn first, on the ground)
  s += `<ellipse cx="760" cy="808" rx="120" ry="20" fill="#C98A12" stroke="${C.ink}" stroke-width="2" opacity=".95"/>`;
  s += `<ellipse cx="730" cy="802" rx="40" ry="6" fill="#F2C35A" opacity=".8"/>`;
  // chassis body
  s += poly([[380, 620], [1180, 620], [1200, 700], [360, 700]], C.orange);
  s += rect(400, 700, 760, 24, C.dark);
  // annual inspection decal (decoy) — green, current
  s += rect(930, 636, 88, 46, '#3DAA4F') + `<text x="974" y="655" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="11" fill="#fff">ANNUAL</text><text x="974" y="672" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#fff">10 / 2026</text>`;
  // fuel cap + gauge (decoy)
  s += circ(470, 652, 18, '#2E3A46') + circ(470, 652, 9, '#59606A');
  s += rect(500, 640, 36, 24, '#F3EFE2') + `<path d="M506 658 Q518 644 530 658" fill="none" stroke="${C.ink}" stroke-width="2"/><line x1="518" y1="658" x2="526" y2="648" stroke="#D63A2F" stroke-width="2.5"/>`;
  // hydraulic hose with dripping fitting
  s += `<path d="M700 620 Q720 660 760 690 L790 700" fill="none" stroke="${C.ink}" stroke-width="9"/><path d="M700 620 Q720 660 760 690 L790 700" fill="none" stroke="#2F2F2F" stroke-width="5"/>`;
  s += rect(782, 692, 18, 14, '#C9CED3');
  for (let i = 0; i < 4; i++) s += `<ellipse cx="${793 - i * 6}" cy="${730 + i * 18}" rx="4" ry="6" fill="#E3A42B" stroke="${C.ink}" stroke-width="1"/>`;
  // wheels
  s += wheel(490, 735, 72, false) + wheel(1060, 735, 72, true);
  return s;
}

function turntable() {
  let s = '';
  s += rect(560, 540, 380, 80, '#E25F14');                // turntable
  s += rect(560, 540, 110, 80, '#C9CED3');                // counterweight cap
  // ground control panel with key (normal)
  s += rect(830, 556, 80, 50, '#2E3A46') + circ(850, 581, 8, '#D63A2F') + rect(868, 570, 30, 22, '#59606A');
  // riser / lower boom
  s += poly([[620, 540], [660, 540], [700, 440], [665, 432]], C.yellow);
  // main boom, stowed, running forward
  s += poly([[665, 432], [1230, 418], [1236, 452], [672, 466]], C.yellow);
  s += line(690, 449, 1220, 436, '#D9A81E', 4);
  // lower pivot pin — retainer MISSING: pin walked out, empty bolt hole
  s += circ(680, 450, 20, '#C9CED3') + circ(680, 450, 9, '#59606A');
  s += `<rect x="600" y="441" width="80" height="18" rx="4" fill="#E9EEF0" stroke="${C.ink}" stroke-width="2.5"/>`;   // pin walked out
  s += `<ellipse cx="600" cy="450" rx="5" ry="9" fill="#C9CED3" stroke="${C.ink}" stroke-width="2"/>`;
  s += circ(700, 428, 6, '#1E262E');   // empty retainer bolt hole
  // jib pivot (good — retainer plate and bolt present)
  s += circ(1232, 436, 18, '#C9CED3') + rect(1220, 424, 24, 24, '#8C959D') + circ(1232, 436, 4, '#2E3A46');
  // jib down to the platform rotator
  s += poly([[1222, 446], [1246, 440], [1290, 528], [1266, 536]], C.yellow);
  s += rect(1258, 524, 40, 76, '#8C959D') + circ(1278, 544, 6, '#2E3A46');
  return s;
}

function platform() {
  let s = '';
  const x0 = 1180, x1 = 1480, floor = 780, top = 600, mid = 690;
  // floor/toeboard
  s += rect(x0, floor - 40, x1 - x0, 40, '#4A5B6C');
  // capacity decal area on the toeboard — MISSING: torn remnants only
  s += `<rect x="1240" y="748" width="120" height="26" fill="none" stroke="#E9EEF0" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<path d="M1240 748 L1262 748 L1256 760 L1266 774 L1240 774 Z" fill="#F7F8F6" stroke="${C.ink}" stroke-width="1.2"/>`;
  s += `<text x="1244" y="766" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="#D63A2F">CA</text>`;
  // rails
  [x0 + 6, 1300, x1 - 6].forEach(x => { s += rect(x - 6, top, 12, floor - 40 - top, '#C9CED3'); });
  s += rect(x0, top - 8, x1 - x0, 14, '#C9CED3') + rect(x0, mid - 6, x1 - x0, 12, '#C9CED3');
  // entry gate (rear, left end) swung open and tied back with a bungee cord
  s += `<g transform="rotate(-38 ${x0 + 6} ${mid})">${rect(x0 + 6, top + 10, 12, 120, '#E9C23A')}${rect(x0 + 6, top + 10, 90, 12, '#E9C23A')}${rect(x0 + 6, mid - 4, 90, 10, '#E9C23A')}</g>`;
  s += `<path d="M1112 650 Q1150 690 1190 640" fill="none" stroke="${C.ink}" stroke-width="12"/><path d="M1112 650 Q1150 690 1190 640" fill="none" stroke="#2FBF4A" stroke-width="7"/>`;
  s += `<path d="M1108 644 q-6 10 4 12 M1194 634 q8 8 -2 14" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  // lanyard anchorage on the middle post — BENT and cracked ring
  s += `<path d="M1300 640 C1336 632 1348 668 1322 676 C1316 678 1310 670 1306 664" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M1300 640 C1336 632 1348 668 1322 676 C1316 678 1310 670 1306 664" fill="none" stroke="#F26B1D" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M1336 646 l8 -6 l-3 8 l9 -4" fill="none" stroke="#D63A2F" stroke-width="2.5"/>`;
  // platform control console on the top rail — e-stop CRACKED, red cap missing
  s += rect(1360, 548, 110, 58, '#2E3A46');
  s += line(1385, 560, 1392, 536, '#59606A', 6) + circ(1392, 534, 7, '#1C2228');      // joystick
  s += circ(1440, 572, 20, C.yellow) + circ(1440, 572, 9, '#1E262E');                  // empty e-stop collar
  s += `<path d="M1426 558 l8 10 l-5 7 l10 12 M1454 558 l-6 9 l5 6" fill="none" stroke="#F7F8F6" stroke-width="2.5"/>`;
  s += `<circle cx="1438" cy="596" r="4" fill="#D63A2F" stroke="${C.ink}" stroke-width="1"/>`; // red cap fragment on deck edge
  // manual storage box outside the front rail — lid open, EMPTY
  s += rect(1488, 640, 46, 74, '#4A5B6C') + rect(1494, 648, 34, 60, '#151B21');
  s += `<path d="M1488 640 L1530 604 L1540 612 L1500 646 Z" fill="#6A7C8E" stroke="${C.ink}" stroke-width="2"/>`;
  return s;
}

function build() {
  const defs = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4D8EA"/><stop offset="1" stop-color="${C.sky}"/></linearGradient>`;
  let body = bg() + chassis() + turntable() + platform();
  // Owen (rental tech) with a clipboard, walking the machine
  body += worker(220, 800, 1.45, { dir: 1, hat: C.orange, shirt: '#5C6E80', skin: C.skinC, pose: 'step', arms: 'hold', tool: 'clipboard' }).svg;
  return svgDoc(W, H, defs, body, 'Pre-start walkaround: 45-ft articulating boom lift, stowed, on the Riverside north lot');
}

module.exports = { build };
if (require.main === module) require('./render-m3')('boom-inspect', build());
