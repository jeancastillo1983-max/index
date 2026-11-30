// Riverside Level 1 slab, 9:20 a.m. — silica hotspot scene (docs/silica-cp/BUILD-SPEC.md §8)
'use strict';
const L = require('../../../tools/scene-gen/lib');
const { C, poly, polyNS, line, rect, circ, path, worker, svgDoc, r } = L;
const W = 1600, H = 900, FLOOR = 380;

/* ---------- helpers ---------- */
// soft dust plume: circles along a direction, growing and fading
function plume(x, y, dx, dy, n, r0, r1, op = 0.85, seed = 1) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / Math.max(1, n - 1);
    const j = Math.sin((i + 1) * 12.9898 * seed) * 0.5;
    const cx = x + dx * t + j * r1 * 0.5, cy = y + dy * t + Math.cos(i * 7.1 * seed) * r1 * 0.25;
    const rr = r0 + (r1 - r0) * t;
    s += `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(rr)}" fill="url(#dust)" opacity="${r((op * (1 - t * 0.55)) * 100) / 100}"/>`;
  }
  return s;
}
// half-face respirator with magenta P100 cartridges, drawn at a worker's head (w = worker() result)
function respirator(w, s, dir) {
  const hx = w.head[0], hy = w.head[1] + 20 * s;        // head center
  s = s * 1.35; const mx = hx + 8 * s * dir, my = hy + 6 * s;
  return `<path d="M${r(hx - 9 * s * dir)} ${r(hy - 2 * s)} L${r(mx)} ${r(my - 2 * s)}" stroke="${C.ink}" stroke-width="${r(2.4 * s)}"/>`
    + `<ellipse cx="${r(mx)}" cy="${r(my)}" rx="${r(8 * s)}" ry="${r(7 * s)}" fill="#55606C" stroke="${C.ink}" stroke-width="${r(2 * s)}"/>`
    + `<circle cx="${r(mx + 3 * s * dir)}" cy="${r(my + 5 * s)}" r="${r(5 * s)}" fill="#C2378A" stroke="${C.ink}" stroke-width="${r(1.8 * s)}"/>`
    + `<circle cx="${r(mx + 3 * s * dir)}" cy="${r(my + 5 * s)}" r="${r(2 * s)}" fill="#E07BB8"/>`;
}
function hose(d, color = '#2F6DB5', w = 7) {
  return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const label = (x, y, t, fs = 16, fill = '#22303C', anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${fs}" fill="${fill}">${t}</text>`;

/* ---------- room ---------- */
function room() {
  let s = `<rect width="${W}" height="${H}" fill="#C7CED4"/>`;
  // ceiling: underside of metal deck + beam
  s += `<rect x="0" y="0" width="${W}" height="52" fill="#9AA5AF"/>`;
  for (let x = 0; x < W; x += 22) s += `<line x1="${x}" y1="0" x2="${x}" y2="52" stroke="#86919B" stroke-width="6"/>`;
  s += rect(-5, 46, W + 10, 22, C.steel);
  // back wall: metal studs + gypsum on the left half, CMU on the right
  s += rect(-5, 68, 820, FLOOR - 68, '#D9D4C8');
  for (let x = 40; x < 815; x += 70) s += `<line x1="${x}" y1="70" x2="${x}" y2="${FLOOR}" stroke="#C6C0B2" stroke-width="2"/>`;
  s += rect(815, 68, W - 810, FLOOR - 68, C.cmu);
  for (let y = 84, k = 0; y < FLOOR; y += 18, k++) {
    s += `<line x1="815" y1="${y}" x2="${W}" y2="${y}" stroke="#959DA4" stroke-width="1.4"/>`;
    for (let x = 815 + (k % 2 ? 24 : 0); x < W; x += 48) s += `<line x1="${x}" y1="${y - 18}" x2="${x}" y2="${y}" stroke="#959DA4" stroke-width="1.2"/>`;
  }
  // closed windows on the left wall
  [[70, 'a'], [300, 'b']].forEach(([x]) => {
    s += rect(x, 120, 170, 150, '#A9C9E2') + `<line x1="${x + 85}" y1="120" x2="${x + 85}" y2="270" stroke="${C.ink}" stroke-width="3"/>`
      + `<path d="M${x + 14} 132 l40 0 l-30 40 z" fill="#FFFFFF" opacity=".45"/>`;
  });
  // columns
  [10, 815, 1590].forEach(x => { s += rect(x - 14, 68, 28, FLOOR - 66, C.steel) + `<line x1="${x - 8}" y1="70" x2="${x - 8}" y2="${FLOOR}" stroke="${C.steelL}" stroke-width="3"/>`; });
  // floor slab with perspective joints
  s += polyNS([[0, FLOOR], [W, FLOOR], [W, H], [0, H]], C.concL);
  s += line(0, FLOOR, W, FLOOR, C.ink, 3);
  [470, 600, 760].forEach(y => { s += line(0, y, W, y, '#A7AFB6', 2.5); });
  [-600, -100, 400, 900, 1400, 1900, 2400].forEach(x => { s += line(800 + (x - 800) * 0.32, FLOOR, x, H, '#A7AFB6', 2.5); });
  // floor high-spot patches (where the flooring sub grinds)
  s += `<ellipse cx="560" cy="842" rx="70" ry="16" fill="#AEB6BC"/><ellipse cx="905" cy="858" rx="64" ry="14" fill="#AEB6BC"/>`;
  // haze hanging under the ceiling (no exhaust)
  s += `<rect x="0" y="40" width="${W}" height="150" fill="url(#haze)"/>`;
  return s;
}

/* ---------- equipment ---------- */
function walkBehindSaw(x, y) { // blade at the front (right), handles back to (x, y-70)
  let s = '';
  s += rect(x, y - 52, 120, 40, '#D8462B', 'rx="6"') + rect(x + 10, y - 70, 70, 20, '#3B4652', 'rx="4"');            // body + engine
  s += path(`M${x + 105} ${y - 20} A42 42 0 0 1 ${x + 189} ${y - 20} Z`, '#C9CED3');                                // blade guard
  s += `<line x1="${x + 108}" y1="${y - 16}" x2="${x + 186}" y2="${y - 16}" stroke="${C.ink}" stroke-width="3"/>`;
  s += circ(x + 20, y - 8, 12, C.dark) + circ(x + 98, y - 8, 12, C.dark);
  s += line(x + 6, y - 50, x - 54, y - 92, C.ink, 7) + line(x + 6, y - 50, x - 54, y - 92, '#6A7C8E', 4);              // handle
  // empty water coupling on the guard (nothing connected)
  s += rect(x + 140, y - 72, 14, 14, C.yellow, 'rx="3"');
  // the disconnected hose lying on the floor, coupling end facing away
  s += hose(`M${x - 150} ${y + 26} C${x - 60} ${y + 40} ${x + 40} ${y + 30} ${x + 90} ${y + 22}`);
  s += rect(x + 88, y + 15, 16, 13, C.yellow, 'rx="3"');
  // dry kerf line
  s += line(x + 188, y - 2, x + 330, y - 2, '#6E777F', 3);
  return s;
}
function coreRig(x, y) { // base at floor (x..x+110, y)
  let s = '';
  s += `<ellipse cx="${x + 70}" cy="${y + 6}" rx="110" ry="20" fill="#7E878F" opacity=".85"/>`;                       // slurry puddle
  s += `<ellipse cx="${x + 40}" cy="${y + 2}" rx="30" ry="5" fill="#FFFFFF" opacity=".35"/>`;
  s += rect(x, y - 14, 110, 16, '#4A5B6C', 'rx="3"');                                                             // base plate
  s += rect(x + 18, y - 200, 16, 188, '#6A7C8E');                                                                 // mast
  s += rect(x + 30, y - 150, 50, 44, '#E0A526', 'rx="5"');                                                         // motor
  s += line(x + 26, y - 186, x - 12, y - 214, C.ink, 6);                                                          // feed handle
  s += rect(x + 46, y - 104, 20, 92, '#B8BEC4');                                                                  // core bit
  // water hose connected at the swivel, running off left
  s += hose(`M${x + 80} ${y - 128} C${x + 140} ${y - 120} ${x + 150} ${y - 30} ${x + 200} ${y + 10} S${x + 260} ${y + 30} ${x + 300} ${y + 24}`);
  s += circ(x + 80, y - 128, 7, C.yellow);
  s += `<path d="M${x + 50} ${y - 8} q6 10 -2 16 M${x + 62} ${y - 8} q8 8 2 15" stroke="#5E8FC0" stroke-width="3" fill="none"/>`; // water at the bit
  return s;
}
function shopVac(x, y) { // canister bottom center (x, y)
  let s = '';
  s += circ(x - 30, y - 4, 8, C.dark) + circ(x + 30, y - 4, 8, C.dark);
  s += path(`M${x - 48} ${y - 10} L${x - 42} ${y - 120} L${x + 42} ${y - 120} L${x + 48} ${y - 10} Z`, '#D8462B');
  s += rect(x - 50, y - 150, 100, 34, C.yellow, 'rx="10"');
  s += rect(x - 40, y - 96, 80, 26, '#F7F8F6', 'rx="3"') + label(x, y - 78, 'SHOP VAC', 15, '#D8462B');
  // dust blowing out of the exhaust port on the side
  s += rect(x + 42, y - 142, 16, 16, C.dark, 'rx="3"');
  s += plume(x + 60, y - 134, 120, -80, 7, 10, 34, 0.9, 1.7);
  return s;
}
function hepaExtractor(x, y) {
  let s = '';
  s += circ(x - 34, y - 4, 8, C.dark) + circ(x + 34, y - 4, 8, C.dark);
  s += rect(x - 50, y - 120, 100, 112, '#3E6E9E', 'rx="8"');
  s += rect(x - 50, y - 140, 100, 24, '#2C4F73', 'rx="6"');
  s += rect(x - 36, y - 98, 72, 26, '#F7F8F6', 'rx="3"') + label(x, y - 79, 'HEPA', 17, '#2C4F73');
  s += circ(x + 30, y - 128, 6, C.yellow);                                                                       // filter-clean button
  s += `<path d="M${x - 30} ${y - 58} h60 M${x - 30} ${y - 46} h60 M${x - 30} ${y - 34} h60" stroke="#2C4F73" stroke-width="3"/>`;
  return s;
}
function compressor(x, y) {
  let s = '';
  s += `<ellipse cx="${x}" cy="${y - 22}" rx="40" ry="24" fill="#D8462B" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += rect(x - 26, y - 64, 52, 22, '#3B4652', 'rx="4"') + circ(x + 18, y - 70, 7, '#F7F8F6');
  s += line(x - 30, y - 2, x + 30, y - 2, C.ink, 5);
  return s;
}
function exhaustFanIdle(x, y) { // fan on the floor under the window, duct slack, cord unplugged
  let s = '';
  s += rect(x - 54, y - 110, 108, 104, '#E0A526', 'rx="8"');
  s += circ(x, y - 58, 38, '#3B4652') + `<path d="M${x} ${y - 58} l0 -32 M${x} ${y - 58} l28 16 M${x} ${y - 58} l-28 16" stroke="#9AA5AF" stroke-width="6" stroke-linecap="round"/>` + circ(x, y - 58, 6, '#9AA5AF');
  // slack, unconnected lay-flat duct lying on the floor
  s += `<path d="M${x + 54} ${y - 70} C${x + 110} ${y - 60} ${x + 120} ${y - 6} ${x + 70} ${y + 6} C${x + 40} ${y + 14} ${x + 150} ${y + 26} ${x + 190} ${y + 10}" fill="none" stroke="#22303C" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/>`;
  s += `<path d="M${x + 54} ${y - 70} C${x + 110} ${y - 60} ${x + 120} ${y - 6} ${x + 70} ${y + 6} C${x + 40} ${y + 14} ${x + 150} ${y + 26} ${x + 190} ${y + 10}" fill="none" stroke="#D9DEE2" stroke-width="13" stroke-linecap="round"/>`;
  // unplugged cord
  s += `<path d="M${x - 54} ${y - 20} C${x - 90} ${y - 10} ${x - 70} ${y + 18} ${x - 110} ${y + 16}" fill="none" stroke="${C.ink}" stroke-width="4"/>` + rect(x - 124, y + 9, 16, 12, C.dark, 'rx="2"');
  return s;
}
function panel(x, y) {
  return rect(x, y, 96, 130, '#A7AFB6', 'rx="4"') + rect(x + 10, y + 12, 76, 106, '#7D868E')
    + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${x + 18}" y="${y + 20 + i * 16}" width="26" height="9" fill="#2E3A46"/><rect x="${x + 52}" y="${y + 20 + i * 16}" width="26" height="9" fill="#2E3A46"/>`).join('')
    + path(`M${x + 96} ${y} L${x + 132} ${y + 12} L${x + 132} ${y + 120} L${x + 96} ${y + 130} Z`, '#B9C0C6');
}
function stepladder(x, y, h) {
  return line(x, y, x + 30, y - h, C.ink, 9) + line(x, y, x + 30, y - h, C.yellow, 5) + line(x + 70, y, x + 34, y - h, C.ink, 9) + line(x + 70, y, x + 34, y - h, C.yellow, 5)
    + [0.3, 0.55, 0.8].map(t => line(x + 30 * t, y - h * t, x + 70 - 36 * t, y - h * t, C.ink, 4)).join('');
}
function handSaw(hx, hy, dir = 1) { // handheld cut-off saw at the hands, blade down-forward
  const d = dir;
  return rect(hx - 30 * d - (d < 0 ? 60 : 0), hy - 26, 60, 34, '#E0A526', 'rx="6"')
    + circ(hx + 52 * d, hy + 22, 34, '#C9CED3') + circ(hx + 52 * d, hy + 22, 8, C.dark)
    + path(`M${hx + 18 * d} ${hy + 22} A34 34 0 0 ${d > 0 ? 1 : 0} ${hx + 86 * d} ${hy + 22} L${hx + 52 * d} ${hy - 12} Z`, '#E0A526');
}
function grinder(hx, hy, dir = 1, shroudHoseTo) { // handheld grinder with shroud at the floor
  let s = rect(hx - 8, hy - 12, 50 * dir, 18, '#2F6DB5', 'rx="6"');
  s += `<ellipse cx="${hx + 52 * dir}" cy="${hy + 12}" rx="26" ry="10" fill="#9AA5AF" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += rect(hx + 46 * dir - 6, hy - 6, 12, 18, '#9AA5AF');
  if (shroudHoseTo) s += hose(`M${hx + 70 * dir} ${hy + 8} C${shroudHoseTo[0] - 40} ${hy + 50} ${shroudHoseTo[0] - 50} ${shroudHoseTo[1]} ${shroudHoseTo[0]} ${shroudHoseTo[1]}`, '#3B4652', 8);
  return s;
}

/* ---------- people & hazards ---------- */
function scene() {
  let s = room();

  // no-exhaust: idle fan under the closed window, haze thick above
  s += exhaustFanIdle(560, 372);
  s += plume(250, 100, 560, 20, 12, 50, 80, 0.7, 2.3);

  // water-off: Sal behind the walk-behind saw, hose disconnected, blade throwing dust
  s += walkBehindSaw(170, 560);
  s += plume(350, 540, 30, -170, 9, 16, 60, 0.95, 1.1);
  const sal = worker(100, 566, 0.86, { dir: 1, pose: 'step', arms: 'hold', hat: C.orange, shirt: '#3E4C59', skin: '#B9835A', vest: C.lime });
  s += sal.svg + respirator(sal, 0.86, 1);

  // wet-core-ok: core rig with water on, slurry contained
  s += coreRig(690, 520);
  const helper = worker(650, 528, 0.74, { dir: 1, arms: 'reach', hat: C.white, shirt: '#55708C', skin: C.skinC });
  s += helper.svg;

  // compressed-air: worker blowing dust off his pants with an air nozzle
  s += compressor(960, 520);
  var air = worker(1080, 528, 0.76, { dir: -1, arms: 'hold', hat: C.yellow, shirt: '#8A5F4A', skin: C.skinD });
  s += hose(`M${960 + 40} ${520 - 20} C1010 560 1040 540 ${air.hand[0]} ${air.hand[1]}`, '#D8462B', 5);
  s += air.svg + line(air.hand[0], air.hand[1], air.hand[0] - 18, air.hand[1] + 26, C.ink, 5);
  s += plume(air.hand[0] - 22, air.hand[1] + 30, 40, -90, 7, 14, 40, 0.9, 3.1);

  // bystander-downwind: electrician at the panel on a stepladder, in the drift
  s += panel(1440, 210);
  s += stepladder(1320, 560, 110);
  const elec = worker(1364, 452, 0.82, { dir: 1, arms: 'reach', hat: C.white, shirt: '#2B5C8A', skin: C.skinB });
  s += elec.svg;

  // drift from the dry cut toward the electrician
  s += plume(1260, 640, 140, -280, 12, 30, 80, 0.7, 4.2);

  // dry-sweep: Dee pushing a broom, dust rolling up
  const dee = worker(200, 872, 1.05, { dir: 1, pose: 'step', arms: 'hold', hat: '#3DAA4F', shirt: '#F26B1D', skin: '#C98E62' });
  s += line(dee.hand[0], dee.hand[1], 345, 872, C.ink, 9) + line(dee.hand[0], dee.hand[1], 345, 872, '#8A6A3F', 5);
  s += rect(320, 858, 66, 14, '#5A3E2B', 'rx="3"') + `<path d="M324 872 v10 M334 872 v10 M344 872 v10 M354 872 v10 M364 872 v10 M374 872 v10 M382 872 v10" stroke="${C.ink}" stroke-width="3"/>`;
  s += plume(360, 866, 40, -150, 9, 18, 54, 0.95, 5.3);
  s += dee.svg;

  // vac-wrong-filter: grinder on a high spot, shroud hose to a bag-type shop vac leaking dust
  const g1 = worker(470, 860, 1.0, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.white, shirt: '#5C7A57', skin: C.skinA });
  s += shopVac(700, 856);
  s += g1.svg + grinder(g1.hand[0], g1.hand[1], 1, [656, 820]);

  // respirator-ok + hepa-vac-ok: grinder with shroud to a HEPA extractor, worker in a half-face respirator
  const g2 = worker(880, 872, 1.0, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.yellow, shirt: '#7A4E2D', skin: '#E2B48F' });
  s += hepaExtractor(1040, 870);
  s += g2.svg + grinder(g2.hand[0], g2.hand[1], 1, [992, 830]) + respirator(g2, 1.0, 1);

  // dry-cut-saw: handheld cut-off saw on the slab, no water, no respirator, big plume
  const cut = worker(1200, 836, 1.05, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.white, shirt: '#4A5B6C', skin: C.skinB });
  s += cut.svg + handSaw(cut.hand[0] + 4, cut.hand[1] - 6, 1);
  s += plume(cut.hand[0] + 60, cut.hand[1] + 10, 120, -120, 10, 24, 70, 0.95, 6.1);
  return s;
}

const DEFS = `<radialGradient id="dust"><stop offset="0" stop-color="#D2C6AC" stop-opacity="1"/><stop offset=".55" stop-color="#D9CFB8" stop-opacity=".85"/><stop offset="1" stop-color="#E2DACA" stop-opacity="0"/></radialGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CBBFA4" stop-opacity=".95"/><stop offset=".6" stop-color="#D6CCB5" stop-opacity=".55"/><stop offset="1" stop-color="#D6CCB5" stop-opacity="0"/></linearGradient>`;

module.exports = { level1: () => svgDoc(W, H, DEFS, scene(), 'Riverside Level 1 slab, 9:20 a.m.'), plume, respirator, hose, label, DEFS };
