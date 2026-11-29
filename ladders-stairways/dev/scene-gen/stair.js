// Riverside Stair 2, 6:40 a.m. — steel pan stair between Level 2 and Level 3 (side cutaway from the open side).
// Flight A (lower): pans NOT filled, no stairrail, handrail brackets only; Dee carrying studs up it.
// Mid landing: guardrail. Flight B (upper): pans fitted with wood (OK), stairrail with midrail (OK), studs + cord stored on treads.
// Level 3 landing: door opens straight onto the top step; open front edge with no guardrail.
'use strict';
const { C, poly, polyNS, line, rect, worker, svgDoc, r } = require('../../../tools/scene-gen/lib.js');
const W = 1600, H = 900;
const L2 = 850, L3 = 330;          // floor surfaces (y)
const N = 8;                        // risers per flight drawn (illustrative: fewer, larger steps so the pans read)
const RISE = (L2 - L3) / (2 * N);
const TREAD = 52;
const FT = 37;                      // px per foot (14 ft = 520 px)
const AX = 110;                     // flight A first riser x
const LAND_Y = L2 - N * RISE;      // mid landing surface (590)
const LAND_X0 = AX + N * TREAD;    // 518
const LAND_X1 = LAND_X0 + 150;      // 668
const BX = LAND_X1;                 // flight B first riser x
const TOP_X = BX + N * TREAD;      // 1076, Level 3 landing starts
const DX = 22, DY = -20;            // oblique depth offset (far edge of a tread)

// nosing point of step i (1-based) on a flight starting at x0 from floor y0
const nose = (x0, y0, i) => [x0 + (i - 1) * TREAD, y0 - i * RISE];

function shaftWalls() {
  let s = `<rect width="${W}" height="${H}" fill="#D9DEE2"/>`;
  // Level 4 slab underside (ceiling)
  s += rect(-5, -5, W + 10, 40, C.concD) + rect(-5, 35, W + 10, 14, C.steel);
  // gypsum shaft wall panels (back wall)
  for (let x = 0; x < W; x += 120) s += line(x, 49, x, L2, '#C9CFD4', 2);
  // Level 3 slab over flight A (left) and Level 3 landing slab (right)
  s += rect(-5, L3, 545, 32, C.concL) + line(-5, L3 + 32, 540, L3 + 32, C.ink, 2);
  s += `<rect x="-5" y="${L3 + 32}" width="545" height="10" fill="${C.steel}"/>`;
  // shaft void under the Level 3 landing: open to Level 2 below
  s += polyNS([[TOP_X, L3 + 34], [W, L3 + 34], [W, L2], [TOP_X + 40, L2]], '#AEB7BF');
  for (let x = TOP_X + 80; x < W; x += 120) s += line(x, L3 + 40, x, L2, '#B3BBC2', 2);
  // Level 2 floor slab
  s += polyNS([[0, L2], [W, L2], [W, H], [0, H]], C.concL) + line(0, L2, W, L2, C.ink, 3);
  for (let i = 1; i < 4; i++) s += line(0, L2 + i * 13, W, L2 + i * 13, '#AEB5BB', 1.4);
  // pallet of studs on Level 2 under the upper landing (scale cue)
  s += rect(1300, L2 - 26, 200, 26, C.wood) + rect(1300, L2 - 60, 200, 34, '#C9CED3');
  for (let x = 1305; x < 1500; x += 16) s += line(x, L2 - 58, x, L2 - 28, '#9AA3AB', 1.5);
  return s;
}

/* One steel pan step. kind: 'empty' (unfilled pan) | 'wood' (wood fitted to the top edge) */
function panStep(x, y, kind) {
  let s = '';
  // tread top surface (oblique)
  const top = [[x, y], [x + TREAD, y], [x + TREAD + DX, y + DY], [x + DX, y + DY]];
  if (kind === 'wood') {
    s += poly(top, C.wood) + line(x + 6, y - 4, x + TREAD + 4, y - 4, C.woodD, 1.2) + line(x + 9, y - 9, x + TREAD + 8, y - 9, C.woodD, 1.2);
  } else {
    // empty pan: steel rim with a dark hollow tray inside
    s += poly(top, '#A3ABB2');
    s += polyNS([[x + 4, y - 2], [x + TREAD - 3, y - 2], [x + TREAD + DX - 5, y + DY + 3], [x + DX + 3, y + DY + 3]], '#1E262E');
    s += polyNS([[x + 4, y - 2], [x + TREAD - 3, y - 2], [x + TREAD - 1, y - 6], [x + 6, y - 6]], '#4A5560');
  }
  // riser plate (steel) under the nosing, from this tread down to the previous level
  s += rect(x - 3, y, 6, RISE, C.steel);
  // pan lip / nosing
  s += line(x - 3, y, x + TREAD, y, C.ink, 3);
  return s;
}

function stringer(x0, y0, x1, y1) {
  // front channel stringer under a flight, parallel to the nosing line
  const t = 30, o = RISE + 2;
  return poly([[x0 - 4, y0 + o], [x1 + 4, y1 + o], [x1 + 4, y1 + o + t], [x0 - 4, y0 + o + t]], C.steel)
    + line(x0, y0 + o + 9, x1, y1 + o + 9, C.steelL, 3);
}

function flight(x0, y0, kind) {
  let s = '';
  for (let i = 1; i <= N; i++) {
    const [x, y] = nose(x0, y0, i);
    if (i < N) s += panStep(x, y, kind);
  }
  // last riser up to the landing
  const [xl, yl] = nose(x0, y0, N);
  s += rect(xl - 3, yl, 6, RISE, C.steel);
  s += stringer(x0, y0, xl, yl);
  return s;
}

// railing helpers: a sloped rail parallel to the nosing line, offset 'h' px above
const railLine = (a, b, h, color, w = 6) =>
  `<path d="M${r(a[0])} ${r(a[1] - h)} L${r(b[0])} ${r(b[1] - h)}" stroke="${C.ink}" stroke-width="${w + 3}" stroke-linecap="round"/>` +
  `<path d="M${r(a[0])} ${r(a[1] - h)} L${r(b[0])} ${r(b[1] - h)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const pipePost = (x, yBase, h) => `<rect x="${r(x - 4)}" y="${r(yBase - h)}" width="8" height="${r(h)}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>`;
const stub = (x, yBase) => `<rect x="${r(x - 5)}" y="${r(yBase - 16)}" width="10" height="16" fill="#8C959D" stroke="${C.ink}" stroke-width="2"/>` +
  `<circle cx="${r(x)}" cy="${r(yBase - 10)}" r="2.2" fill="${C.ink}"/>`;
const bracket = (x, y) => `<path d="M${r(x)} ${r(y + 14)} L${r(x)} ${r(y)} L${r(x + 10)} ${r(y)}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M${r(x)} ${r(y + 14)} L${r(x)} ${r(y)} L${r(x + 10)} ${r(y)}" fill="none" stroke="#9AA3AB" stroke-width="2.5" stroke-linecap="round"/>` +
  `<rect x="${r(x - 7)}" y="${r(y + 12)}" width="14" height="8" rx="2" fill="#9AA3AB" stroke="${C.ink}" stroke-width="1.5"/>`;

function stairScene() {
  let s = shaftWalls();
  const A1 = nose(AX, L2, 1), A12 = nose(AX, L2, N);
  const B1 = nose(BX, LAND_Y, 1), B12 = nose(BX, LAND_Y, N);

  // ---- wall-side handrails (on the back wall, follow the far tread edge) ----
  // Flight A: brackets only, no handrail (hazard: handrail-missing)
  [1, 3].forEach(i => { const [x, y] = nose(AX, L2, i); s += bracket(x + 16 + DX, y + DY - 104); });
  // Flight B: wall handrail present
  {
    const a = [B1[0] + DX, B1[1] + DY], b = [B12[0] + DX + 20, B12[1] + DY];
    s += railLine(a, b, 104, '#6A7C8E', 5);
    [2, 5, 7].forEach(i => { const [x, y] = nose(BX, LAND_Y, i); s += bracket(x + 16 + DX, y + DY - 104); });
  }

  // ---- flights ----
  s += flight(AX, L2, 'empty');
  s += flight(BX, LAND_Y, 'wood');
  s += polyNS([[0, L2 + 1.5], [W, L2 + 1.5], [W, H], [0, H]], C.concL);
  for (let i = 1; i < 4; i++) s += line(0, L2 + i * 13, W, L2 + i * 13, '#AEB5BB', 1.4);

  // mid landing (steel pan landing, filled with wood like flight B) + hanger column
  s += rect(LAND_X0 - 3, LAND_Y, LAND_X1 - LAND_X0 + 3, 26, C.steel);
  s += poly([[LAND_X0, LAND_Y], [LAND_X1, LAND_Y], [LAND_X1 + DX, LAND_Y + DY], [LAND_X0 + DX, LAND_Y + DY]], C.wood);
  s += rect(LAND_X1 - 18, LAND_Y + 26, 14, L2 - LAND_Y - 26, C.steel);
  s += rect(LAND_X0 + 8, LAND_Y + 26, 14, L2 - LAND_Y - 26 + 0, '#5A6B7C');
  // mid landing guardrail (front): 42 in top rail + midrail, posts
  {
    const gy = LAND_Y, h = 42 / 12 * FT;
    [LAND_X0 + 70, LAND_X1 - 6].forEach(x => { s += pipePost(x, gy + 4, h + 4); });
    s += railLine([LAND_X0 + 70, gy], [LAND_X1 - 6, gy], h, C.yellow) + railLine([LAND_X0 + 70, gy], [LAND_X1 - 6, gy], h / 2, C.yellow, 5);
  }
  // stairrail sections pulled off flight A, leaning against the mid landing back wall
  s += `<g transform="rotate(-8 ${LAND_X0 + 30} ${LAND_Y})">` +
    rect(LAND_X0 + 22, LAND_Y - 120, 8, 118, C.yellow) + rect(LAND_X0 + 46, LAND_Y - 112, 8, 110, C.yellow) +
    rect(LAND_X0 + 16, LAND_Y - 100, 46, 7, C.yellow) + rect(LAND_X0 + 16, LAND_Y - 50, 46, 7, C.yellow) + `</g>`;

  // ---- flight A open side: no stairrail, only empty post sockets on the stringer ----
  [6, 8].forEach(i => { const [x, y] = nose(AX, L2, i); s += stub(x + 20, y + 4); });

  // ---- flight B open side: stairrail 36 in with midrail (decoy: stairrail-good) ----
  {
    const h36 = 36 / 12 * FT, a = [B1[0], B1[1]], b = [B12[0] + 8, B12[1]];
    [1, 4, 7, 8].forEach(i => { const [x, y] = nose(BX, LAND_Y, i); s += pipePost(x + 6, y + 6, h36 + 6); });
    s += railLine(a, b, h36, C.yellow) + railLine(a, b, h36 / 2, C.yellow, 5);
  }

  // ---- studs and an extension cord stored on flight B treads (hazard: stair-materials) ----
  {
    const [x4, y4] = nose(BX, LAND_Y, 3), [x7, y7] = nose(BX, LAND_Y, 5);
    // bundle lying along the steps, resting on the nosings
    s += poly([[x4 - 6, y4 - 4], [x7 + 30, y7 - 4], [x7 + 34, y7 - 20], [x4 - 2, y4 - 20]], '#C9CED3');
    s += line(x4, y4 - 12, x7 + 30, y7 - 12, '#9AA3AB', 1.5);
    s += rect(x4 + 30, y4 - 34, 10, 20, C.white);  // banding tag
    // orange cord draped down the steps
    const [x3, y3] = nose(BX, LAND_Y, 2), [x8, y8] = nose(BX, LAND_Y, 6);
    s += `<path d="M${x8 + 20} ${y8 - 2} Q${x8 - 10} ${y8 + 26} ${(x3 + x8) / 2} ${(y3 + y8) / 2 + 10} T${x3 + 6} ${y3 - 2} Q${x3 - 20} ${y3 + 18} ${x3 - 30} ${y3 + 28}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`;
    s += `<path d="M${x8 + 20} ${y8 - 2} Q${x8 - 10} ${y8 + 26} ${(x3 + x8) / 2} ${(y3 + y8) / 2 + 10} T${x3 + 6} ${y3 - 2} Q${x3 - 20} ${y3 + 18} ${x3 - 30} ${y3 + 28}" fill="none" stroke="${C.orange}" stroke-width="5" stroke-linecap="round"/>`;
  }

  // ---- Level 3 landing slab (right) ----
  s += rect(TOP_X - 4, L3, W - TOP_X + 10, 34, C.concL) + `<rect x="${TOP_X - 4}" y="${L3 + 34}" width="${W - TOP_X + 10}" height="10" fill="${C.steel}"/>`;
  s += poly([[TOP_X - 4, L3], [W + 5, L3], [W + 5, L3 + DY], [TOP_X - 4 + DX, L3 + DY]], '#C9D0D5');
  // back wall of Level 3 corridor with the stair door right at the top step
  s += rect(TOP_X - 2, 60, W - TOP_X + 8, L3 + DY - 60, '#E3E6E2');
  for (let x = TOP_X + 120; x < W; x += 120) s += line(x, 60, x, L3 + DY, '#D0D4D0', 2);
  s += rect(TOP_X + 10, 82, 118, L3 + DY - 82, '#3A4652');                 // door opening (dark corridor)
  s += rect(TOP_X + 2, 74, 134, 10, '#8C959D');                              // head
  s += `<text x="${TOP_X + 69}" y="70" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="16" fill="#E8492A">STAIR 2 · L3</text>`;
  // door leaf swung out toward the viewer, over the top step (hinge on the right jamb)
  {
    const hx = TOP_X + 128, top = 84, bot = L3 + DY;
    s += poly([[hx, top], [hx, bot], [TOP_X - 52, bot + 40], [TOP_X - 52, top + 18]], '#C47A3A');
    s += rect(TOP_X - 36, (top + bot) / 2 + 20, 10, 26, '#8C959D');            // lever
    s += polyNS([[TOP_X - 30, top + 40], [hx - 18, top + 30], [hx - 18, top + 80], [TOP_X - 30, top + 92]], '#D08A4A');
  }
  // landing front edge: nothing (hazard: landing-edge-open) — just the slab edge and a dropped stud
  s += line(TOP_X + 150, L3 + 2, W, L3 + 2, C.ink, 3);
  [1250, 1330, 1480, 1560].forEach(x => { s += stub(x, L3 + 4); });
  // a stud dropped right at the edge
  s += poly([[1420, L3 - 6], [1540, L3 - 8], [1541, L3 - 1], [1421, L3 + 1]], '#D3D8DC');
  // electrician walking along the open edge carrying a box (full PPE; nothing between him and the drop)
  s += worker(1395, L3 - 4, 1.4, { dir: 1, hat: C.yellow, shirt: '#3D5878', skin: C.skinD, arms: 'carry', tool: 'box' }).svg;

  // ---- Dee climbing the empty pans with a stud bundle on her shoulder ----
  {
    const [x, y] = nose(AX, L2, 5);
    const d = worker(x + 24, y + DY / 2, 1.45, { dir: 1, hat: '#3DAA4F', shirt: C.orange, skin: C.skinA, arms: 'carry', lean: 8 });
    s += d.svg;
    const hx = d.hand[0], hy = d.hand[1];
    // studs angled along her shoulder
    s += poly([[hx - 120, hy - 2], [hx + 110, hy - 70], [hx + 114, hy - 58], [hx - 116, hy + 10]], '#D3D8DC');
    s += line(hx - 118, hy + 4, hx + 112, hy - 64, '#9AA3AB', 1.5);
  }

  // ---- Tasha at the bottom, clipboard, looking up ----
  s += worker(48, L2, 1.4, { dir: 1, hat: C.white, shirt: '#2B3A4A', skin: C.skinB, sticker: true, arms: 'hold', tool: 'clipboard' }).svg;

  return svgDoc(W, H, '', s, 'Riverside Stair 2, 6:40 a.m.: steel pan stair from Level 2 to Level 3');
}

module.exports = { stair: stairScene, GEO: { L2, L3, RISE, TREAD, AX, BX, TOP_X, LAND_X0, LAND_X1, LAND_Y } };
