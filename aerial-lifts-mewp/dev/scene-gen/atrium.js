// Riverside atrium, MEP rough-in from scissor lifts (M6 spot-the-hazard).
//   node aerial-lifts-mewp/dev/scene-gen/atrium.js  → assets/art/scene-atrium.svg + dist/aerial-lifts-mewp/scene-previews/*.png
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, poly, polyNS, line, rect, circ, path: pth, worker, column, svgDoc, r } = L;

const W = 1600, H = 900, S = 0.6;            // worker scale: 90 px ≈ 6 ft → 15 px/ft
const RAIL = 54, MID = 28;                   // guardrail ≈ 43 in, midrail half way
const BOX = {};                              // hazard boxes in px (converted to % at the end)
const box = (id, x, y, w, h) => { BOX[id] = { x, y, w, h }; };

function background() {
  let s = `<rect width="${W}" height="${H}" fill="#E3E9EE"/>`;
  // roof deck + skylight light shaft
  s += rect(-5, -5, W + 10, 40, '#C7CDD2');
  s += polyNS([[700, 30], [900, 30], [1010, 760], [590, 760]], '#FFFFFF', 'opacity=".35"');
  s += rect(700, 8, 200, 24, '#BFE0F4');
  // back wall: three levels, slab edges with glass rails
  [[300, 'L3'], [520, 'L2']].forEach(([y]) => {
    s += rect(-5, y, W + 10, 22, C.concL);
    s += `<rect x="0" y="${y - 46}" width="${W}" height="46" fill="#BFDDF0" opacity=".45"/>`;
    s += line(0, y - 46, W, y - 46, '#8C959D', 4);
    for (let x = 40; x < W; x += 160) s += line(x, y - 46, x, y, '#8C959D', 3);
  });
  // office windows on the back wall
  [[100, 610], [100, 390], [100, 170]].forEach(([y0, yy]) => { for (let x = 60; x < W; x += 220) s += `<rect x="${x}" y="${yy - 0}" width="120" height="80" fill="#C9DCEA" stroke="#9AA6B0" stroke-width="2"/>`; });
  // columns
  [30, 560, 1070, 1575].forEach(x => { s += column(x, 760, 35, 24); });
  // bar joists (top chord, bottom chord, web)
  for (let k = 0; k < 1; k++) {
    s += line(0, 40, W, 40, C.steel, 6) + line(0, 92, W, 92, C.steel, 6);
    let web = 'M0 40';
    for (let x = 0; x <= W; x += 40) web += ` L${x + 20} 92 L${x + 40} 40`;
    s += `<path d="${web}" fill="none" stroke="${C.steelL}" stroke-width="3.5"/>`;
  }
  // big rectangular duct (left half), dropping to a lower run over lift A
  const duct = (x1, y1, x2, h) => rect(x1, y1, x2 - x1, h, '#C9D1D8') + (() => { let t = ''; for (let x = x1 + 30; x < x2; x += 60) t += line(x, y1 + 2, x, y1 + h - 2, '#AEB8C1', 2); return t; })();
  s += duct(-10, 104, 700, 56);
  s += duct(40, 160, 420, 30);                                 // lower drop (the crush point over lift A)
  for (let x = 60; x < 700; x += 120) s += line(x, 92, x, 104, '#59606A', 3);       // duct hangers
  // sprinkler main (red) across the right two thirds, with hangers and drops
  s += `<rect x="380" y="240" width="1230" height="16" rx="8" fill="#C0392B" stroke="${C.ink}" stroke-width="2.5"/>`;
  for (let x = 430; x < W; x += 150) s += line(x, 92, x, 240, '#59606A', 3);
  // cable tray on the right
  s += rect(780, 296, 560, 12, '#9AA4AD');
  for (let x = 800; x < 1340; x += 140) s += line(x, 92, x, 296, '#59606A', 2.5);
  // floor (polished slab, slight perspective lines)
  s += polyNS([[0, 760], [W, 760], [W, H], [0, H]], '#B9C0C6');
  s += line(0, 760, W, 760, C.ink, 3);
  for (let x = -400; x < W + 400; x += 200) s += line(W / 2 + (x - W / 2) * 0.55, 760, x, H, '#A6AEB5', 2);
  s += line(0, 830, W, 830, '#A6AEB5', 2);
  return s;
}

/* Electric slab scissor lift. cx centre, gy ground line (bottom of wheels), py platform deck top.
   opts: gate 'closed'|'open', ctrl 'ok' */
function scissor(cx, gy, py, o = {}) {
  const pw = o.pw || 190, cw = 160;
  let s = '';
  const top = gy - 50, bot = py + 14;
  // scissor stack
  const n = Math.max(1, Math.round((top - bot) / 62)), sh = (top - bot) / n;
  for (let i = 0; i < n; i++) {
    const y1 = bot + i * sh, y2 = y1 + sh;
    s += L.limb([[cx - 62, y1], [cx + 62, y2]], C.yellow, 9) + L.limb([[cx + 62, y1], [cx - 62, y2]], C.yellow, 9);
    s += circ(cx, (y1 + y2) / 2, 5, C.dark);
  }
  // chassis, pothole guard, wheels
  s += rect(cx - cw / 2, top, cw, 36, C.steel);
  s += rect(cx - cw / 2 + 10, top + 6, 40, 12, '#3B4A59');
  s += line(cx - 40, gy - 10, cx + 40, gy - 10, '#59606A', 5);
  s += circ(cx - 54, gy - 15, 15, C.dark) + circ(cx + 54, gy - 15, 15, C.dark);
  s += circ(cx - 54, gy - 15, 5, '#8C959D') + circ(cx + 54, gy - 15, 5, '#8C959D');
  // platform deck
  s += rect(cx - pw / 2, py, pw, 14, C.steel);
  return s;
}
function rails(cx, py, o = {}) {
  const pw = o.pw || 190, x0 = cx - pw / 2, x1 = cx + pw / 2;
  let s = '';
  const posts = [x0 + 5, cx, x1 - 5];
  // toeboard
  s += rect(x0 + 2, py - 8, pw - 4, 8, '#59606A');
  if (o.gate === 'open') {
    // left post gone: gate section swung outward
    s += line(posts[1], py - RAIL, x1 - 5, py - RAIL, C.yellow, 6) + line(posts[1], py - MID, x1 - 5, py - MID, C.yellow, 6);
    s += line(x0 + 40, py - RAIL, posts[1], py - RAIL, C.yellow, 6) + line(x0 + 40, py - MID, posts[1], py - MID, C.yellow, 6);
    s += line(x0 + 40, py, x0 + 40, py - RAIL, C.yellow, 6);
    // swung gate: rotated outward and tied back with a strap
    s += line(x0 + 40, py - RAIL, x0 - 22, py - RAIL - 24, C.yellow, 6) + line(x0 + 40, py - MID, x0 - 22, py - MID - 18, C.yellow, 6) + line(x0 - 22, py - RAIL - 24, x0 - 22, py - MID - 18, C.yellow, 6);
    s += `<path d="M${x0 - 22} ${py - RAIL - 20} q14 -10 30 -4" stroke="#E8492A" stroke-width="3" fill="none"/>`;
    [posts[1], x1 - 5].forEach(x => { s += line(x, py, x, py - RAIL, C.yellow, 6); });
  } else {
    s += line(x0 + 5, py - RAIL, x1 - 5, py - RAIL, C.yellow, 6) + line(x0 + 5, py - MID, x1 - 5, py - MID, C.yellow, 6);
    posts.forEach(x => { s += line(x, py, x, py - RAIL, C.yellow, 6); });
    if (o.gate === 'closed') s += rect(x0 + 2, py - RAIL + 2, 10, RAIL - 4, '#3B4A59');   // latched gate frame at the entry end
  }
  // control box on the top rail
  s += rect(x1 - 46, py - RAIL - 14, 26, 16, C.dark) + circ(x1 - 26, py - RAIL - 6, 3, '#E8492A', 'stroke-width="1"');
  return s;
}
const arrow = (x, y, dir, len = 46, col = C.orange) => {
  const [dx, dy] = { up: [0, -1], left: [-1, 0], right: [1, 0] }[dir];
  const x2 = x + dx * len, y2 = y + dy * len, hx = -dy, hy = dx;
  return `<g opacity=".95">${line(x, y, x2, y2, C.ink, 9)}${line(x, y, x2, y2, col, 5)}<polygon points="${r(x2 + dx * 14)},${r(y2 + dy * 14)} ${r(x2 + hx * 10)},${r(y2 + hy * 10)} ${r(x2 - hx * 10)},${r(y2 - hy * 10)}" fill="${col}" stroke="${C.ink}" stroke-width="2"/></g>`;
};

function cords(x1, x2, y) {
  let s = '';
  s += `<path d="M${x1} ${y} q40 -14 80 0 t80 0 t80 0" fill="none" stroke="${C.ink}" stroke-width="7"/><path d="M${x1} ${y} q40 -14 80 0 t80 0 t80 0" fill="none" stroke="${C.orange}" stroke-width="4"/>`;
  s += `<path d="M${x1 + 20} ${y + 14} q50 10 100 -2 t90 6" fill="none" stroke="${C.ink}" stroke-width="7"/><path d="M${x1 + 20} ${y + 14} q50 10 100 -2 t90 6" fill="none" stroke="${C.yellow}" stroke-width="4"/>`;
  s += rect(x2 - 60, y - 16, 44, 14, C.wood, 'transform="rotate(-8 ' + (x2 - 40) + ' ' + y + ')"');   // scrap block
  s += poly([[x1 + 120, y + 4], [x1 + 150, y - 10], [x1 + 166, y + 6]], '#8C959D');                   // broken CMU
  return s;
}

function cone(x, y, s = 1) {
  return poly([[x - 12 * s, y], [x + 12 * s, y], [x + 4 * s, y - 34 * s], [x - 4 * s, y - 34 * s]], C.orange)
    + `<rect x="${x - 9 * s}" y="${y - 22 * s}" width="${18 * s}" height="${6 * s}" fill="#F7F8F6"/>` + rect(x - 16 * s, y - 4 * s, 32 * s, 6 * s, C.orange);
}

function atrium() {
  let s = background();

  /* A — Dee raising into the lower duct drop (overhead crush), helper reaching into the stack at ground level */
  const A = { cx: 220, gy: 805, py: 292 };
  s += scissor(A.cx, A.gy, A.py);
  const dee = worker(A.cx - 30, A.py, S, { hat: '#3DAA4F', shirt: C.orange, skin: C.skinA, arms: 'reachup' });
  const pal = worker(A.cx + 42, A.py, S, { hat: C.white, shirt: '#5E7FA3', skin: C.skinB, dir: -1 });
  s += dee.svg + pal.svg + rails(A.cx, A.py);
  s += arrow(A.cx + 112, A.py + 40, 'up', 40);
  box('at-overhead-duct', A.cx - 90, 155, 190, 145);
  const gp = worker(A.cx + 130, A.gy, S * 1.05, { dir: -1, arms: 'reach', hat: C.yellow, shirt: '#6A7C8E', skin: C.skinC });
  s += gp.svg;
  box('at-ground-pinch', A.cx + 30, A.gy - 110, 140, 112);

  /* B — standing on the midrail to reach the sprinkler main; long pipe overhanging to the right */
  const B = { cx: 540, gy: 815, py: 392 };
  s += scissor(B.cx, B.gy, B.py);
  // pipe stick (overhang) lying on the rails, running far past the right end
  s += `<rect x="${B.cx - 60}" y="${B.py - RAIL - 10}" width="330" height="10" rx="4" fill="#8C959D" stroke="${C.ink}" stroke-width="2" transform="rotate(-3 ${B.cx} ${B.py - RAIL})"/>`;
  s += rails(B.cx, B.py);
  const climber = worker(B.cx - 40, B.py - MID, S, { arms: 'reachup', shirt: '#2E6F73', skin: C.skinD });
  s += climber.svg;
  box('at-climb-rails', B.cx - 85, 230, 100, 170);
  box('at-overhang-load', B.cx + 100, B.py - RAIL - 50, 150, 80);

  /* C — stepladder on the platform; gate tied open */
  const C2 = { cx: 860, gy: 800, py: 452 };
  s += scissor(C2.cx, C2.gy, C2.py);
  // stepladder
  s += line(C2.cx + 10, C2.py, C2.cx + 30, C2.py - 72, C.orange, 6) + line(C2.cx + 52, C2.py, C2.cx + 34, C2.py - 72, C.orange, 6);
  for (let k = 1; k < 4; k++) s += line(C2.cx + 10 + k * 5, C2.py - k * 18, C2.cx + 52 - k * 4.5, C2.py - k * 18, C.orange, 4);
  const lad = worker(C2.cx + 30, C2.py - 58, S, { arms: 'reachup', shirt: '#A23F35', skin: C.skinA, dir: -1 });
  s += lad.svg + rails(C2.cx, C2.py, { gate: 'open' });
  box('at-ladder-on-platform', C2.cx - 12, 300, 110, 160);
  box('at-gate-open', C2.cx - 125, C2.py - 90, 100, 98);

  /* D — driving elevated, over cords and debris, toward the open floor pit */
  const D = { cx: 1200, gy: 840, py: 590 };
  s += cords(D.cx - 130, D.cx + 120, D.gy - 4);
  s += scissor(D.cx, D.gy, D.py);
  const drv = worker(D.cx + 20, D.py, S, { shirt: '#5C6E80', skin: C.skinB, dir: -1, arms: 'hold' });
  s += drv.svg + rails(D.cx, D.py);
  s += arrow(D.cx - 110, D.py - 20, 'left', 50);
  box('at-drive-debris', D.cx - 140, D.gy - 56, 280, 74);
  // open floor pit (sump / slab step-down) in the foreground, no cover, a toppled cone
  s += poly([[960, 852], [1070, 852], [1056, 896], [946, 896]], '#1E262E') + polyNS([[968, 856], [1062, 856], [1054, 872], [962, 872]], '#3C4855');
  s += `<g transform="rotate(-70 1090 880)">${cone(1090, 880, 0.8)}</g>`;
  box('at-floor-opening', 935, 840, 150, 60);

  /* E — stowed lift traveling with the gate latched, guided by a spotter with cones (decoys) */
  const E = { cx: 1440, gy: 812, py: 700 };
  s += scissor(E.cx, E.gy, E.py, { pw: 170 });
  const e1 = worker(E.cx - 20, E.py, S, { shirt: '#3D5878', skin: C.skinC });
  s += e1.svg + rails(E.cx, E.py, { pw: 170, gate: 'closed' });
  box('at-gate-closed-ok', E.cx - 92, E.py - 150, 175, 162);
  const sp = worker(1555, 880, S * 1.05, { dir: -1, arms: 'point', hat: C.white, shirt: '#2B3A4A', skin: C.skinD });
  s += sp.svg + cone(1500, 890, 0.8) + cone(1340, 885, 0.8);
  box('at-spotter-ok', 1510, 760, 88, 135);

  return svgDoc(W, H, '', s, 'Riverside atrium: scissor lifts under ductwork, sprinkler main and joists');
}

if (require.main === module) {
  const ROOT = path.resolve(__dirname, '..', '..');
  const svg = atrium();
  fs.writeFileSync(path.join(ROOT, 'assets', 'art', 'scene-atrium.svg'), svg);
  const pct = {};
  Object.entries(BOX).forEach(([k, b]) => { pct[k] = { x: +(b.x / W * 100).toFixed(1), y: +(b.y / H * 100).toFixed(1), w: +(b.w / W * 100).toFixed(1), h: +(b.h / H * 100).toFixed(1) }; });
  fs.writeFileSync(path.join(__dirname, 'atrium-boxes.json'), JSON.stringify(pct, null, 1));
  const OUT = path.resolve(ROOT, '..', 'dist', 'aerial-lifts-mewp', 'scene-previews'); fs.mkdirSync(OUT, { recursive: true });
  (async () => {
    const { chromium } = require('playwright');
    const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
    const tmp = path.join(OUT, '_a.html');
    fs.writeFileSync(tmp, `<html><body style="margin:0">${svg}</body></html>`); await p.goto('file://' + tmp);
    await p.screenshot({ path: path.join(OUT, 'scene-atrium.png') });
    const boxes = Object.entries(pct).map(([k, h]) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px solid ${/ok$/.test(k) ? '#0a0' : 'red'}"><span style="background:${/ok$/.test(k) ? '#0a0' : 'red'};color:#fff;font:12px Arial">${k}</span></div>`).join('');
    fs.writeFileSync(tmp, `<html><body style="margin:0"><div style="position:relative;width:${W}px;height:${H}px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`); await p.goto('file://' + tmp);
    await p.screenshot({ path: path.join(OUT, 'scene-atrium-debug.png') });
    await b.close(); console.log('scene-atrium built', (svg.length / 1024).toFixed(1) + ' KB');
  })();
}
module.exports = { atrium, BOX };
