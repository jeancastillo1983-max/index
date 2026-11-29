// node aerial-lifts-mewp/dev/art-m01/four-hazards.js → assets/art/m1-four-hazards.svg (+ PNG preview in dist)
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, r, poly, line, rect, circ, path: P, worker, svgDoc } = L;
const OUT = path.join(__dirname, '..', '..', 'assets', 'art', 'm1-four-hazards.svg');

const bg = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const BOOM = C.yellow, CHAS = C.orange, RED = '#D6322B';

// Boom lift, local coords: ground contact at y=0, chassis center x=0. ang = boom angle (deg above horizontal, to the right)
function boomLift({ ang = 40, len = 300, worker: wopt = {}, flip = 1 }) {
  let s = '';
  s += circ(-70, -24, 24, C.dark) + circ(-70, -24, 9, '#6A7C8E') + circ(70, -24, 24, C.dark) + circ(70, -24, 9, '#6A7C8E');
  s += rect(-105, -66, 210, 36, CHAS, 'rx="6"');
  s += rect(-55, -104, 110, 40, CHAS, 'rx="5"');
  s += rect(-78, -112, 34, 50, C.steelL, 'rx="4"'); // counterweight
  const px = 25, py = -96, a = -ang * Math.PI / 180;
  const tx = px + len * Math.cos(a), ty = py + len * Math.sin(a);
  s += line(px, py, tx, ty, C.ink, 30) + line(px, py, tx, ty, BOOM, 23);
  s += line(px + (tx - px) * 0.45, py + (ty - py) * 0.45, tx, ty, '#E2AE10', 12); // fly section
  s += circ(px, py, 11, C.steel);
  // jib + platform: floor top at (tx+?, ty+44)
  const fx = tx + 10, fy = ty + 44;
  s += line(tx, ty, tx + 10, fy - 6, C.ink, 14) + line(tx, ty, tx + 10, fy - 6, BOOM, 9);
  const w = 104, rh = 50;
  const wk = worker(fx + 4, fy, 0.62, Object.assign({ harness: true, dir: 1 }, wopt));
  s += wk.svg;
  s += rect(fx - w / 2, fy, w, 11, C.steel, 'rx="2"');
  s += line(fx - w / 2, fy - rh, fx + w / 2, fy - rh, C.ink, 7) + line(fx - w / 2, fy - rh, fx + w / 2, fy - rh, '#5E6E7E', 4);
  s += line(fx - w / 2, fy - rh / 2, fx + w / 2, fy - rh / 2, '#5E6E7E', 4);
  [-w / 2, 0, w / 2].forEach(d => { s += line(fx + d, fy, fx + d, fy - rh, '#5E6E7E', 5); });
  s += rect(fx + w / 2 - 22, fy - rh - 12, 20, 14, '#2E3A46', 'rx="2"'); // control box
  // lanyard: D-ring to floor-level anchor on the platform
  const an = [fx - w / 2 + 10, fy - 6];
  s += circ(an[0], an[1], 4, C.orange);
  s += `<path d="M${r(wk.dring[0])} ${r(wk.dring[1])} Q${r(wk.dring[0] - 14)} ${r(wk.dring[1] + 24)} ${r(an[0])} ${r(an[1])}" fill="none" stroke="${C.orange}" stroke-width="4"/>`;
  return { svg: s, tip: [fx, fy], top: [fx, fy - rh - 70] };
}

function scissor({ H = 170, wopt = {} }) {
  let s = '';
  s += circ(-64, -16, 16, C.dark) + circ(64, -16, 16, C.dark);
  s += rect(-92, -52, 184, 34, C.steel, 'rx="5"');
  // scissor stack
  const n = 4, top = -52 - H, step = H / n;
  for (let i = 0; i < n; i++) {
    const y0 = -52 - i * step, y1 = y0 - step;
    s += line(-70, y0, 70, y1, C.ink, 12) + line(-70, y0, 70, y1, C.yellow, 8);
    s += line(70, y0, -70, y1, C.ink, 12) + line(70, y0, -70, y1, C.yellow, 8);
  }
  const fy = top - 12;
  const wk = worker(10, fy, 0.56, Object.assign({}, wopt));
  s += wk.svg;
  s += rect(-100, fy, 200, 14, C.steel, 'rx="2"');
  const rh = 48;
  s += line(-100, fy - rh, 100, fy - rh, C.ink, 7) + line(-100, fy - rh, 100, fy - rh, '#5E6E7E', 4);
  s += line(-100, fy - rh / 2, 100, fy - rh / 2, '#5E6E7E', 4);
  [-100, -33, 33, 100].forEach(d => { s += line(d, fy, d, fy - rh, '#5E6E7E', 5); });
  return { svg: s, head: wk.head, fy };
}

const panel = (i, bg, body) => {
  const x = (i % 2) * 800, y = Math.floor(i / 2) * 450;
  return `<g transform="translate(${x} ${y})"><clipPath id="cp${i}"><rect x="0" y="0" width="800" height="450"/></clipPath><g clip-path="url(#cp${i})">${bg}${body}</g>`
    + `<rect x="0" y="0" width="800" height="450" fill="none" stroke="${C.ink}" stroke-width="6"/>`
    + `<circle cx="44" cy="44" r="24" fill="${C.ink}"/><text x="44" y="53" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="26" fill="#fff">${i + 1}</text></g>`;
};
const warn = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26 L24 16 L-24 16 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><rect x="-2.5" y="-12" width="5" height="16" fill="${C.ink}"/><circle cx="0" cy="10" r="3" fill="${C.ink}"/></g>`;

// 1 Tip-over: boom on a slope, downhill wheel sinking into soft fill, platform out over the downhill side
const p1bg = bg(0, 0, 800, 450, C.sky) + poly([[0, 300], [800, 380], [800, 450], [0, 450]], C.ground)
  + P('M280 330 Q340 352 410 342 L420 370 Q350 392 272 362 Z', '#7A5A38')
  + '<path d="M300 352 q16 -6 32 0 M350 360 q14 -5 28 1" fill="none" stroke="#22303C" stroke-width="2"/>';
const b1 = boomLift({ ang: 18, len: 230, worker: { pose: 'stand' } });
const p1 = `<g transform="translate(250 372) rotate(10)">${b1.svg}</g>`
  + `<path d="M650 120 A150 150 0 0 1 700 270" fill="none" stroke="${RED}" stroke-width="7" stroke-dasharray="14 10"/>`
  + `<path d="M690 262 l12 26 l14 -26 z" fill="${RED}"/>` + warn(740, 70);

// 2 Fall / catapult: wheel drops in a pothole, boom whips, lanyard to the platform keeps the worker in
const p2bg = bg(0, 0, 800, 450, C.sky) + bg(0, 380, 800, 70, C.concL)
  + `<ellipse cx="232" cy="384" rx="44" ry="10" fill="${C.void}" stroke="${C.ink}" stroke-width="2.5"/>`;
const b2 = boomLift({ ang: 44, len: 270, worker: { pose: 'stand', lean: -12 } });
const p2 = `<g transform="translate(300 394) rotate(-3)">${b2.svg}</g>`
  + [0, 1, 2].map(k => `<path d="M${540 + k * 26} ${110 + k * 8} q24 -30 52 -6" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`).join('')
  + `<path d="M210 352 l20 22 l20 -22" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + warn(110, 100);

// 3 Crush: scissor rising toward the sprinkler main and duct
const p3bg = bg(0, 0, 800, 450, '#E7EBEE') + bg(0, 400, 800, 50, C.concL)
  + bg(0, 0, 800, 20, C.steel) + rect(-10, 30, 820, 56, '#C9D1D8', 'rx="4"')
  + [80, 260, 440, 620].map(x => line(x, 20, x, 30, C.ink, 4)).join('') + line(0, 104, 800, 104, '#B43A2E', 14);
const sc = scissor({ H: 140, wopt: { pose: 'stand' } });
const p3 = `<g transform="translate(380 400)">${sc.svg}</g>`
  + `<path d="M520 250 l0 -60 M506 206 l14 -18 l14 18" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="M455 116 l0 22 M447 124 l8 -10 l8 10 M447 130 l8 10 l8 -10" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + warn(700, 330);

// 4 Electrocution: boom approaching a distribution line, clearance zone dashed
const p4bg = bg(0, 0, 800, 450, C.sky) + bg(0, 390, 800, 60, '#8E979F')
  + rect(640, 40, 18, 360, C.wood) + rect(600, 60, 100, 12, C.woodD)
  + [610, 650, 690].map(x => line(x, 66, 0, 96 + (x - 610) * 0.6, '#1C2228', 3)).join('')
  + `<path d="M0 30 L800 30" stroke="none"/>`;
const b4 = boomLift({ ang: 52, len: 250, worker: { pose: 'stand' } });
const p4 = `<path d="M-10 46 L700 6 L700 170 L-10 196 Z" fill="${RED}" opacity=".10" stroke="${RED}" stroke-width="3" stroke-dasharray="12 10"/>`
  + `<g transform="translate(180 404)">${b4.svg}</g>`
  + `<path d="M520 120 l-18 30 h16 l-14 30" fill="none" stroke="${C.yellow}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="M520 120 l-18 30 h16 l-14 30" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

const body = panel(0, p1bg, p1) + panel(1, p2bg, p2) + panel(2, p3bg, p3) + panel(3, p4bg, p4);
fs.writeFileSync(OUT, svgDoc(1600, 900, '', body, 'Four ways a MEWP hurts people: tip-over, falls and catapult, crushing against overhead structure, and power-line contact'));
console.log('wrote', OUT);

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const tmp = path.join(__dirname, '_prev.html');
  fs.writeFileSync(tmp, `<html><body style="margin:0"><img src="file://${OUT}"></body></html>`);
  await p.goto('file://' + tmp);
  await p.screenshot({ path: path.join(__dirname, 'm1-four-hazards.png') });
  await b.close(); fs.unlinkSync(tmp);
})();
