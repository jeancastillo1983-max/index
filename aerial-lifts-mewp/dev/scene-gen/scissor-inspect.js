// Scene: pre-start inspection of a 26-ft electric slab scissor in the Riverside atrium (1600×900).
// node aerial-lifts-mewp/dev/scene-gen/scissor-inspect.js → assets/art/scene-scissor-inspect.svg (+ previews)
'use strict';
const L = require('../../../tools/scene-gen/lib.js');
const { C, poly, line, rect, circ, worker, svgDoc, r } = L;
const W = 1600, H = 900, FLOOR = 786;

function bg() {
  let s = `<rect width="${W}" height="${H}" fill="#DCE3E8"/>`;
  // atrium: slab edges of Levels 2 and 3 across the back, with columns
  [150, 330].forEach(y => { s += rect(-5, y, W + 10, 26, C.concL) + `<rect x="0" y="${y + 26}" width="${W}" height="8" fill="#9DA6AE"/>`; });
  [120, 820, 1500].forEach(x => { s += rect(x - 22, 0, 44, FLOOR, C.concL) + line(x - 12, 0, x - 12, FLOOR, '#CDD3D8', 4); });
  // ductwork and sprinkler main overhead
  s += rect(-5, 26, W + 10, 70, '#C3CBD2');
  for (let x = 80; x < W; x += 160) s += line(x, 26, x, 96, '#9DA6AE', 3);
  s += rect(-5, 106, W + 10, 14, '#D63A2F');
  for (let x = 200; x < W; x += 300) s += line(x, 120, x, 138, '#D63A2F', 6) + circ(x, 140, 5, '#C9CED3');
  // slab on grade
  s += `<rect x="0" y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${C.concL}"/>`;
  s += `<rect x="0" y="${FLOOR}" width="${W}" height="6" fill="#8C959D"/>`;
  for (let x = 0; x < W; x += 200) s += line(x, FLOOR + 6, x - 40, H, '#A3ABB2', 2);
  // wall outlet
  s += rect(300, 700, 40, 54, '#F3EFE2') + circ(320, 718, 4, C.ink) + circ(320, 736, 4, C.ink);
  return s;
}

function chassis() {
  let s = '';
  // frayed charger cord: chassis plug → wall outlet, copper showing, wrapped in tape
  const cord = 'M430 700 Q400 772 360 780 Q330 784 320 736';
  s += `<path d="${cord}" fill="none" stroke="${C.ink}" stroke-width="11"/><path d="${cord}" fill="none" stroke="#F0B81C" stroke-width="7"/>`;
  s += `<path d="M380 770 l-10 -10 m4 12 l-14 -4 m8 10 l-12 2 m16 -8 l-6 -14" stroke="#D27C2C" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `<rect x="388" y="752" width="20" height="24" rx="3" fill="#2B2F33" stroke="${C.ink}" stroke-width="1.5" transform="rotate(-50 398 764)"/>`;
  // chassis
  s += rect(420, 650, 740, 82, '#4A5B6C') + rect(420, 650, 740, 14, '#6A7C8E');
  s += rect(880, 672, 70, 40, '#2E3A46') + circ(900, 692, 8, '#D63A2F');      // ground control box (normal)
  // pothole guard bar — BENT on the left, hanging toward the floor
  s += `<path d="M1020 742 L720 742 L640 776" fill="none" stroke="${C.ink}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<path d="M1020 742 L720 742 L640 776" fill="none" stroke="#C9CED3" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<path d="M722 734 l-6 -8 m10 10 l4 -10" stroke="#D63A2F" stroke-width="2.5"/>`;
  // wheels
  [500, 1080].forEach(x => { s += circ(x, FLOOR - 34, 34, '#2B2F33') + circ(x, FLOOR - 34, 15, '#C9CED3'); });
  return s;
}

function stack() {
  let s = '';
  const arm = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>`;
  s += arm(480, 640, 1100, 600) + arm(480, 600, 1100, 640);
  s += arm(480, 600, 1100, 566) + arm(480, 566, 1100, 600);
  s += circ(790, 620, 9, '#59606A') + circ(790, 583, 9, '#59606A');
  // crack at the arm weld near the center pivot, with a rust streak
  s += `<path d="M846 616 q6 16 0 30 M870 612 q4 18 -4 34" fill="none" stroke="#A0522D" stroke-width="6" opacity=".85" stroke-linecap="round"/>`;
  s += `<path d="M826 598 l12 -10 l-2 14 l14 -8 l-4 14 l16 -6 l-6 14 l16 -4" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  // maintenance safety arm — STOWED in its bracket (decoy)
  s += `<path d="M930 588 L1010 618" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M930 588 L1010 618" stroke="#D63A2F" stroke-width="7" stroke-linecap="round"/>`;
  s += rect(1000, 610, 20, 16, '#8C959D');
  return s;
}

function platform() {
  let s = '';
  const top = 400, mid = 470, deck = 540;
  s += rect(400, deck, 760, 22, '#8C959D');                               // main deck
  s += rect(1160, deck + 4, 220, 18, '#A3ABB2');                          // extension deck
  for (let x = 420; x < 1370; x += 40) s += line(x, deck + 6, x, deck + 16, '#6A7C8E', 2);
  // posts
  [600, 1000, 1150, 1370].forEach(x => { s += rect(x - 6, top, 12, deck - top, '#C9CED3'); });
  // rails: left of the 800 post fine; post at 800 has its fold-down pin MISSING and leans outward
  s += rect(600, top - 6, 200, 12, '#C9CED3');
  s += rect(800, top - 6, 570, 12, '#C9CED3');
  s += rect(440, mid - 5, 930, 10, '#C9CED3');
  s += `<g transform="rotate(10 800 500)">${rect(794, top, 12, 100, '#C9CED3')}</g>` + rect(794, 500, 12, deck - 500, '#C9CED3');
  s += circ(800, 500, 9, '#C9CED3') + circ(800, 500, 5, '#1E262E');     // empty pin hole
  s += `<path d="M812 512 q18 22 2 40" fill="none" stroke="#59606A" stroke-width="2"/>`;  // lanyard with no pin
  // entry gate (left end) — latch broken, drop bar hanging
  s += rect(404, top, 12, deck - top, '#C9CED3');
  s += `<path d="M416 ${top + 6} L590 ${top + 6}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M416 ${top + 6} L590 ${top + 6}" stroke="#E9C23A" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M430 ${mid} L470 ${mid + 58}" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M430 ${mid} L470 ${mid + 58}" stroke="#E9C23A" stroke-width="7" stroke-linecap="round"/>`;
  s += rect(462, mid + 50, 18, 14, '#59606A');                             // dangling latch
  // manual tube with the manual inside (decoy)
  s += rect(1112, 412, 30, 70, '#BFD6E6', 'opacity=".9"') + rect(1118, 420, 18, 54, '#F7F8F6');
  // extension deck lock: lever with EMPTY pin hole
  s += rect(1172, 506, 56, 34, '#4A5B6C') + circ(1212, 523, 8, '#1E262E');
  s += `<path d="M1180 540 q-6 26 10 40" fill="none" stroke="#59606A" stroke-width="2"/>`;
  // platform control box — NOT in its cradle: hanging outside the rail on its cable
  s += `<path d="M1040 ${top} q30 40 0 80 q-30 40 10 80 q30 40 -4 80" fill="none" stroke="${C.ink}" stroke-width="5"/>`;
  s += rect(1004, 640, 72, 54, '#2E3A46') + line(1022, 648, 1028, 628, '#59606A', 6) + circ(1056, 664, 9, '#D63A2F');
  return s;
}

function build() {
  let body = bg() + chassis() + stack() + platform();
  body += worker(170, FLOOR + 40, 1.35, { dir: 1, hat: C.orange, shirt: '#5C6E80', skin: C.skinC, pose: 'stand', arms: 'point' }).svg; // Owen
  body += worker(1500, FLOOR + 40, 1.3, { dir: -1, hat: '#3DAA4F', shirt: C.orange, skin: C.skinA, pose: 'stand', tool: 'clipboard', arms: 'hold' }).svg; // Dee
  return svgDoc(W, H, '', body, 'Pre-start inspection: 26-ft electric slab scissor lift in the Riverside atrium');
}
module.exports = { build };
if (require.main === module) require('./render-m3')('scissor-inspect', build());
