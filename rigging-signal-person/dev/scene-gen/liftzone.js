// Riverside east lot: mobile crane picking a W-beam toward the steel frame, River Road pole line behind.
'use strict';
const { C, poly, polyNS, line, rect, circ, path, worker, svgDoc, r } = require('./lib');
const W = 1600, H = 900;
const BOOM = { base: [520, 540], tip: [905, 182] };
const HOOK = [905, 395];

function background() {
  let s = `<rect width="${W}" height="${H}" fill="url(#lsky)"/>`;
  // distant tree line and river
  s += `<path d="M0 250 Q80 222 160 244 T330 238 T520 246 T720 232 T930 246 T1130 230 T1340 244 T1600 236 L1600 300 L0 300 Z" fill="#9DB591"/>`;
  s += `<rect x="0" y="286" width="${W}" height="16" fill="#8DB3CF"/>`;
  // River Road
  s += `<rect x="0" y="302" width="${W}" height="50" fill="#7E868D"/>`;
  s += `<path d="M0 327 L${W} 327" stroke="#F3E27A" stroke-width="3" stroke-dasharray="26 18"/>`;
  s += `<rect x="0" y="350" width="${W}" height="8" fill="#B9C0C6"/>`;
  // parked pickup on the road
  s += `<g transform="translate(1440 300)"><rect width="110" height="30" rx="6" fill="#E9EDEF" stroke="${C.ink}" stroke-width="2.5"/><rect x="60" y="-16" width="40" height="18" rx="4" fill="#E9EDEF" stroke="${C.ink}" stroke-width="2.5"/><circle cx="24" cy="32" r="9" fill="${C.dark}"/><circle cx="88" cy="32" r="9" fill="${C.dark}"/></g>`;
  // lot (gravel)
  s += `<rect x="0" y="358" width="${W}" height="${H - 358}" fill="#C9C0A8"/>`;
  for (let i = 0; i < 70; i++) { const x = (i * 263) % W, y = 380 + ((i * 97) % 500); s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="2.5" fill="#B5AB92"/>`; }
  return s;
}

// 13.8 kV distribution poles along River Road
function poleLine() {
  let s = '';
  const poles = [0, 600, 1200, 1800];
  const wires = [[-34, 142], [34, 142], [0, 124]];
  // wires first (behind poles' crossarms) — 3 conductors with sag
  for (let i = 0; i < poles.length - 1; i++) {
    const a = poles[i], b = poles[i + 1];
    wires.forEach(([dx, y]) => {
      const x1 = a + dx, x2 = b + dx, mx = (x1 + x2) / 2;
      s += `<path d="M${x1} ${y} Q${mx} ${y + 30} ${x2} ${y}" fill="none" stroke="#1C2228" stroke-width="3.2"/>`;
    });
  }
  poles.forEach(x => {
    s += rect(x - 9, 112, 18, 240, '#8A6A45');
    s += rect(x - 46, 136, 92, 10, '#8A6A45');
    [[-34, 136], [34, 136], [0, 118]].forEach(([dx, y]) => { s += `<rect x="${x + dx - 4}" y="${y - 6}" width="8" height="12" rx="2" fill="#7FA3B8" stroke="${C.ink}" stroke-width="1.5"/>`; });
    s += `<rect x="${x + 12}" y="170" width="26" height="34" rx="5" fill="#9AA3AB" stroke="${C.ink}" stroke-width="2"/>`; // transformer can
  });
  return s;
}

// 4-story steel frame on the right (partly erected)
function frame() {
  let s = '';
  const cols = [1150, 1290, 1430, 1570], floors = [640, 535, 430, 325, 220];
  // far bay depth hint
  s += polyNS([[1150, 220], [1600, 220], [1600, 640], [1150, 640]], 'rgba(74,91,108,.10)');
  floors.forEach((y, i) => {
    if (i > 0 && i < 4) { s += poly([[1150, y], [1600, y], [1600, y + 10], [1150, y + 10]], '#AEB6BD'); }  // metal deck/slab edge
    s += rect(1140, y - 8, 470, 14, C.steel);
  });
  cols.forEach(x => {
    s += rect(x - 12, 210, 24, 440, C.steel) + `<line x1="${x - 6}" y1="214" x2="${x - 6}" y2="646" stroke="${C.steelL}" stroke-width="3"/>`;
  });
  // perimeter cable rail on the decks
  [535, 430, 325].forEach(y => { s += `<path d="M1150 ${y - 38} L1600 ${y - 38} M1150 ${y - 20} L1600 ${y - 20}" stroke="#1C2228" stroke-width="3"/>`; });
  // roof level: open — beams waiting (this is where the pick lands)
  s += `<rect x="1146" y="640" width="460" height="16" fill="#9AA3AB" stroke="${C.ink}" stroke-width="2"/>`;
  return s;
}

function stack(x, y) {
  // stacked steel shapes on cribbing
  let s = '';
  s += rect(x, y + 40, 130, 12, C.wood) + rect(x, y + 70, 130, 12, C.wood);
  for (let i = 0; i < 3; i++) s += rect(x - 6, y + 52 - i * 2 + (i ? 0 : 0) - i * 12, 142, 12, i % 2 ? '#5E7083' : C.steel);
  s += rect(x - 6, y + 82, 142, 16, C.steel);
  s += rect(x + 4, y + 98, 30, 14, C.wood) + rect(x + 96, y + 98, 30, 14, C.wood);
  return s;
}

function crane() {
  let s = '';
  // outrigger beams + jacks + pads (cribbing)
  [[300, 250], [700, 760]].forEach(([from, to]) => {
    const dir = to > from ? 1 : -1;
    s += rect(Math.min(from, to), 628, Math.abs(to - from), 16, '#E0A800');
    s += rect(to - 9, 640, 18, 50, '#5E6B77');
    s += rect(to - 46, 690, 92, 12, '#3C4652') + rect(to - 56, 702, 112, 12, C.wood) + rect(to - 56, 714, 112, 10, C.woodD);
  });
  // carrier
  s += rect(290, 600, 420, 56, C.yellow);
  s += rect(620, 560, 90, 44, C.yellow) + rect(632, 568, 38, 26, C.glass);   // carrier cab (front)
  [340, 410, 560, 630].forEach(x => { s += circ(x, 668, 24, C.dark) + circ(x, 668, 9, '#8C959D'); });
  // upper works: turntable, counterweight (rear, left), operator cab
  s += rect(380, 580, 230, 22, '#3C4652');
  s += rect(250, 530, 160, 58, '#3E4955') + `<path d="M262 545 h136 M262 560 h136 M262 575 h136" stroke="#55626F" stroke-width="3"/>`;
  s += rect(400, 520, 180, 64, C.yellow);
  s += rect(530, 470, 70, 112, C.yellow) + rect(542, 482, 46, 46, C.glass) + `<path d="M546 486 l38 38" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  // operator silhouette in cab (hard hat)
  s += `<circle cx="562" cy="512" r="9" fill="${C.skinA}" stroke="${C.ink}" stroke-width="2"/><path d="M551 508 Q552 494 562 494 Q572 494 573 508 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2"/>`;
  // boom (telescoping, 3 sections)
  const [bx, by] = BOOM.base, [tx, ty] = BOOM.tip;
  const ang = Math.atan2(ty - by, tx - bx), nx = -Math.sin(ang), ny = Math.cos(ang);
  const seg = (t0, t1, w, fill) => {
    const p0 = [bx + (tx - bx) * t0, by + (ty - by) * t0], p1 = [bx + (tx - bx) * t1, by + (ty - by) * t1];
    return poly([[p0[0] + nx * w, p0[1] + ny * w], [p1[0] + nx * w, p1[1] + ny * w], [p1[0] - nx * w, p1[1] - ny * w], [p0[0] - nx * w, p0[1] - ny * w]], fill);
  };
  s += seg(0.62, 1.0, 9, '#F2C53D') + seg(0.30, 0.66, 12, '#F7C928') + seg(-0.04, 0.34, 16, C.yellow);
  // boom lift cylinder
  s += line(470, 590, bx + (tx - bx) * 0.28, by + (ty - by) * 0.28 + 12, '#5E6B77', 12) + line(470, 590, bx + (tx - bx) * 0.28, by + (ty - by) * 0.28 + 12, '#9AA3AB', 6);
  s += circ(bx, by, 12, '#3C4652');
  s += circ(tx, ty, 14, '#3C4652') + circ(tx, ty, 5, '#9AA3AB');
  return s;
}

function loadAndRigging() {
  let s = '';
  const [tx, ty] = BOOM.tip, [hx, hy] = HOOK;
  // hoist lines (2-part) down to the block
  s += line(tx - 4, ty + 10, hx - 6, hy - 50, '#1C2228', 3) + line(tx + 4, ty + 10, hx + 6, hy - 50, '#1C2228', 3);
  // hook block
  s += rect(hx - 24, hy - 56, 48, 40, '#F2C53D') + `<circle cx="${hx}" cy="${hy - 36}" r="10" fill="#3C4652" stroke="${C.ink}" stroke-width="2"/>`;
  // hook shank + J hook WITHOUT a latch (open throat)
  s += rect(hx - 6, hy - 16, 12, 12, '#5E6B77');
  s += `<path d="M${hx} ${hy - 4} L${hx} ${hy + 14} Q${hx} ${hy + 32} ${hx + 16} ${hy + 30} Q${hx + 28} ${hy + 26} ${hx + 26} ${hy + 12}" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>`;
  s += `<path d="M${hx} ${hy - 4} L${hx} ${hy + 14} Q${hx} ${hy + 32} ${hx + 16} ${hy + 30} Q${hx + 28} ${hy + 26} ${hx + 26} ${hy + 12}" fill="none" stroke="#6F7F8F" stroke-width="6" stroke-linecap="round"/>`;
  // bridle eyes sitting in the hook bowl
  const eye = [hx + 8, hy + 24];
  const L = [800, 470], R = [1010, 470];
  // right leg (good)
  s += line(eye[0], eye[1], R[0], R[1], '#1C2228', 7) + line(eye[0], eye[1], R[0], R[1], '#8C959D', 3.5);
  // left leg with a birdcage (strands opened into a basket) at mid-length
  const m = [(eye[0] + L[0]) / 2, (eye[1] + L[1]) / 2];
  s += line(eye[0], eye[1], L[0], L[1], '#1C2228', 7) + line(eye[0], eye[1], L[0], L[1], '#8C959D', 3.5);
  const ang = Math.atan2(L[1] - eye[1], L[0] - eye[0]), ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
  for (let k = -2; k <= 2; k++) {
    const a = [m[0] - ux * 22, m[1] - uy * 22], b = [m[0] + ux * 22, m[1] + uy * 22], c = [m[0] + nx * k * 7, m[1] + ny * k * 7];
    s += `<path d="M${r(a[0])} ${r(a[1])} Q${r(c[0] + nx * k * 5)} ${r(c[1] + ny * k * 5)} ${r(b[0])} ${r(b[1])}" fill="none" stroke="#1C2228" stroke-width="2.4"/>`;
  }
  // broken wire ends sticking out
  s += `<path d="M${r(m[0] + nx * 16)} ${r(m[1] + ny * 16)} l7 -6 M${r(m[0] - nx * 15)} ${r(m[1] - ny * 15)} l-6 7 M${r(m[0] + ux * 4 + nx * 18)} ${r(m[1] + uy * 4 + ny * 18)} l2 9" stroke="#1C2228" stroke-width="2" stroke-linecap="round"/>`;
  // W-beam, tilted slightly (swinging)
  s += `<g transform="rotate(4 905 482)">` + rect(770, 470, 270, 26, C.steel) + `<line x1="774" y1="476" x2="1036" y2="476" stroke="${C.steelL}" stroke-width="3"/><line x1="774" y1="490" x2="1036" y2="490" stroke="#3B4A59" stroke-width="3"/>`
    + `<circle cx="800" cy="483" r="5" fill="#22303C"/><circle cx="1010" cy="483" r="5" fill="#22303C"/></g>`;
  // swing / rotation arcs at both ends
  s += `<path d="M742 452 Q730 486 748 520" fill="none" stroke="#F26B1D" stroke-width="4" stroke-dasharray="8 7"/><path d="M1068 470 Q1084 504 1066 540" fill="none" stroke="#F26B1D" stroke-width="4" stroke-dasharray="8 7"/>`;
  return s;
}

function barricade() {
  // proper barricade with danger tape along the front of the crane
  let s = '';
  const xs = [300, 400, 500, 600, 700];
  for (let i = 0; i < xs.length - 1; i++) {
    s += `<path d="M${xs[i]} 768 L${xs[i + 1]} 768" stroke="#C8312B" stroke-width="7"/><path d="M${xs[i]} 768 L${xs[i + 1]} 768" stroke="${C.yellow}" stroke-width="3" stroke-dasharray="10 10"/>`;
  }
  xs.forEach(x => { s += rect(x - 4, 760, 8, 50, C.orange) + `<ellipse cx="${x}" cy="812" rx="16" ry="5" fill="${C.dark}"/>`; });
  s += `<rect x="470" y="776" width="60" height="30" rx="3" fill="#C8312B" stroke="${C.ink}" stroke-width="2"/><text x="500" y="796" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="11" font-weight="900" fill="#fff">DANGER</text>`;
  return s;
}

function people() {
  let s = '';
  // worker walking under the load
  s += worker(900, 770, 1.0, { pose: 'step', dir: 1, hat: C.white, shirt: '#5E7FA3', arms: 'carry', tool: 'box', skin: C.skinC }).svg;
  // worker reaching up to grab the swinging beam by hand (no tag line)
  s += worker(1078, 712, 1.0, { pose: 'stand', dir: -1, hat: '#3DAA4F', shirt: C.orange, arms: 'reachup', skin: C.skinA }).svg;
  // worker walking between the counterweight and the steel stack (swing radius not barricaded)
  s += worker(205, 720, 0.95, { pose: 'step', dir: 1, hat: C.white, shirt: '#7A5C99', skin: C.skinB }).svg;
  // two people up on the Level 3 deck both signaling the operator
  s += worker(1260, 430, 0.62, { dir: -1, hat: '#2E4A73', shirt: '#6B4A2E', arms: 'reachup', skin: C.skinA }).svg;
  s += worker(1360, 430, 0.62, { dir: -1, hat: C.white, shirt: '#5A6B7C', arms: 'point', beard: true, skin: C.skinC }).svg;
  // Andre: designated signal person, clear of the load, in the operator's view
  s += worker(1220, 830, 1.08, { dir: -1, hat: C.orange, shirt: '#24313D', arms: 'point', skin: C.skinD }).svg;
  return s;
}

function liftzone() {
  const defs = `<linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4D8EA"/><stop offset="1" stop-color="#E6EEF5"/></linearGradient>`;
  const body = background() + poleLine() + frame() + stack(40, 600) + crane() + loadAndRigging() + barricade() + people();
  return svgDoc(W, H, defs, body, 'Riverside east lot: mobile crane picking a steel beam toward the frame, River Road power line behind');
}
module.exports = { liftzone };
