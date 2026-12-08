// node aerial-lifts-mewp/dev/art-m78/build.js → assets/art/m7-clearance.svg, m8-ground-controls.svg (+ PNG previews in dist)
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, rect, circ, line, path: P, poly, worker, svgDoc } = L;
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');

function clearance() {
  const W = 1200, H = 675, G = 600; // 12 px per ft
  let s = '';
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${C.sky}"/>`;
  // building edge at far left (north face, curtain wall)
  s += rect(-10, 120, 150, G - 120, '#9FB3C4') + [0, 1, 2, 3].map(i => line(-10, 150 + i * 112, 140, 150 + i * 112, C.steel, 6)).join('')
     + [30, 75, 120].map(x => line(x, 120, x, G, C.steel, 4)).join('');
  // lot + road
  s += `<rect x="0" y="${G}" width="${W}" height="${H - G}" fill="${C.concD}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="760" y="${G}" width="${W - 760}" height="${H - G}" fill="#5B646C"/>` + [800, 900, 1000, 1100].map(x => `<rect x="${x}" y="${G + 34}" width="50" height="7" fill="${C.yellow}"/>`).join('');
  // 10 ft zone around conductors
  s += `<rect x="715" y="2" width="370" height="250" rx="118" fill="#E8492A" fill-opacity=".13" stroke="#E8492A" stroke-width="4" stroke-dasharray="14 10"/>`;
  // pole + crossarm + conductors (end view)
  s += rect(890, 100, 20, G - 100, C.wood) + rect(815, 138, 170, 14, C.woodD);
  [[835, 132], [900, 116], [965, 132]].forEach(([x, y]) => { s += rect(x - 4, y, 8, 10, '#C9CED3') + circ(x, y - 4, 9, '#2A2F35'); });
  s += line(900, 106, 900, 116, C.ink, 2);
  // danger sign on pole (signage)
  s += rect(870, 330, 60, 44, C.yellow) + `<text x="900" y="350" text-anchor="middle" font-family="Arial Black,Arial" font-size="11" fill="${C.ink}">DANGER</text><text x="900" y="366" text-anchor="middle" font-family="Arial Black,Arial" font-size="9" fill="${C.ink}">13.2 kV</text>`;
  // boom lift: chassis, wheels, turntable, telescopic boom, platform
  s += P('M300 545 L520 545 L530 585 L290 585 Z', C.orange) + circ(345, 588, 26, C.dark) + circ(345, 588, 10, '#9AA3AB') + circ(478, 588, 26, C.dark) + circ(478, 588, 10, '#9AA3AB');
  s += rect(370, 505, 110, 40, C.orange) + rect(470, 498, 40, 47, '#3B4652');
  s += `<path d="M430 515 L660 268" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/><path d="M430 515 L660 268" stroke="${C.yellow}" stroke-width="23" stroke-linecap="round"/>`
     + `<path d="M545 392 L660 268" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><path d="M545 392 L660 268" stroke="#E3B11F" stroke-width="15" stroke-linecap="round"/>` + circ(430, 515, 12, C.steel);
  // workers in platform (harness + lanyard to platform anchor)
  const w1 = worker(668, 266, 0.5, { harness: true, shirt: '#2E6F73', skin: C.skinA, dir: 1, arms: 'hold' });
  const w2 = worker(708, 266, 0.5, { harness: true, shirt: '#5C6E80', skin: C.skinC, dir: -1 });
  s += w1.svg + w2.svg;
  // platform floor + rails (drawn over legs)
  s += rect(640, 266, 92, 10, C.steel) + `<path d="M642 228 L730 228 M642 247 L730 247" stroke="${C.ink}" stroke-width="6"/><path d="M642 228 L730 228 M642 247 L730 247" stroke="${C.steelL}" stroke-width="3"/>`
     + [643, 686, 729].map(x => line(x, 228, x, 268, C.ink, 4)).join('');
  s += [w1, w2].map(w => `<path d="M${w.dring[0]} ${w.dring[1]} Q${(w.dring[0] + 686) / 2} ${w.dring[1] + 30} 686 268" fill="none" stroke="${C.orange}" stroke-width="2.5"/>`).join('') + circ(686, 268, 4, C.yellow);
  // dimension: nearest conductor → closest point of the machine
  s += `<path d="M829 140 L738 226" stroke="${C.ink}" stroke-width="3" marker-start="url(#a)" marker-end="url(#a)"/>`
     + `<rect x="770" y="156" width="92" height="26" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="2"/><text x="816" y="175" text-anchor="middle" font-family="Arial Black,Arial" font-size="15" fill="${C.ink}">12 ft</text>`;
  s += `<text x="900" y="40" text-anchor="middle" font-family="Arial Black,Arial" font-size="18" fill="#B23A1E">10 FT MINIMUM</text>`;
  // spotter on the ground, cones
  s += worker(600, 612, 0.85, { arms: 'point', shirt: '#3D5878', skin: C.skinD, dir: 1 }).svg;
  [560, 640, 700].forEach(x => { s += P(`M${x - 12} 612 L${x} 578 L${x + 12} 612 Z`, C.orange) + `<rect x="${x - 7}" y="592" width="14" height="5" fill="#fff"/>`; });
  const defs = `<marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.ink}"/></marker>`;
  return svgDoc(W, H, defs, s, 'Boom lift working near an energized line: the platform stays outside a 10-foot zone around the conductors while a spotter watches from the ground.');
}

function groundControls() {
  const W = 800, H = 500;
  const T = (x, y, t, fs = 13, fill = '#fff', anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${fs}" fill="${fill}">${t}</text>`;
  let s = `<rect width="${W}" height="${H}" fill="${C.sky}"/>`;
  s += rect(40, 40, 720, 420, C.orange) + `<rect x="60" y="60" width="680" height="380" rx="10" fill="#2E3A46" stroke="${C.ink}" stroke-width="3"/>`;
  s += T(400, 92, 'GROUND CONTROLS', 20, C.yellow);
  // key switch
  s += circ(140, 190, 42, '#C9CED3') + circ(140, 190, 16, '#59606A') + `<rect x="135" y="158" width="10" height="44" rx="3" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2" transform="rotate(-35 140 190)"/>`
     + T(92, 252, 'PLATFORM', 11, '#fff', 'middle') + T(150, 252, 'OFF', 11) + T(200, 252, 'GROUND', 11);
  // emergency stop
  s += circ(640, 190, 52, C.yellow) + circ(640, 190, 38, '#D3302A') + circ(628, 178, 10, '#F06A5F', 'stroke="none"') + T(640, 268, 'EMERGENCY STOP', 12);
  // function enable
  s += `<rect x="270" y="150" width="90" height="70" rx="10" fill="#3B4652" stroke="${C.ink}" stroke-width="2.5"/>` + circ(315, 185, 24, '#2F9E44') + T(315, 240, 'FUNCTION ENABLE', 11);
  // toggles: lift/lower, telescope, swing
  [[420, 'BOOM', 'UP', 'DOWN'], [490, 'TELESCOPE', 'OUT', 'IN'], [560, 'SWING', 'L', 'R']].forEach(([x, n, a, b]) => {
    s += `<rect x="${x - 22}" y="300" width="44" height="90" rx="8" fill="#3B4652" stroke="${C.ink}" stroke-width="2"/>` + line(x, 345, x, 316, '#C9CED3', 8) + circ(x, 314, 8, '#E9EEF0')
      + T(x, 296, a, 11) + T(x, 404, b, 11) + T(x, 424, n, 10, C.yellow);
  });
  // auxiliary power / emergency lowering under a guard
  s += `<rect x="110" y="300" width="160" height="110" rx="10" fill="#3B4652" stroke="${C.yellow}" stroke-width="3" stroke-dasharray="8 6"/>` + circ(190, 345, 24, '#2B6CB0') + T(190, 350, 'AUX', 12) + T(190, 392, 'AUXILIARY POWER', 11, C.yellow) + T(190, 406, 'EMERGENCY LOWERING', 9, '#fff');
  // hour meter / indicator
  s += `<rect x="600" y="300" width="120" height="44" rx="6" fill="#121A21" stroke="${C.ink}" stroke-width="2"/>` + T(660, 329, '01482.6 h', 15, '#7CFC9A') + T(660, 364, 'HOUR METER', 10) + circ(630, 396, 9, '#F2C94C') + T(675, 400, 'TILT / OVERLOAD', 9, '#fff');
  // manual in its box beside the panel
  return svgDoc(W, H, '', s, 'Generic boom-lift ground control panel: key switch, function enable, boom, telescope and swing toggles, auxiliary power for emergency lowering, emergency stop, hour meter and alarm lights.');
}

fs.writeFileSync(path.join(ART, 'm7-clearance.svg'), clearance());
fs.writeFileSync(path.join(ART, 'm8-ground-controls.svg'), groundControls());
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage();
  const out = path.resolve(__dirname, '..', '..', '..', 'dist', 'aerial-lifts-mewp', 'art-m78'); fs.mkdirSync(out, { recursive: true });
  for (const f of ['m7-clearance', 'm8-ground-controls']) {
    const svg = fs.readFileSync(path.join(ART, f + '.svg'), 'utf8'); const [w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number);
    await p.setViewportSize({ width: w, height: h }); await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await p.screenshot({ path: path.join(out, f + '.png'), timeout: 120000 });
  }
  await b.close(); console.log('ok →', out);
})();
