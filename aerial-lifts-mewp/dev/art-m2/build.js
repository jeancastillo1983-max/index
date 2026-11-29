// node aerial-lifts-mewp/dev/art-m2/build.js → equipment art (mewp-*.svg, 400×300) and M2 diagrams (m2-*.svg, 1200×700)
// Flat style per docs/BUILD-SPEC.md §8 / course spec §10. Renders PNG previews to dist/aerial-lifts-mewp/art-m2-preview/.
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, worker } = L;
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');
const PREV = path.resolve(__dirname, '..', '..', '..', 'dist', 'aerial-lifts-mewp', 'art-m2-preview');
fs.mkdirSync(PREV, { recursive: true });

const INK = C.ink, ORANGE = C.orange, YEL = C.yellow, STEEL = C.steel, STEEL_L = C.steelL, RED = '#D23B2A', TIRE = '#2E3A46', HUB = '#A3ABB2';
const n = v => Math.round(v * 10) / 10;
const R = (x, y, w, h, fill, o = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${o.rx || 0}" fill="${fill}" stroke="${INK}" stroke-width="${o.sw || 3}" stroke-linejoin="round" ${o.extra || ''}/>`;
const Ci = (x, y, r, fill, sw = 3) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const P = (d, fill, sw = 3, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const Ln = (x1, y1, x2, y2, col = INK, w = 3) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
// thick member (boom section) between two points
function beam(x1, y1, x2, y2, w, fill) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len * w / 2, ny = dx / len * w / 2;
  return P(`M${n(x1 + nx)} ${n(y1 + ny)} L${n(x2 + nx)} ${n(y2 + ny)} L${n(x2 - nx)} ${n(y2 - ny)} L${n(x1 - nx)} ${n(y1 - ny)} Z`, fill, 3);
}
function tire(x, y, r, knobby) {
  let s = Ci(x, y, r, TIRE) + Ci(x, y, r * 0.45, HUB, 2.5) + Ci(x, y, r * 0.12, INK, 1);
  if (knobby) for (let a = 0; a < 360; a += 30) { const t = a * Math.PI / 180; s += `<rect x="${n(x + Math.cos(t) * r - 3)}" y="${n(y + Math.sin(t) * r - 3)}" width="6" height="6" fill="${TIRE}" stroke="${INK}" stroke-width="1.5" transform="rotate(${a} ${n(x + Math.cos(t) * r)} ${n(y + Math.sin(t) * r)})"/>`; }
  return s;
}
// guardrail box: platform deck from x1..x2 at deck y, rails up h
function rails(x1, x2, y, h, o = {}) {
  const col = o.col || '#5E6E7E';
  let s = '';
  const posts = o.posts || 3;
  for (let i = 0; i < posts; i++) { const px = x1 + (x2 - x1) * i / (posts - 1); s += Ln(px, y, px, y - h, INK, 7) + Ln(px, y, px, y - h, col, 4); }
  s += Ln(x1, y - h, x2, y - h, INK, 7) + Ln(x1, y - h, x2, y - h, col, 4);
  s += Ln(x1, y - h / 2, x2, y - h / 2, INK, 6) + Ln(x1, y - h / 2, x2, y - h / 2, col, 3);
  s += R(x1, y - 8, x2 - x1, 8, YEL, { sw: 2.5 }); // toeboard
  return s;
}
// basket for booms: anchor at left floor
function basket(cx, by, w, h, o = {}) {
  const x1 = cx - w / 2, x2 = cx + w / 2;
  let s = '';
  if (o.worker) { const wk = worker(cx - w * 0.12, by - 4, o.ws || 0.36, { harness: true, dir: o.dir || 1, hat: o.hat || C.white, shirt: o.shirt || '#5E7FA3', skin: o.skin || C.skinA, pose: 'stand' });
    s += wk.svg;
    // lanyard from D-ring down to the platform anchor (inside the basket, left)
    s += `<path d="M${n(wk.dring[0])} ${n(wk.dring[1])} Q${n(x1 + 10)} ${n(wk.dring[1] + 4)} ${n(x1 + 12)} ${n(by - h * 0.55)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`
       + `<path d="M${n(wk.dring[0])} ${n(wk.dring[1])} Q${n(x1 + 10)} ${n(wk.dring[1] + 4)} ${n(x1 + 12)} ${n(by - h * 0.55)}" fill="none" stroke="${ORANGE}" stroke-width="3" stroke-linecap="round"/>`;
  }
  // front panel (lower half solid mesh), rails above
  s += R(x1, by - h * 0.5, w, h * 0.5, '#6E7F90', { sw: 3 });
  for (let i = 1; i < 6; i++) s += Ln(x1 + w * i / 6, by - h * 0.5 + 3, x1 + w * i / 6, by - 3, '#8797A7', 2);
  s += Ln(x1, by - h, x2, by - h, INK, 7) + Ln(x1, by - h, x2, by - h, '#5E6E7E', 4);
  s += Ln(x1, by, x1, by - h, INK, 7) + Ln(x1, by, x1, by - h, '#5E6E7E', 4) + Ln(x2, by, x2, by - h, INK, 7) + Ln(x2, by, x2, by - h, '#5E6E7E', 4);
  // platform control box on the front rail
  if (o.controls !== false) s += R(x2 - w * 0.36, by - h * 0.78, w * 0.28, h * 0.26, YEL, { sw: 2.5, rx: 2 }) + Ci(x2 - w * 0.29, by - h * 0.68, Math.max(2.5, w * 0.03), RED, 1.5);
  return s;
}
function bg(w, h, o = {}) {
  const gy = o.ground;
  return `<defs><clipPath id="r"><rect width="${w}" height="${h}" rx="${o.rx == null ? 18 : o.rx}"/></clipPath></defs><g clip-path="url(#r)">`
    + `<rect width="${w}" height="${h}" fill="${o.sky || '#DCE8F2'}"/>`
    + (gy ? `<rect x="-5" y="${gy}" width="${w + 10}" height="${h - gy + 5}" fill="${o.groundFill || C.concL}" stroke="${INK}" stroke-width="3"/>` : '');
}
const doc = (w, h, title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</g></svg>`;

/* ----------------------------- equipment (400×300) ----------------------------- */
function scissorCore(o) {
  // o: x1,x2 chassis, cy chassis top, deckY, wheels, knobby, chassisFill, rt
  let s = '';
  const { x1, x2, cy, deckY } = o, mid = (x1 + x2) / 2, half = (x2 - x1) * 0.34;
  // scissor stack: crossing pairs
  const levels = o.levels || 2, sh = (cy - deckY - 10) / levels;
  for (let i = 0; i < levels; i++) {
    const yb = cy - i * sh, yt = yb - sh;
    s += beam(mid - half, yb, mid + half, yt, 9, YEL) + beam(mid + half, yb, mid - half, yt, 9, YEL) + Ci(mid, (yb + yt) / 2, 4, HUB, 2);
  }
  // deck
  s += R(o.dx1 || x1 - 8, deckY - 10, (o.dx2 || x2 + 8) - (o.dx1 || x1 - 8), 12, STEEL, { sw: 3 });
  s += rails((o.dx1 || x1 - 8) + 3, (o.dx2 || x2 + 8) - 3, deckY - 10, o.railH || 46, { posts: 4 });
  // platform control box
  s += R((o.dx2 || x2 + 8) - 44, deckY - 10 - (o.railH || 46) + 4, 22, 16, YEL, { sw: 2.5, rx: 2 }) + Ci((o.dx2 || x2 + 8) - 33, deckY - 10 - (o.railH || 46) + 12, 3, RED, 1.5);
  // chassis
  s += R(x1, cy, x2 - x1, o.ch || 24, o.chassisFill || STEEL_L, { sw: 3, rx: 3 });
  if (o.rt) s += R(x1 + 6, cy + 4, 28, 12, ORANGE, { sw: 2, rx: 2 });
  s += tire(x1 + (o.tireInset || 26), cy + (o.ch || 24) + (o.tr || 12) - 6, o.tr || 12, o.knobby) + tire(x2 - (o.tireInset || 26), cy + (o.ch || 24) + (o.tr || 12) - 6, o.tr || 12, o.knobby);
  return s;
}
const EQUIP = {
  'mewp-scissor-slab': { title: 'Electric slab scissor lift', draw() {
    let s = bg(400, 300, { ground: 262 });
    s += scissorCore({ x1: 110, x2: 290, cy: 226, deckY: 108, levels: 3, tr: 13, ch: 24, chassisFill: '#4A5B6C' });
    s += worker(190, 98, 0.5, { dir: 1, shirt: '#5E7FA3' }).svg.replace(/^/, '');
    // redraw front rail over worker legs (simple front toeboard + midrail)
    s += R(105, 88, 190, 8, YEL, { sw: 2.5 });
    s += Ln(105, 74, 295, 74, INK, 6) + Ln(105, 74, 295, 74, '#5E6E7E', 3);
    return s; } },
  'mewp-scissor-rt': { title: 'Rough-terrain scissor lift with outriggers', draw() {
    let s = bg(400, 300, { ground: 264, groundFill: '#B5A88C' });
    s += scissorCore({ x1: 80, x2: 320, cy: 210, deckY: 100, levels: 3, tr: 22, ch: 26, knobby: true, rt: true, chassisFill: ORANGE, tireInset: 34, dx1: 66, dx2: 334 });
    // outriggers
    s += R(62, 222, 20, 30, STEEL, { sw: 2.5 }) + R(52, 252, 40, 8, C.wood, { sw: 2.5 }) + R(318, 222, 20, 30, STEEL, { sw: 2.5 }) + R(308, 252, 40, 8, C.wood, { sw: 2.5 });
    const w1 = worker(170, 90, 0.5, { dir: 1, shirt: '#A23F35' }); s += w1.svg;
    s += R(63, 80, 274, 8, YEL, { sw: 2.5 }) + Ln(63, 67, 337, 67, INK, 6) + Ln(63, 67, 337, 67, '#5E6E7E', 3);
    return s; } },
  'mewp-mast-push': { title: 'Push-around vertical mast lift', draw() {
    let s = bg(400, 300, { ground: 262 });
    // base with casters, push handle
    s += R(140, 220, 120, 26, STEEL_L, { sw: 3, rx: 4 }) + tire(156, 252, 8) + tire(244, 252, 8);
    s += P('M258 226 L292 196 L300 200', 'none', 6) + P('M258 226 L292 196 L300 200', 'none', 3, `stroke="${YEL}"`).replace(`stroke="${INK}"`, '');
    // mast sections
    s += R(186, 120, 28, 100, YEL, { sw: 3 }) + R(190, 80, 20, 44, '#E8B820', { sw: 3 }) + R(193, 52, 14, 32, '#D9A91A', { sw: 3 });
    // small platform for one person
    s += R(150, 104, 100, 10, STEEL, { sw: 3 });
    const wk = worker(200, 104, 0.48, { dir: 1, shirt: '#3D7A5C' }); s += wk.svg;
    s += rails(153, 247, 104, 40, { posts: 3 });
    s += R(222, 70, 20, 14, YEL, { sw: 2.5, rx: 2 }) + Ci(232, 77, 2.8, RED, 1.5);
    return s; } },
  'mewp-mast-sp': { title: 'Self-propelled vertical mast lift', draw() {
    let s = bg(400, 300, { ground: 262 });
    s += R(130, 214, 140, 32, STEEL_L, { sw: 3, rx: 5 }) + R(136, 220, 40, 14, '#3A4652', { sw: 2 }) + tire(156, 248, 12) + tire(244, 248, 12);
    s += R(184, 118, 32, 96, YEL, { sw: 3 }) + R(188, 70, 24, 52, '#E8B820', { sw: 3 });
    s += R(140, 96, 120, 10, STEEL, { sw: 3 });
    const wk = worker(196, 96, 0.48, { dir: 1, shirt: '#5E7FA3' }); s += wk.svg;
    s += rails(143, 257, 96, 42, { posts: 3 });
    s += R(226, 62, 22, 15, YEL, { sw: 2.5, rx: 2 }) + Ci(237, 69.5, 3, RED, 1.5);
    return s; } },
  'mewp-boom-tele': { title: 'Telescopic boom lift', draw() {
    let s = bg(400, 300, { ground: 262, groundFill: '#B5A88C' });
    s += beam(120, 196, 255, 92, 22, '#E8B820') + beam(230, 111, 306, 52, 16, YEL);
    s += R(60, 206, 150, 28, ORANGE, { sw: 3, rx: 4 }) + tire(82, 238, 22, true) + tire(188, 238, 22, true);
    s += R(80, 176, 90, 32, ORANGE, { sw: 3, rx: 4 }) + R(64, 180, 22, 26, STEEL, { sw: 3 }) /* counterweight */ + R(150, 188, 18, 14, YEL, { sw: 2, rx: 2 }) /* ground controls */;
    s += Ci(122, 194, 6, HUB, 2.5);
    s += beam(306, 52, 318, 62, 10, STEEL) + basket(332, 84, 64, 40, { worker: true, ws: 0.42 });
    return s; } },
  'mewp-boom-artic': { title: 'Articulating boom lift', draw() {
    let s = bg(400, 300, { ground: 262, groundFill: '#B5A88C' });
    s += beam(126, 190, 170, 108, 18, YEL) + R(160, 96, 22, 24, '#E8B820', { sw: 3 }) + beam(176, 104, 290, 78, 16, YEL) + beam(290, 78, 312, 96, 10, STEEL);
    s += R(56, 206, 150, 28, ORANGE, { sw: 3, rx: 4 }) + tire(80, 238, 22, true) + tire(184, 238, 22, true);
    s += R(76, 174, 92, 34, ORANGE, { sw: 3, rx: 4 }) + R(60, 178, 22, 28, STEEL, { sw: 3 }) + R(146, 186, 18, 14, YEL, { sw: 2, rx: 2 });
    s += Ci(128, 190, 6, HUB, 2.5);
    s += basket(326, 122, 64, 40, { worker: true, ws: 0.42 });
    return s; } },
  'mewp-boom-trailer': { title: 'Trailer-mounted boom lift on outriggers', draw() {
    let s = bg(400, 300, { ground: 262, groundFill: '#B5A88C' });
    s += beam(170, 178, 222, 108, 14, YEL) + beam(222, 108, 318, 72, 12, YEL);
    s += R(90, 196, 170, 18, STEEL_L, { sw: 3, rx: 3 }) + P('M90 205 L40 214', 'none', 5) + Ci(36, 215, 6, STEEL, 2.5); // tongue + hitch
    s += tire(175, 226, 16);
    // four outriggers (two shown) on pads
    s += P('M100 204 L74 250', 'none', 7) + R(58, 248, 34, 8, C.wood, { sw: 2.5 }) + P('M250 204 L278 250', 'none', 7) + R(262, 248, 34, 8, C.wood, { sw: 2.5 });
    s += R(150, 172, 46, 26, YEL, { sw: 3, rx: 3 }) + Ci(172, 176, 5, HUB, 2);
    s += basket(332, 102, 56, 36, { worker: true, ws: 0.4 });
    return s; } },
  'mewp-boom-truck': { title: 'Truck-mounted boom lift (bucket truck)', draw() {
    let s = bg(400, 300, { ground: 262 });
    // truck
    s += R(40, 190, 250, 36, '#F4F6F7', { sw: 3, rx: 4 }) + P('M290 226 L290 176 L330 176 L350 202 L352 226 Z', '#F4F6F7') + P('M298 184 L326 184 L340 202 L298 202 Z', C.glass, 2.5);
    s += tire(84, 232, 18) + tire(310, 232, 18);
    s += R(36, 222, 26, 24, STEEL, { sw: 2.5 }) + R(26, 246, 44, 8, C.wood, { sw: 2.5 }); // outrigger on pad
    // boom on bed
    s += R(120, 166, 40, 26, YEL, { sw: 3, rx: 3 }) + beam(140, 172, 230, 96, 16, YEL) + beam(230, 96, 150, 48, 12, '#E8B820');
    s += basket(126, 74, 48, 36, { worker: true, ws: 0.38, controls: true });
    return s; } }
};

/* ----------------------------- M2 diagrams (1200×700) ----------------------------- */
function boomDiagram() {
  let s = bg(1200, 700, { ground: 590, groundFill: C.concL, rx: 0, sky: '#EAF1F7' });
  // tires
  // chassis
  s += R(150, 470, 520, 70, ORANGE, { sw: 4, rx: 8 });
  s += tire(235, 560, 58, true) + tire(585, 560, 58, true);
  // turntable
  s += R(220, 380, 330, 92, ORANGE, { sw: 4, rx: 8 }) + R(176, 392, 60, 72, STEEL, { sw: 4, rx: 4 }); // counterweight
  // ground control box
  s += R(470, 410, 60, 46, YEL, { sw: 3.5, rx: 4 }) + Ci(487, 428, 7, RED, 2) + R(500, 422, 20, 6, INK, { sw: 1 }) + R(500, 436, 20, 6, INK, { sw: 1 });
  // lower boom + riser + upper boom
  s += Ci(400, 392, 14, HUB, 3);
  s += beam(400, 392, 520, 200, 44, YEL) + R(500, 170, 56, 60, '#E8B820', { sw: 4, rx: 4 });
  s += beam(530, 196, 900, 140, 40, YEL);
  s += beam(900, 140, 960, 190, 24, STEEL) + Ci(900, 140, 10, HUB, 3) + Ci(960, 190, 8, HUB, 3); // jib
  // platform
  const cx = 1035, by = 300;
  s += R(cx - 95, by, 190, 18, STEEL, { sw: 4 });
  const wk = worker(cx - 22, by, 0.95, { harness: true, dir: -1, shirt: '#5E7FA3' }); s += wk.svg;
  // anchor point on platform floor (left), lanyard
  s += `<path d="M${n(wk.dring[0])} ${n(wk.dring[1])} Q${cx - 70} ${n(wk.dring[1] + 10)} ${cx - 74} ${by - 50}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${n(wk.dring[0])} ${n(wk.dring[1])} Q${cx - 70} ${n(wk.dring[1] + 10)} ${cx - 74} ${by - 50}" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round"/>`;
  s += R(cx - 95, by - 55, 190, 55, '#6E7F90', { sw: 4 });
  for (let i = 1; i < 8; i++) s += Ln(cx - 95 + 190 * i / 8, by - 51, cx - 95 + 190 * i / 8, by - 4, '#8797A7', 2.5);
  s += Ln(cx - 95, by - 110, cx + 95, by - 110, INK, 11) + Ln(cx - 95, by - 110, cx + 95, by - 110, '#5E6E7E', 6);
  s += Ln(cx - 95, by, cx - 95, by - 110, INK, 11) + Ln(cx - 95, by, cx - 95, by - 110, '#5E6E7E', 6) + Ln(cx + 95, by, cx + 95, by - 110, INK, 11) + Ln(cx + 95, by, cx + 95, by - 110, '#5E6E7E', 6);
  // anchor ring (visible on the front panel, lower left)
  s += Ci(cx - 74, by - 46, 9, '#E0E4E8', 4) + Ci(cx - 74, by - 46, 4, INK, 1);
  // platform control box
  s += R(cx + 22, by - 98, 56, 42, YEL, { sw: 3.5, rx: 4 }) + Ci(cx + 38, by - 80, 7, RED, 2) + R(cx + 52, by - 90, 16, 26, INK, { sw: 1, rx: 3 });
  return doc(1200, 700, 'Articulating boom lift diagram, parts unlabeled', s);
}
function scissorDiagram() {
  let s = bg(1200, 700, { ground: 600, groundFill: C.concL, rx: 0, sky: '#EAF1F7' });
  const x1 = 300, x2 = 860, cy = 480, deckY = 230;
  // pothole protection bars (deployed, under chassis)
  s += P('M330 546 L830 546 L812 572 L348 572 Z', '#8C959D', 3.5) + Ln(360, 559, 800, 559, '#6A737B', 3);
  // chassis
  s += R(x1, cy, x2 - x1, 70, STEEL_L, { sw: 4, rx: 6 });
  s += tire(380, 566, 34) + tire(780, 566, 34);
  // ground controls / emergency lowering box on chassis side
  s += R(540, 492, 80, 46, YEL, { sw: 3.5, rx: 4 }) + Ci(560, 515, 9, RED, 2) + R(580, 504, 28, 8, INK, { sw: 1 }) + R(580, 518, 28, 8, INK, { sw: 1 });
  // tilt alarm: beacon + horn on chassis
  s += R(800, 458, 26, 24, STEEL, { sw: 3 }) + P('M802 458 Q813 430 824 458 Z', ORANGE, 3);
  // scissor stack
  const mid = 580, half = 200, lv = 3, sh = (cy - deckY - 20) / lv;
  for (let i = 0; i < lv; i++) { const yb = cy - i * sh, yt = yb - sh; s += beam(mid - half, yb, mid + half, yt, 22, YEL) + beam(mid + half, yb, mid - half, yt, 22, YEL) + Ci(mid, (yb + yt) / 2, 9, HUB, 3); }
  // deck + extension deck (slid out to the right)
  s += R(270, deckY - 22, 620, 24, STEEL, { sw: 4 });
  s += R(890, deckY - 18, 170, 18, '#6A7C8E', { sw: 4 });
  // guardrails on main deck and extension
  s += rails(276, 884, deckY - 22, 120, { posts: 5 });
  s += rails(896, 1054, deckY - 18, 116, { posts: 3 });
  // entry gate (left end): swing gate drawn as a hinged section with latch
  s += R(276, deckY - 140, 14, 118, ORANGE, { sw: 3 }) + R(286, deckY - 136, 60, 10, ORANGE, { sw: 3 }) + R(286, deckY - 80, 60, 10, ORANGE, { sw: 3 });
  // workers
  const w1 = worker(520, deckY - 22, 0.9, { dir: 1, shirt: '#3D7A5C' }); s += w1.svg;
  s += R(273, deckY - 30, 614, 8, YEL, { sw: 2.5 });
  s += Ln(276, deckY - 82, 884, deckY - 82, INK, 9) + Ln(276, deckY - 82, 884, deckY - 82, '#5E6E7E', 5);
  // platform control box hung on the rail
  s += R(700, deckY - 150, 60, 44, YEL, { sw: 3.5, rx: 4 }) + Ci(716, deckY - 132, 7, RED, 2) + R(730, deckY - 142, 16, 26, INK, { sw: 1, rx: 3 });
  return doc(1200, 700, 'Electric scissor lift diagram, parts unlabeled', s);
}

(async () => {
  const out = {};
  for (const [name, e] of Object.entries(EQUIP)) out[name] = doc(400, 300, e.title, e.draw());
  out['m2-boom-diagram'] = boomDiagram();
  out['m2-scissor-diagram'] = scissorDiagram();
  for (const [name, svg] of Object.entries(out)) fs.writeFileSync(path.join(ART, name + '.svg'), svg);
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 700 } });
  for (const [name, svg] of Object.entries(out)) {
    const big = /^m2-/.test(name);
    await page.setViewportSize(big ? { width: 1200, height: 700 } : { width: 400, height: 300 });
    await page.setContent(`<html><body style="margin:0;background:#fff">${svg}</body></html>`);
    await page.screenshot({ path: path.join(PREV, name + '.png') });
  }
  await browser.close();
  console.log('wrote', Object.keys(out).length, 'svgs; previews in', PREV);
})();
