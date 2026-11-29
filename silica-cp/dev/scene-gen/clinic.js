// The adjacent brick clinic: tuckpointing, 10:40 a.m. (optional scene, BUILD-SPEC §8)
'use strict';
const L = require('../../../tools/scene-gen/lib');
const { C, rect, circ, path, line, worker, svgDoc, r } = L;
const { plume, respirator, hose, label, DEFS } = require('./level1');
const W = 1600, H = 900, G = 640;

function wall() {
  let s = `<rect width="${W}" height="${H}" fill="#DCE8F2"/>`;
  s += rect(-5, 20, W + 10, G - 20, '#C46A4E');
  for (let y = 40, k = 0; y < G; y += 24, k++) {
    s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#E9D9CC" stroke-width="3"/>`;
    for (let x = (k % 2 ? 30 : 0); x < W; x += 60) s += `<line x1="${x}" y1="${y - 24}" x2="${x}" y2="${y}" stroke="#E9D9CC" stroke-width="3"/>`;
  }
  s += rect(-5, 0, W + 10, 26, '#8C959D');
  // windows
  [[740, 90], [1000, 90]].forEach(([x, y]) => { s += rect(x, y, 150, 140, '#A9C9E2') + line(x + 75, y, x + 75, y + 140, C.ink, 3); });
  // clinic entrance at right with canopy
  s += rect(1300, 330, 200, G - 330, '#5E7FA3') + line(1400, 330, 1400, G, C.ink, 3) + rect(1270, 300, 260, 34, '#2C4F73');
  s += rect(1330, 250, 140, 40, '#F7F8F6', 'rx="6"') + label(1400, 278, 'CLINIC', 26, '#C2372B');
  // ground: sidewalk + walkway to the door + parking lot
  s += rect(-5, G, W + 10, 60, '#C9CDC8') + rect(1290, G, 220, 140, '#D9DCD6') + rect(-5, G + 60, W + 10, 200, '#8C959D');
  [200, 520, 840].forEach(x => { s += line(x, G + 70, x - 40, H, '#F3F1E6', 5); });
  return s;
}
function grinderAt(x, y, shroud) {
  let s = rect(x - 6, y - 12, 54, 20, '#2F6DB5', 'rx="6"') + rect(x + 46, y - 30, 12, 50, '#9AA5AF');
  if (shroud) s += rect(x + 40, y - 40, 26, 70, '#3B4652', 'rx="8"');
  return s;
}
function vac(x, y) {
  return circ(x - 34, y - 4, 8, C.dark) + circ(x + 34, y - 4, 8, C.dark) + rect(x - 50, y - 120, 100, 112, '#3E6E9E', 'rx="8"')
    + rect(x - 50, y - 142, 100, 26, '#2C4F73', 'rx="6"') + rect(x - 36, y - 98, 72, 26, '#F7F8F6', 'rx="3"') + label(x, y - 79, 'HEPA', 17, '#2C4F73')
    + `<path d="M${x - 46} ${y - 54} q-30 0 -30 30" stroke="${C.ink}" stroke-width="3" fill="none"/>` + label(x, y - 30, '', 10);
}
function papr(w, s) { // loose-fitting face shield under the hard hat, hose to a belt blower (APF 25)
  const hx = w.head[0], hy = w.head[1] + 20 * s;
  return `<path d="M${r(hx - 4 * s)} ${r(hy - 14 * s)} L${r(hx + 22 * s)} ${r(hy - 14 * s)} L${r(hx + 20 * s)} ${r(hy + 18 * s)} Q${r(hx + 6 * s)} ${r(hy + 26 * s)} ${r(hx - 6 * s)} ${r(hy + 16 * s)} Z" fill="#CDEFFC" fill-opacity=".55" stroke="${C.ink}" stroke-width="${r(2.2 * s)}"/>`
    + hose(`M${r(hx - 8 * s)} ${r(hy + 14 * s)} C${r(hx - 26 * s)} ${r(hy + 40 * s)} ${r(hx - 30 * s)} ${r(hy + 70 * s)} ${r(hx - 14 * s)} ${r(hy + 96 * s)}`, '#3B4652', 6)
    + rect(hx - 30 * s, hy + 92 * s, 30 * s, 22 * s, '#3B4652', 'rx="4"');
}
function car(x, y, dusty) {
  let s = path(`M${x} ${y} L${x + 20} ${y - 50} Q${x + 60} ${y - 90} ${x + 150} ${y - 90} Q${x + 230} ${y - 90} ${x + 260} ${y - 50} L${x + 300} ${y - 44} Q${x + 320} ${y - 40} ${x + 320} ${y} Z`, '#6F8FB0');
  s += path(`M${x + 50} ${y - 52} Q${x + 80} ${y - 80} ${x + 140} ${y - 80} L${x + 140} ${y - 52} Z M${x + 152} ${y - 80} Q${x + 210} ${y - 80} ${x + 236} ${y - 52} L${x + 152} ${y - 52} Z`, '#A9C9E2');
  s += circ(x + 70, y, 26, C.dark) + circ(x + 250, y, 26, C.dark);
  if (dusty) s += `<path d="M${x + 20} ${y - 50} Q${x + 60} ${y - 92} ${x + 150} ${y - 92} Q${x + 230} ${y - 92} ${x + 262} ${y - 50} L${x + 318} ${y - 42}" fill="none" stroke="#D9CFB8" stroke-width="12" stroke-linecap="round" opacity=".95"/>`
    + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${x + 70 + i * 34}" cy="${y - 60 + (i % 2) * 6}" r="5" fill="#CFC4AC"/>`).join('');
  return s;
}

function scene() {
  let s = wall();
  // air intake louver on the wall, dust drifting into it
  s += rect(470, 240, 160, 130, '#9AA5AF');
  for (let y = 254; y < 370; y += 16) s += line(474, y, 626, y, C.ink, 3);
  // grinder-no-shroud: mason grinding joints dry, cloud everywhere
  const m1 = worker(240, 668, 1.45, { dir: 1, arms: 'reach', hat: C.white, shirt: '#8A5F4A', skin: C.skinC });
  s += m1.svg + grinderAt(m1.hand[0], m1.hand[1], false);
  s += plume(m1.hand[0] + 60, m1.hand[1] - 10, 230, -120, 12, 26, 80, 0.95, 2.2);   // toward the intake
  s += plume(m1.hand[0] + 50, m1.hand[1] + 10, 640, 210, 14, 30, 90, 0.6, 3.7);    // drifting over the lot
  // apf25-ok + shroud-vac-ok: mason with shroud + HEPA vac, PAPR
  const m2 = worker(850, 668, 1.45, { dir: 1, arms: 'reach', hat: C.yellow, shirt: '#3E4C59', skin: C.skinB });
  s += vac(1080, 676);
  s += m2.svg + grinderAt(m2.hand[0], m2.hand[1], true) + papr(m2, 1.45);
  s += hose(`M${m2.hand[0] + 60} ${m2.hand[1] + 20} C${m2.hand[0] + 90} ${m2.hand[1] + 120} 1000 640 1030 600`, '#3B4652', 8);
  // walkway to the clinic door, no barrier, dust drifting across
  s += plume(1180, 560, 260, 60, 9, 26, 60, 0.75, 5.1);
  // car in the lot covered in dust
  s += car(560, 860, true);
  return s;
}
module.exports = { clinic: () => svgDoc(W, H, DEFS, scene(), 'Adjacent clinic, tuckpointing, 10:40 a.m.') };
