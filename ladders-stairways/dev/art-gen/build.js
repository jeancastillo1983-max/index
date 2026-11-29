// Ladders & Stairways — diagrams and equipment art (spec §9).
// node ladders-stairways/dev/art-gen/build.js  → writes SVGs to ladders-stairways/assets/art/
// Reuses the shared flat-illustration helpers (read-only) from tools/scene-gen/lib.js.
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, r, poly, line, rect, circ, worker } = L;
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');
fs.mkdirSync(ART, { recursive: true });

const INK = C.ink, BLUE = '#1F5FAE', FG = '#FFC629', FGD = '#D9A21A', AL = '#C9CED3', ALD = '#9AA3AB', RED = '#D6362B';
const doc = (w, h, title, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">\n${extra}<title>${title}</title>\n<defs>
<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${BLUE}"/></marker>
</defs>\n${body}\n</svg>\n`;
const grid = (w, h) => {
  let s = `<rect width="${w}" height="${h}" fill="#F3F7FB"/>`;
  for (let x = 0; x <= w; x += 25) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#DCE6F0" stroke-width="${x % 100 ? 0.8 : 1.6}"/>`;
  for (let y = 0; y <= h; y += 25) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#DCE6F0" stroke-width="${y % 100 ? 0.8 : 1.6}"/>`;
  return s;
};
// drop-target / marker slot with a leader line to the feature (fx,fy)
const slot = (x, y, fx, fy) => (fx !== undefined ? `<line x1="${r(x)}" y1="${r(y)}" x2="${r(fx)}" y2="${r(fy)}" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="${r(fx)}" cy="${r(fy)}" r="5" fill="${BLUE}"/>` : '')
  + `<circle cx="${r(x)}" cy="${r(y)}" r="20" fill="#FFFFFF" fill-opacity=".92" stroke="${BLUE}" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${r(x)}" cy="${r(y)}" r="5" fill="${BLUE}"/>`;
const dim = (x1, y1, x2, y2) => `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${BLUE}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
const tick = (x1, y1, x2, y2) => `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 4"/>`;
const label = (x, y, t, fs = 30, fill = INK, anchor = 'middle') => `<text x="${r(x)}" y="${r(y)}" text-anchor="${anchor}" font-family="Barlow Condensed, Arial Narrow, Arial, sans-serif" font-weight="800" font-size="${fs}" fill="${fill}">${t}</text>`;

/* A straight ladder from foot (x1,y1) to top (x2,y2): rails width w apart (perpendicular), rungs every `sp` px. */
function ladder(x1, y1, x2, y2, o = {}) {
  const w = o.w || 46, sp = o.sp || 34, rail = o.rail || FG, rw = o.rw || 9, rung = o.rung || ALD;
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, px = -uy, py = ux;
  // side view (o.side) collapses the rails into one visible rail
  const off = o.side ? 0 : w / 2;
  const A = [x1 + px * off, y1 + py * off], B = [x2 + px * off, y2 + py * off];
  const A2 = [x1 - px * off, y1 - py * off], B2 = [x2 - px * off, y2 - py * off];
  let s = '';
  const railSeg = (P, Q) => `<line x1="${r(P[0])}" y1="${r(P[1])}" x2="${r(Q[0])}" y2="${r(Q[1])}" stroke="${INK}" stroke-width="${rw + 5}" stroke-linecap="round"/><line x1="${r(P[0])}" y1="${r(P[1])}" x2="${r(Q[0])}" y2="${r(Q[1])}" stroke="${rail}" stroke-width="${rw}" stroke-linecap="round"/>`;
  if (!o.side) s += railSeg(A2, B2);
  const n = Math.floor((len - 14) / sp);
  for (let i = 1; i <= n; i++) {
    const t = i * sp, cx = x1 + ux * t, cy = y1 + uy * t;
    if (o.side) s += `<circle cx="${r(cx)}" cy="${r(cy)}" r="${rw / 2 + 1}" fill="${rung}" stroke="${INK}" stroke-width="2"/>`;
    else if (!(o.skip && o.skip.includes(i))) s += `<line x1="${r(cx + px * off)}" y1="${r(cy + py * off)}" x2="${r(cx - px * off)}" y2="${r(cy - py * off)}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="${r(cx + px * off)}" y1="${r(cy + py * off)}" x2="${r(cx - px * off)}" y2="${r(cy - py * off)}" stroke="${rung}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  s += railSeg(A, B);
  // slip-resistant feet
  if (o.feet !== false) {
    const foot = (P) => `<rect x="${r(P[0] - 13)}" y="${r(y1 - 6)}" width="26" height="12" rx="4" fill="${C.dark}" stroke="${INK}" stroke-width="2"/>`;
    s += foot(A) + (o.side ? '' : foot(A2));
  }
  return { svg: s, at: t => [x1 + ux * t, y1 + uy * t], len, ux, uy, px, py };
}

/* ======================= m3-ladder-setup.svg (1200×800) ======================= */
function ladderSetup() {
  const W = 1200, H = 800, FLOOR = 700, DECK = 250;
  // Geometry: true 1:4. Foot (FX, FLOOR) → top support at deck edge (EX, DECK).
  const rise = FLOOR - DECK, run = rise / Math.sqrt(15);   // horizontal = 1/4 of working length → run/len = 1/4 → rise = run·√15
  const FX = 420, EX = FX + run, wl = Math.hypot(rise, run);
  const pxft = wl / 14;                                      // working length 14 ft for the drawing
  const ext = 3 * pxft;                                      // 3 ft above the landing, along the rails
  const ux = run / wl, uy = -rise / wl;
  const TOP = [EX + ux * ext, DECK + uy * ext];
  let s = grid(W, H);
  // floor slab
  s += rect(0, FLOOR, W, 100, C.concL) + `<rect x="0" y="${FLOOR}" width="${W}" height="8" fill="${C.concD}"/>`;
  // clear zone around the base (dashed, hatched)
  s += `<rect x="${r(FX - 250)}" y="${FLOOR - 8}" width="${r(run + 360)}" height="26" fill="${C.yellow}" fill-opacity=".35" stroke="${C.orange}" stroke-width="3" stroke-dasharray="12 8"/>`;
  // mezzanine platform: deck + beam + column
  s += rect(EX, DECK, W - EX + 10, 26, C.steel) + rect(EX, DECK + 26, W - EX + 10, 30, C.steelL) + rect(1080, DECK + 56, 34, FLOOR - DECK - 56, C.steel);
  // platform guardrail (42 in) with a self-closing access gate at the ladder
  const RT = DECK - 3.5 * pxft, RM = DECK - 1.75 * pxft;
  for (let x = EX + 70; x <= 1190; x += 110) s += `<rect x="${r(x - 5)}" y="${r(RT)}" width="10" height="${r(DECK - RT)}" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<rect x="${r(EX + 70)}" y="${r(RT - 4)}" width="${r(1200 - EX - 70)}" height="10" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<rect x="${r(EX + 70)}" y="${r(RM - 4)}" width="${r(1200 - EX - 70)}" height="9" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`;
  // toeboard
  s += `<rect x="${r(EX + 70)}" y="${DECK - 12}" width="${r(1200 - EX - 70)}" height="12" fill="${C.wood}" stroke="${INK}" stroke-width="2"/>`;
  // ladder (fiberglass, side elevation, both rails drawn slightly apart for readability)
  const lad = ladder(FX, FLOOR, TOP[0], TOP[1], { w: 16, sp: pxft * 1, rail: FG, rw: 11 });
  s += lad.svg;
  // tie-off strap from the ladder rail (just above the landing) to the first guardrail post
  const tieL = [EX + ux * pxft * 1.2, DECK + uy * pxft * 1.2];
  s += `<path d="M${r(tieL[0])} ${r(tieL[1])} Q${r(EX + 40)} ${r(tieL[1] + 18)} ${r(EX + 66)} ${r(tieL[1] + 4)}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${r(tieL[0])} ${r(tieL[1])} Q${r(EX + 40)} ${r(tieL[1] + 18)} ${r(EX + 66)} ${r(tieL[1] + 4)}" fill="none" stroke="${C.orange}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="${r(EX + 58)}" y="${r(tieL[1] - 6)}" width="16" height="16" rx="3" fill="${AL}" stroke="${INK}" stroke-width="2"/>`;
  // angle arc at the foot
  const a0 = Math.atan2(-rise, run);
  s += `<path d="M${FX + 90} ${FLOOR} A90 90 0 0 0 ${r(FX + 90 * Math.cos(a0))} ${r(FLOOR + 90 * Math.sin(a0))}" fill="none" stroke="${BLUE}" stroke-width="3"/>`;
  // 1:4 ratio triangle near the foot (rise 4 : run 1)
  // dimension: base distance (horizontal, under the floor line)
  s += tick(FX, FLOOR + 6, FX, FLOOR + 58) + tick(EX, DECK + 56, EX, FLOOR + 58) + dim(FX, FLOOR + 48, EX, FLOOR + 48);
  // dimension: working length (parallel to the ladder, offset left)
  const pX = -uy * -1, pY = ux * -1; // left-hand perpendicular (points up-left)
  const o = -62;
  const pl = [-uy, ux]; // perpendicular
  const L1 = [FX + pl[0] * o, FLOOR + pl[1] * o], L2 = [EX + pl[0] * o, DECK + pl[1] * o];
  s += tick(FX, FLOOR, L1[0], L1[1]) + tick(EX, DECK, L2[0], L2[1]) + dim(L1[0], L1[1], L2[0], L2[1]);
  // dimension: 3 ft extension above the landing (right of the rails)
  const o2 = -36, E1 = [EX + pl[0] * o2, DECK + pl[1] * o2], E2 = [TOP[0] + pl[0] * o2, TOP[1] + pl[1] * o2];
  s += dim(E1[0], E1[1], E2[0], E2[1]);
  // slots (fixed % positions) with leaders to their features
  const P = (x, y) => [x / 100 * W, y / 100 * H];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  s += slot(...P(30, 92), FX + 8, FLOOR + 48);
  s += slot(...P(46, 48), ...mid(L1, L2));
  s += slot(...P(70, 10), ...mid(E1, E2));
  s += slot(...P(66, 22), EX + 40, tieL[1] + 12);
  s += slot(...P(22, 88), FX - (lad.px * 8), FLOOR);
  s += slot(...P(10, 70), FX - 235, FLOOR + 2);
  const targets = '<!-- targets: t-ratio 30,92; t-length 46,48; t-ext 70,10; t-tie 66,22; t-foot 22,88; t-clear 10,70 (x,y in % of 1200×800) -->\n';
  return doc(W, H, 'Extension ladder set up to a mezzanine landing: base distance, working length, extension above the landing, tie-off, feet and clear zone', s, targets);
}

/* ======================= m2-stair-rails.svg (1200×800) ======================= */
function stairRails() {
  const W = 1200, H = 800, FLOOR = 740, X0 = 300, RIS = 48, TRD = 80, N = 7, PI = 8; // 8 px per inch (riser 6 in, tread 10 in)
  let s = grid(W, H);
  const LAND = FLOOR - RIS * N, XT = X0 + TRD * N; // top landing level and its nosing x
  // wall behind (light)
  s += `<rect x="${X0 - 20}" y="40" width="${XT - X0 + 20}" height="${FLOOR - 40}" fill="#E4E9EE" stroke="${INK}" stroke-width="1.5" opacity=".9"/>`;
  // floor + landing slab
  s += rect(0, FLOOR, W, 60, C.concL) + rect(XT, LAND, W - XT + 10, 30, C.concL) + rect(1120, LAND + 30, 30, FLOOR - LAND - 30, C.steel);
  // steps (profile) + stringer
  let d = `M${X0} ${FLOOR}`;
  for (let k = 0; k < N; k++) { d += ` L${X0 + TRD * k} ${FLOOR - RIS * (k + 1)} L${X0 + TRD * (k + 1)} ${FLOOR - RIS * (k + 1)}`; }
  d += ` L${XT} ${LAND + 30} L${X0 + 40} ${FLOOR} Z`;
  s += `<path d="${d}" fill="${C.concM}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (let k = 0; k < N; k++) s += `<rect x="${X0 + TRD * k - 4}" y="${FLOOR - RIS * (k + 1)}" width="${TRD + 4}" height="7" fill="${C.steel}" stroke="${INK}" stroke-width="1.5"/>`;
  // nosing line (dashed)
  const nose = x => FLOOR - (x - X0) * RIS / TRD; // line through nosings (front edge of each tread = step start)
  // nosings at (X0 + TRD*k, FLOOR - RIS*(k+1)) for k>=0 → line y = FLOOR - RIS - (x - X0)*RIS/TRD
  const ny = x => FLOOR - RIS - (x - X0) * RIS / TRD;
  s += `<line x1="${X0 - 40}" y1="${r(ny(X0 - 40))}" x2="${XT + 10}" y2="${r(ny(XT + 10))}" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="10 6"/>`;
  // handrail on the wall (31 in) with wall brackets — wood color
  const hy = x => ny(x) - 31 * PI;
  for (let x = X0 + 60; x < XT; x += 160) s += line(x, hy(x), x, hy(x) + 26, '#59606A', 5);
  s += `<line x1="${X0 - 10}" y1="${r(hy(X0 - 10))}" x2="${XT + 20}" y2="${r(hy(XT + 20))}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><line x1="${X0 - 10}" y1="${r(hy(X0 - 10))}" x2="${XT + 20}" y2="${r(hy(XT + 20))}" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>`;
  // stairrail on the open side (36 in top rail, midrail at 18 in), posts at nosings — steel, drawn in front
  const sy = x => ny(x) - 36 * PI, my = x => ny(x) - 18 * PI;
  for (let k = 0; k <= N; k += 2) { const x = X0 + TRD * k + 20; s += `<rect x="${x - 6}" y="${r(sy(x))}" width="12" height="${r(ny(x) - sy(x) + RIS * 0.2)}" fill="${C.steel}" stroke="${INK}" stroke-width="2.5"/>`; }
  s += `<line x1="${X0}" y1="${r(sy(X0))}" x2="${XT + 30}" y2="${r(sy(XT + 30))}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><line x1="${X0}" y1="${r(sy(X0))}" x2="${XT + 30}" y2="${r(sy(XT + 30))}" stroke="${C.steelL}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<line x1="${X0}" y1="${r(my(X0))}" x2="${XT + 30}" y2="${r(my(XT + 30))}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="${X0}" y1="${r(my(X0))}" x2="${XT + 30}" y2="${r(my(XT + 30))}" stroke="${C.steelL}" stroke-width="7" stroke-linecap="round"/>`;
  // landing guardrail (42 in top, 21 in mid) + toeboard
  const GT = LAND - 42 * PI, GM = LAND - 21 * PI, gx0 = XT + 40;
  for (let x = gx0; x <= 1180; x += 90) s += `<rect x="${x - 6}" y="${GT}" width="12" height="${LAND - GT}" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<rect x="${gx0 - 6}" y="${GT - 5}" width="${1190 - gx0}" height="12" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/><rect x="${gx0 - 6}" y="${GM - 5}" width="${1190 - gx0}" height="10" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/><rect x="${gx0 - 6}" y="${LAND - 14}" width="${1190 - gx0}" height="14" fill="${C.wood}" stroke="${INK}" stroke-width="2"/>`;
  // dims: stairrail 36 (at x=XT-120), handrail 31 (x=X0+120), landing 42, rise bracket
  const xa = XT - 70; s += dim(xa, ny(xa) - 3, xa, sy(xa) + 6);
  const xb = X0 + 150; s += dim(xb, ny(xb) - 3, xb, hy(xb) + 8);
  s += dim(1150, LAND - 3, 1150, GT + 8);
  // rise bracket: 4 risers (and 30 in) from the floor
  const rx = X0 - 70; s += tick(rx - 20, FLOOR, X0, FLOOR) + tick(rx - 20, FLOOR - 4 * RIS, X0 + TRD * 3, FLOOR - 4 * RIS) + dim(rx, FLOOR - 3, rx, FLOOR - 4 * RIS + 3);
  for (let k = 1; k <= 4; k++) s += `<circle cx="${X0 + TRD * (k - 1) + 22}" cy="${FLOOR - RIS * k + RIS / 2 + 4}" r="12" fill="#FFFFFF" stroke="${BLUE}" stroke-width="2"/>` + label(X0 + TRD * (k - 1) + 22, FLOOR - RIS * k + RIS / 2 + 10, k, 18, BLUE);
  // slots
  const P = (x, y) => [x / 100 * W, y / 100 * H];
  s += slot(...P(30, 50), 410, hy(410));
  s += slot(...P(55, 32), 700, sy(700));
  s += slot(...P(55, 50), 700, my(700));
  s += slot(...P(86, 18), 1100, GT);
  s += slot(...P(42, 72), 540, ny(540));
  s += slot(...P(12, 62), rx, FLOOR - 2 * RIS);
  const targets = '<!-- targets: t-handrail 30,50; t-stairrail 55,32; t-midrail 55,50; t-landing 86,18; t-nosing 42,72; t-rise 12,62 (x,y in % of 1200×800) -->\n';
  return doc(W, H, 'Stair section: wall handrail, stairrail with midrail on the open side, nosing line, landing guardrail, and a four-riser rise bracket', s, targets);
}

/* ======================= riverside-interior.svg (1200×800) ======================= */
function riversideInterior() {
  const W = 1200, H = 800, G = 760, FL = [760, 600, 440, 280], ROOF = 120, BX0 = 150, BX1 = 1110;
  let s = `<rect width="${W}" height="${H}" fill="${C.sky}"/><rect y="${G}" width="${W}" height="${H - G}" fill="${C.ground}"/>`;
  // building cutaway
  s += `<rect x="${BX0}" y="${ROOF}" width="${BX1 - BX0}" height="${G - ROOF}" fill="#EEF1F3" stroke="${INK}" stroke-width="3"/>`;
  // floors (slabs) and roof
  [...FL.slice(1), ROOF].forEach(y => { s += rect(BX0 - 10, y - 8, BX1 - BX0 + 20, 16, C.concL); });
  // columns
  [BX0 + 4, 330, 590, 850, BX1 - 4].forEach(x => { for (let i = 0; i < 4; i++) { const yb = FL[i] - 8, yt = (i < 3 ? FL[i + 1] : ROOF) + 8; s += `<rect x="${x - 9}" y="${yt}" width="18" height="${yb - yt}" fill="${C.steel}" stroke="${INK}" stroke-width="2"/>`; } });
  // drywall partitions on L1–L3 (studs + some board), MEP on L4
  const studs = (x0, x1, yb, yt, boarded) => { let t = ''; for (let x = x0; x <= x1; x += 22) t += `<rect x="${x}" y="${yt}" width="5" height="${yb - yt}" fill="#B8C0C8" stroke="${INK}" stroke-width="1"/>`; if (boarded) t += `<rect x="${x0}" y="${yt}" width="${(x1 - x0) * boarded}" height="${yb - yt}" fill="#F2F0E8" stroke="${INK}" stroke-width="2"/>`; return t; };
  s += studs(620, 820, 752, 608, 0.6) + studs(870, 1080, 752, 608, 1) + studs(620, 820, 592, 448, 0.3) + studs(870, 1080, 592, 448, 0.7) + studs(620, 1080, 432, 288, 0);
  // L4 MEP: ducts and conduit near the ceiling
  s += rect(360, 140, 460, 34, '#C7CDD3') + rect(860, 140, 220, 34, '#C7CDD3');
  for (let i = 0; i < 4; i++) s += line(360, 186 + i * 9, 1080, 186 + i * 9, ['#E07B39', '#3E6EA8', '#7FA36B', '#9AA3AB'][i], 4);
  // Stair 1 (permanent, x 170–300) — zigzag flights with rails each level
  const flight = (x0, x1, yb, yt, pan) => {
    const n = 8, dx = (x1 - x0) / n, dy = (yb - yt) / n; let t = '', d = `M${x0} ${yb}`;
    for (let k = 0; k < n; k++) d += ` l0 ${-dy} l${dx} 0`;
    d += ` L${x1} ${yt + 14} L${x0 + 14} ${yb} Z`;
    t += `<path d="${d}" fill="${pan ? '#7E878F' : C.concM}" stroke="${INK}" stroke-width="2"/>`;
    if (pan) for (let k = 0; k < n; k++) t += `<rect x="${r(x0 + dx * k + 3)}" y="${r(yb - dy * (k + 1) + 2)}" width="${r(dx - 6)}" height="5" fill="#3B4652"/>`;
    return t;
  };
  const flightL = (x0, x1, yb, yt) => { // rises to the left (mirror of flight)
    const n = 8, dx = (x1 - x0) / n, dy = (yb - yt) / n; let d = `M${x1} ${yb}`;
    for (let k = 0; k < n; k++) d += ` l0 ${-dy} l${-dx} 0`;
    d += ` L${x0} ${yt + 14} L${x1 - 14} ${yb} Z`;
    return `<path d="${d}" fill="${C.concM}" stroke="${INK}" stroke-width="2"/>`;
  };
  for (let i = 0; i < 3; i++) {
    const yb = FL[i] - 8, yt = FL[i + 1] - 8, ym = (yb + yt) / 2;
    s += flight(175, 300, yb, ym, false) + flightL(175, 300, ym, yt);
    s += `<rect x="290" y="${ym - 2}" width="22" height="8" fill="${C.concM}" stroke="${INK}" stroke-width="2"/>`;
    s += line(175, yb - 36, 300, ym - 36, C.steelL, 4) + line(300, ym - 36, 175, yt - 36, C.steelL, 4);
  }
  // Stair 2 (pan stairs, x 390–530) — L1→L3, pans unfilled
  for (let i = 0; i < 2; i++) { const yb = FL[i] - 8, yt = FL[i + 1] - 8; s += flight(390, 530, yb, yt, true); }
  // L2 mezzanine (x 690–820, 8 ft up ≈ 91 px) with extension ladder and rail
  const MZ = 600 - 8 - 92;
  s += rect(700, MZ, 130, 14, C.steel) + `<rect x="812" y="${MZ + 14}" width="12" height="${600 - 8 - MZ - 14}" fill="${C.steel}" stroke="${INK}" stroke-width="2"/>`;
  s += line(720, MZ, 720, MZ - 36, C.yellow, 5) + line(826, MZ, 826, MZ - 36, C.yellow, 5) + line(720, MZ - 36, 826, MZ - 36, C.yellow, 5);
  s += ladder(670, 592, 700 + 6, MZ - 32, { w: 8, sp: 14, rw: 5, feet: false }).svg;
  // fixed ladder L4 → roof hatch (x 960) + hatch rail on roof
  s += ladder(960, 272, 960, ROOF - 38, { w: 18, sp: 14, rw: 4, rail: ALD, feet: false }).svg;
  s += `<rect x="940" y="${ROOF - 10}" width="44" height="12" fill="#2E3A46"/>`; // hatch opening
  s += `<path d="M984 ${ROOF - 8} L1022 ${ROOF - 50}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M984 ${ROOF - 8} L1022 ${ROOF - 50}" stroke="#8C959D" stroke-width="5" stroke-linecap="round"/>`;
  s += line(928, ROOF - 8, 928, ROOF - 44, C.yellow, 5) + line(928, ROOF - 44, 994, ROOF - 44, C.yellow, 5) + line(994, ROOF - 44, 994, ROOF - 8, C.yellow, 5);
  // loading dock at ground left (24 in step)
  s += rect(10, G - 26, 140, 26, C.concL) + rect(10, G - 26 - 40, 60, 40, '#D9B77F');
  // small figures, full PPE
  s += worker(700, 752, 0.42, { hat: C.yellow, pose: 'stand', arms: 'reachup', skin: C.skinB }).svg;
  s += worker(470, 592, 0.42, { hat: '#3DAA4F', arms: 'carry', tool: 'box', skin: C.skinA }).svg;
  s += worker(620, 432, 0.42, { hat: C.orange, arms: 'reachup', skin: C.skinA, shirt: '#2E4A73' }).svg;
  // label: level numbers (signage-like small tags at the left edge of each floor)
  ['L1', 'L2', 'L3', 'L4'].forEach((t, i) => { s += `<rect x="${BX1 + 14}" y="${FL[i] - 50}" width="50" height="30" rx="4" fill="${INK}"/>` + label(BX1 + 39, FL[i] - 27, t, 22, '#FFFFFF'); });
  // markers (fixed % positions) — small dots, the labeled block draws its own pins
  return doc(W, H, 'Cutaway of Riverside Medical Office in the interior finish phase: loading dock step, Stair 1, Stair 2 pan stairs, Level 2 mezzanine, Level 4 MEP and the roof hatch with its fixed ladder', s,
    '<!-- markers: loading dock step 8,88; Stair 1 18,45; Stair 2 pan stairs 38,55; Level 2 mezzanine 62,68; Level 4 MEP 55,22; roof hatch & fixed ladder 80,10 -->\n');
}

/* ======================= m1-ladder-types.svg (1200×700) ======================= */
function ladderTypes() {
  const W = 1200, H = 700, F = 600;
  let s = `<rect width="${W}" height="${H}" fill="#EEF2F5"/>` + rect(0, F, W, 100, C.concL) + `<rect y="${F}" width="${W}" height="8" fill="${C.concD}"/>`;
  // A: stepladder (side A-frame): front rail with steps, rear rail, spreader
  {
    const top = [160, 300], fA = [95, F], rA = [235, F];
    s += `<line x1="${rA[0]}" y1="${F}" x2="${top[0] + 8}" y2="${top[1]}" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><line x1="${rA[0]}" y1="${F}" x2="${top[0] + 8}" y2="${top[1]}" stroke="${FGD}" stroke-width="10" stroke-linecap="round"/>`;
    s += `<line x1="${fA[0]}" y1="${F}" x2="${top[0] - 8}" y2="${top[1]}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><line x1="${fA[0]}" y1="${F}" x2="${top[0] - 8}" y2="${top[1]}" stroke="${FG}" stroke-width="12" stroke-linecap="round"/>`;
    for (let k = 1; k <= 4; k++) { const t = k / 5, x = fA[0] + (top[0] - 8 - fA[0]) * t, y = F - (F - top[1]) * t; s += `<rect x="${r(x - 4)}" y="${r(y - 5)}" width="34" height="10" rx="2" fill="${ALD}" stroke="${INK}" stroke-width="2"/>`; }
    s += `<rect x="${top[0] - 34}" y="${top[1] - 16}" width="68" height="18" rx="3" fill="${C.orange}" stroke="${INK}" stroke-width="2.5"/>`;
    s += line(125, F - 150, 200, F - 150, INK, 8) + line(125, F - 150, 200, F - 150, AL, 4);
    s += `<rect x="${fA[0] - 14}" y="${F - 7}" width="28" height="12" rx="3" fill="${C.dark}"/><rect x="${rA[0] - 14}" y="${F - 7}" width="28" height="12" rx="3" fill="${C.dark}"/>`;
  }
  // B: extension ladder against a wall at 1:4 (base + fly section on the same line)
  {
    const wallX = 520; s += rect(wallX, 90, 40, F - 90, C.cmu);
    const rise = 480, run = rise / Math.sqrt(15), fx = wallX - run - 8, len = Math.hypot(rise, run), ux = run / len, uy = -rise / len;
    const P = t => [fx + ux * t, F + uy * t];
    const bT = P(len * 0.72), fB = P(len * 0.3), fT = P(len);
    s += ladder(fx, F, bT[0], bT[1], { w: 44, sp: 32, rail: FG }).svg;
    s += ladder(fB[0] - 10, fB[1], fT[0] - 10, fT[1], { w: 32, sp: 32, rail: '#F0B21A', feet: false }).svg;
  }
  // C: fixed ladder on a wall up to a platform (short climb, no cage)
  {
    s += rect(700, 160, 26, F - 160, C.cmu) + rect(726, 200, 160, 18, C.steel);
    s += ladder(760, F, 760, 160, { w: 46, sp: 34, rail: ALD, rung: '#7D868F', feet: false }).svg;
    for (let y = 250; y < F; y += 150) s += rect(726, y - 5, 18, 10, '#59606A');
    s += line(820, 200, 820, 150, C.yellow, 6) + line(820, 150, 886, 150, C.yellow, 6) + line(886, 150, 886, 200, C.yellow, 6);
  }
  // D: job-made double-cleat ladder (wood, three rails, cleats)
  {
    const x0 = 960, x1 = 1140, top = 190;
    s += rect(900, 180, 300, 22, C.concL);
    for (const x of [x0, (x0 + x1) / 2, x1]) s += `<rect x="${x - 9}" y="${top}" width="18" height="${F - top}" fill="${C.wood}" stroke="${INK}" stroke-width="2.5"/>`;
    for (let y = F - 36; y > top + 10; y -= 34) s += `<rect x="${x0 - 12}" y="${y}" width="${x1 - x0 + 24}" height="12" fill="#D9B07A" stroke="${INK}" stroke-width="2"/>`;
  }
  // letter tags
  [['A', 160], ['B', 420], ['C', 780], ['D', 1050]].forEach(([t, x]) => { s += `<circle cx="${x}" cy="650" r="26" fill="${INK}"/>` + label(x, 662, t, 34, '#FFFFFF'); });
  return doc(W, H, 'Four ladder types side by side: A stepladder, B extension ladder, C fixed ladder, D job-made double-cleat ladder', s);
}

/* ======================= m1-duty-label.svg (800×500) ======================= */
function dutyLabel() {
  const W = 800, H = 500;
  let s = `<rect width="${W}" height="${H}" fill="#EEF2F5"/>`;
  // ladder rail behind the sticker
  s += `<rect x="60" y="0" width="680" height="${H}" fill="${FG}" stroke="${INK}" stroke-width="3"/><rect x="60" y="0" width="680" height="24" fill="${FGD}"/><rect x="60" y="${H - 24}" width="680" height="24" fill="${FGD}"/>`;
  s += `<rect x="110" y="60" width="580" height="380" rx="16" fill="#FFFFFF" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="110" y="60" width="580" height="96" rx="16" fill="${C.orange}" stroke="${INK}" stroke-width="4"/><rect x="112" y="130" width="576" height="26" fill="${C.orange}"/>`;
  s += label(400, 126, 'TYPE IA', 64, '#FFFFFF');
  s += label(400, 210, 'EXTRA HEAVY DUTY', 44, INK);
  s += label(400, 292, '300 LB', 84, INK);
  s += `<line x1="160" y1="316" x2="640" y2="316" stroke="${INK}" stroke-width="2"/>`;
  s += label(400, 350, 'MAX LOAD: YOU + PPE + TOOLS', 26, INK) + label(400, 382, '+ MATERIAL YOU CARRY', 26, INK);
  s += label(400, 420, 'ANSI A14.5', 24, '#59606A');
  return doc(W, H, 'Ladder duty-rating label on a fiberglass rail: Type IA, extra heavy duty, 300 lb', s);
}

/* ======================= m3-stepladder.svg (800×700) ======================= */
// markers (M3): top cap 50,10 · top step 50,24 · spreaders 50,52 · rear cross-bracing 76,50 · feet 30,92
function stepladder() {
  const W = 800, H = 700, F = 650;
  let s = `<rect width="${W}" height="${H}" fill="#EEF2F5"/>` + rect(0, F, W, 50, C.concL);
  const T = 90;
  const at = (A, y) => A[0][0] + (A[1][0] - A[0][0]) * (y - A[0][1]) / (A[1][1] - A[0][1]);
  const fl = [[240, F], [345, T]], fr = [[450, F], [440, T]], r1 = [[475, T], [640, F]], r2 = [[505, T], [760, F]];
  const railLn = (A, color, w = 14) => `<line x1="${A[0][0]}" y1="${A[0][1]}" x2="${A[1][0]}" y2="${A[1][1]}" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="round"/><line x1="${A[0][0]}" y1="${A[0][1]}" x2="${A[1][0]}" y2="${A[1][1]}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  // rear section + cross-bracing (behind)
  s += railLn(r2, FGD, 11) + railLn(r1, FGD, 11);
  const y1 = 290, y2 = 410;
  s += line(at(r1, y1), y1, at(r2, y2), y2, '#7D868F', 6) + line(at(r2, y1), y1, at(r1, y2), y2, '#7D868F', 6);
  s += line(at(r1, y1), y1, at(r2, y1), y1, '#7D868F', 5) + line(at(r1, y2), y2, at(r2, y2), y2, '#7D868F', 5);
  // front section
  s += railLn(fr, FG) + railLn(fl, FG);
  [168, 283, 398, 513].forEach((y, k) => {
    const xl = at(fl, y), xr = at(fr, y), top = k === 0;
    s += `<rect x="${r(xl + 4)}" y="${y - 11}" width="${r(xr - xl - 8)}" height="22" rx="3" fill="${top ? RED : ALD}" stroke="${INK}" stroke-width="2.5"/>`;
    if (top) s += label((xl + xr) / 2, y + 7, 'NOT A STEP', 17, '#FFFFFF');
  });
  // top cap
  s += `<rect x="318" y="${T - 36}" width="212" height="40" rx="6" fill="${RED}" stroke="${INK}" stroke-width="3"/>` + label(424, T - 9, 'DO NOT STAND', 22, '#FFFFFF');
  // near-side spreader, straight and locked (front-left rail → rear rail)
  const ys = 364, sx0 = at(fl, ys), sx1 = at(r1, ys);
  s += `<line x1="${r(sx0)}" y1="${ys}" x2="${r(sx1)}" y2="${ys}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><line x1="${r(sx0)}" y1="${ys}" x2="${r(sx1)}" y2="${ys}" stroke="${AL}" stroke-width="6" stroke-linecap="round"/><circle cx="${r((sx0 + sx1) / 2)}" cy="${ys}" r="8" fill="${C.dark}" stroke="${INK}" stroke-width="2"/>`;
  // slip-resistant feet
  [fl[0], fr[0], r1[1], r2[1]].forEach(([x, y]) => { s += `<rect x="${x - 18}" y="${y - 9}" width="36" height="15" rx="4" fill="${C.dark}" stroke="${INK}" stroke-width="2"/>`; });
  // duty label on the front-left rail
  s += `<g transform="rotate(10.6 ${at(fl, 470)} 470)"><rect x="${r(at(fl, 470) - 10)}" y="440" width="20" height="56" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><rect x="${r(at(fl, 470) - 10)}" y="440" width="20" height="14" fill="${C.orange}" stroke="${INK}" stroke-width="1.5"/></g>`;
  return doc(W, H, 'Open stepladder: top cap marked do not stand, top step marked not a step, spreaders locked, rear cross-bracing, slip-resistant feet', s,
    '<!-- markers: top cap 50,10; top step 50,24; spreaders 50,52; rear cross-bracing 76,50; feet 30,92 -->\n');
}

/* ======================= m4-roof-hatch.svg (1000×800) ======================= */
// markers (M4): fixed ladder mid-climb 50,70 · rails 42 in above roof 50,18 · open hatch with guardrail 75,22 · clear floor at bottom 30,88
function roofHatch() {
  const W = 1000, H = 800, L4 = 720, ROOF = 230, LX = 500, HX0 = 440, HX1 = 600, FT = (L4 - ROOF) / 12;
  let s = `<rect width="${W}" height="${H}" fill="#EEF1F3"/><rect width="${W}" height="${ROOF}" fill="${C.sky}"/>`;
  // roof deck (with the hatch opening) and curb
  s += rect(0, ROOF, HX0 - 24, 30, C.tpo) + rect(HX1 + 24, ROOF, W - HX1, 30, C.tpo);
  s += rect(HX0 - 24, ROOF - 30, 24, 60, C.steelL) + rect(HX1, ROOF - 30, 24, 60, C.steelL);
  // L4 floor (clear zone at the ladder foot)
  s += rect(0, L4, W, 80, C.concL) + `<rect x="230" y="${L4 - 6}" width="360" height="20" fill="${C.yellow}" fill-opacity=".3" stroke="${C.orange}" stroke-width="3" stroke-dasharray="12 8"/>`;
  // wall the ladder is fixed to
  s += rect(LX - 50, ROOF + 30, 26, L4 - ROOF - 30, C.cmu);
  // hatch lid open, hinged on the right curb, with stay arm
  s += poly([[HX1 + 24, ROOF - 30], [HX1 + 36, ROOF - 34], [HX1 + 160, ROOF - 150], [HX1 + 148, ROOF - 156]], '#8C959D');
  s += line(HX1 + 20, ROOF - 30, HX1 + 80, ROOF - 92, INK, 4);
  // hatch guardrail (42 in) on the roof with a gate at the ladder side
  const GT = ROOF - 3.5 * FT, GM = ROOF - 1.75 * FT, g0 = HX0 - 80, g1 = 880;
  [g0, HX1 + 60, g1].forEach(x => { s += `<rect x="${r(x - 6)}" y="${r(GT)}" width="12" height="${r(ROOF - GT)}" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`; });
  s += `<rect x="${r(HX1 + 54)}" y="${r(GT - 5)}" width="${r(g1 - HX1 - 54)}" height="12" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/><rect x="${r(HX1 + 54)}" y="${r(GM - 5)}" width="${r(g1 - HX1 - 54)}" height="10" fill="${C.yellow}" stroke="${INK}" stroke-width="2.5"/>`;
  // self-closing gate between g0 and the ladder
  s += `<rect x="${g0}" y="${r(GT - 5)}" width="${HX0 - g0 - 4}" height="12" fill="${C.orange}" stroke="${INK}" stroke-width="2.5"/><rect x="${g0}" y="${r(GM - 5)}" width="${HX0 - g0 - 4}" height="10" fill="${C.orange}" stroke="${INK}" stroke-width="2.5"/>`;
  // fixed ladder: L4 floor up through the hatch, rails 42 in above the roof
  // side elevation: one visible rail, rungs end-on; 7 in clear behind the rungs to the wall
  for (let y = ROOF + 90; y < L4; y += 170) s += rect(LX - 24, y - 6, 24, 12, '#59606A');
  s += ladder(LX, L4, LX, ROOF - 3.5 * FT, { w: 30, sp: FT, rail: ALD, rung: '#7D868F', rw: 10, feet: false }).svg;
  // worker climbing, facing the ladder, both hands on the rail, feet on a rung — full PPE
  const fy = L4 - 7 * FT;
  s += worker(LX + 14, fy, 0.95, { dir: -1, arms: 'reachup', hat: C.white, sticker: true, skin: C.skinB, shirt: '#2B3A4A' }).svg;
  // dims: 12 ft climb, 42 in extension
  s += tick(LX - 300, L4, LX - 230, L4) + tick(LX - 300, ROOF + 30, LX - 60, ROOF + 30) + dim(LX - 280, L4 - 3, LX - 280, ROOF + 33);
  s += dim(LX + 50, ROOF - 3, LX + 50, ROOF - 3.5 * FT + 3);
  return doc(W, H, 'Fixed ladder from Level 4 up through an open roof hatch: rails extend 42 in above the roof, hatch guarded by a rail with a gate, worker climbing facing the ladder', s,
    '<!-- markers: fixed ladder mid-climb 50,70; rails above roof 50,18; open hatch with guardrail 75,22; clear floor at bottom 30,88 -->\n');
}

/* ======================= equipment cards (400×300) ======================= */
function equipCard(kind) {
  const W = 400, H = 300;
  const mat = { paint: 'wood', 'step-loose-spreader': 'step', corroded: 'al' }[kind] || 'fg';
  let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="18" fill="#E9EEF2"/>`;
  const railC = mat === 'fg' ? FG : mat === 'al' ? AL : mat === 'wood' ? C.wood : FG;
  if (mat === 'step') {
    // stepladder with a spreader hanging loose
    s += `<line x1="110" y1="270" x2="170" y2="40" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><line x1="110" y1="270" x2="170" y2="40" stroke="${FG}" stroke-width="12" stroke-linecap="round"/>`;
    s += `<line x1="290" y1="270" x2="200" y2="40" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><line x1="290" y1="270" x2="200" y2="40" stroke="${FGD}" stroke-width="12" stroke-linecap="round"/>`;
    s += `<rect x="150" y="28" width="70" height="20" rx="4" fill="${C.orange}" stroke="${INK}" stroke-width="2.5"/>`;
    for (let k = 1; k <= 4; k++) { const y = 270 - k * 48, x = 110 + (60 * k * 48 / 230); s += `<rect x="${r(x - 24)}" y="${y - 6}" width="44" height="12" rx="2" fill="${ALD}" stroke="${INK}" stroke-width="2"/>`; }
    // spreader: one arm hinged at rear rail, hanging down, broken rivet at front
    s += `<line x1="243" y1="150" x2="232" y2="216" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="243" y1="150" x2="232" y2="216" stroke="${AL}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<circle cx="141" cy="150" r="7" fill="none" stroke="${RED}" stroke-width="3"/><path d="M135 144 l12 12 M147 144 l-12 12" stroke="${RED}" stroke-width="3"/>`;
    return s;
  }
  // straight ladder section, front view
  const xL = 130, xR = 270, y0 = 20, y1 = 280;
  const rungs = [55, 105, 155, 205, 255];
  const rail = (x, extra = '') => `<rect x="${x - 13}" y="${y0}" width="26" height="${y1 - y0}" rx="3" fill="${railC}" stroke="${INK}" stroke-width="3" ${extra}/>`;
  if (kind === 'bent-rail') {
    s += `<path d="M${xL} ${y0} L${xL} 130 L${xL + 26} 170 L${xL} 210 L${xL} ${y1}" fill="none" stroke="${INK}" stroke-width="31" stroke-linejoin="round"/><path d="M${xL} ${y0} L${xL} 130 L${xL + 26} 170 L${xL} 210 L${xL} ${y1}" fill="none" stroke="${railC}" stroke-width="24" stroke-linejoin="round"/>`;
  } else s += rail(xL);
  s += rail(xR);
  if (mat === 'wood') { s += `<path d="M${xL - 6} 40 q4 40 0 80 M${xR + 4} 60 q-4 50 0 100" stroke="${C.woodD}" stroke-width="2" fill="none"/>`; }
  rungs.forEach((y, i) => {
    if (kind === 'broken-rung' && i === 2) {
      s += `<path d="M${xL + 13} ${y - 6} L${xL + 60} ${y - 6} L${xL + 52} ${y + 2} L${xL + 66} ${y + 8} L${xL + 13} ${y + 6} Z" fill="${ALD}" stroke="${INK}" stroke-width="2.5"/>`;
      s += `<path d="M${xR - 13} ${y - 6} L${xR - 56} ${y + 20} L${xR - 62} ${y + 12} L${xR - 13} ${y + 6} Z" fill="${ALD}" stroke="${INK}" stroke-width="2.5"/>`;
    } else s += `<rect x="${xL + 13}" y="${y - 7}" width="${xR - xL - 26}" height="14" rx="3" fill="${mat === 'wood' ? '#D9B07A' : ALD}" stroke="${INK}" stroke-width="2.5"/>`;
  });
  if (kind === 'paint') {
    s += `<rect x="${xL - 13}" y="${y0}" width="26" height="${y1 - y0}" rx="3" fill="#2F6DB5" stroke="${INK}" stroke-width="3"/><rect x="${xR - 13}" y="${y0}" width="26" height="${y1 - y0}" rx="3" fill="#2F6DB5" stroke="${INK}" stroke-width="3"/>`;
    rungs.forEach(y => { s += `<rect x="${xL + 13}" y="${y - 7}" width="${xR - xL - 26}" height="14" rx="3" fill="#2F6DB5" stroke="${INK}" stroke-width="2.5"/>`; });
    s += `<path d="M${xL - 13} 230 q-10 8 -4 22 M${xR + 13} 90 q10 10 2 24" stroke="#2F6DB5" stroke-width="5" fill="none" stroke-linecap="round"/>`; // drips
  }
  if (kind === 'split-rail') s += `<path d="M${xR - 2} 70 L${xR + 4} 100 L${xR - 3} 130 L${xR + 5} 165 L${xR} 200" fill="none" stroke="${INK}" stroke-width="3.5"/><path d="M${xR + 4} 100 l9 -4 M${xR - 3} 130 l-9 3 M${xR + 5} 165 l8 2" stroke="${C.white}" stroke-width="2"/>`;
  if (kind === 'missing-foot') { s += `<rect x="${xL - 18}" y="${y1 - 12}" width="36" height="16" rx="4" fill="${C.dark}" stroke="${INK}" stroke-width="2"/><rect x="${xR - 13}" y="${y1 - 8}" width="26" height="8" fill="#8C959D" stroke="${INK}" stroke-width="2"/><circle cx="${xR}" cy="${y1 - 30}" r="5" fill="#3B4652"/>`; }
  else s += `<rect x="${xL - 18}" y="${y1 - 12}" width="36" height="16" rx="4" fill="${C.dark}" stroke="${INK}" stroke-width="2"/><rect x="${xR - 18}" y="${y1 - 12}" width="36" height="16" rx="4" fill="${C.dark}" stroke="${INK}" stroke-width="2"/>`;
  // duty label on the left rail (or its torn remains)
  if (kind === 'no-label') s += `<path d="M${xL - 9} 150 l18 0 l-3 10 l4 8 l-6 12 l5 10 l-18 0 z" fill="#F3EFE2" stroke="#9AA3AB" stroke-width="1.5" stroke-dasharray="3 2"/>`;
  else if (kind === 'bent-rail') s += `<rect x="${xR - 10}" y="150" width="20" height="44" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><rect x="${xR - 10}" y="150" width="20" height="12" fill="${C.orange}" stroke="${INK}" stroke-width="1.5"/>`;
  else if (kind !== 'paint') s += `<rect x="${xL - 10}" y="150" width="20" height="44" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.5"/><rect x="${xL - 10}" y="150" width="20" height="12" fill="${C.orange}" stroke="${INK}" stroke-width="1.5"/>`;
  if (kind === 'mud') [[175, 100, 14], [215, 106, 10], [190, 152, 16], [240, 160, 9], [160, 205, 12], [255, 250, 13], [xL, 120, 9], [xR, 200, 11]]
    .forEach(([x, y, rr]) => { s += `<path d="M${x - rr} ${y} q${rr * 0.3} ${-rr} ${rr} ${-rr * 0.8} q${rr * 0.9} ${rr * 0.1} ${rr * 0.9} ${rr * 0.9} q-${rr * 0.2} ${rr} -${rr} ${rr * 0.7} q-${rr} 0 -${rr * 0.9} -${rr * 0.8} z" fill="#F1F0EA" stroke="#9AA3AB" stroke-width="1.5"/>`; });
  if (kind === 'corroded') [[xL, 55], [xR, 105], [xL, 155], [xR, 205], [xL + 30, 105], [xR - 40, 155]]
    .forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="11" fill="#D8E3D0" stroke="#7FA36B" stroke-width="2"/><circle cx="${x + 3}" cy="${y - 2}" r="3" fill="#7FA36B"/><circle cx="${x - 4}" cy="${y + 3}" r="2.5" fill="#9AA3AB"/>`; });
  if (kind === 'good') s += `<path d="M300 40 l14 14 l26 -30" fill="none" stroke="#3DAA4F" stroke-width="0"/>`;
  return s;
}
const EQUIP = {
  good: 'Fiberglass ladder section in good condition: rails straight, rungs tight, feet on, duty label legible',
  'broken-rung': 'Ladder with a broken rung',
  'split-rail': 'Fiberglass ladder with a split side rail',
  'missing-foot': 'Ladder with one slip-resistant foot missing',
  'bent-rail': 'Ladder with a bent side rail',
  'step-loose-spreader': 'Stepladder with a spreader arm broken loose',
  'no-label': 'Ladder with the duty-rating label torn off',
  paint: 'Wood ladder painted with opaque paint',
  mud: 'Ladder with drywall mud on rungs and rails',
  corroded: 'Aluminum ladder with corrosion at the rung joints'
};

/* ======================= m4-talk.svg (1200×700) ======================= */
function talk() {
  const W = 1200, H = 700, F = 640;
  let s = `<rect width="${W}" height="${H}" fill="#EEF1F3"/>` + rect(0, 120, W, F - 120, '#E4E1D6') + rect(0, F, W, 60, C.concL) + `<rect y="${F}" width="${W}" height="8" fill="${C.concD}"/>`;
  // ladder rack on the wall: brackets + three extension ladders lying horizontally
  [150, 520, 890].forEach(x => { s += rect(x, 160, 14, 230, '#59606A'); });
  [190, 260, 330].forEach((y, i) => { s += ladder(120, y, 1080, y, { w: 26, sp: 40, rail: i === 1 ? AL : FG, feet: false }).svg; });
  // tagged-out stepladder leaning beside Tasha with a red DO NOT USE tag
  s += `<line x1="1040" y1="${F}" x2="1080" y2="400" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><line x1="1040" y1="${F}" x2="1080" y2="400" stroke="${FG}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<line x1="1120" y1="${F}" x2="1100" y2="400" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><line x1="1120" y1="${F}" x2="1100" y2="400" stroke="${FGD}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<rect x="1068" y="392" width="46" height="14" rx="3" fill="${C.orange}" stroke="${INK}" stroke-width="2"/>`;
  s += `<line x1="1060" y1="470" x2="1008" y2="501" stroke="${INK}" stroke-width="2"/><rect x="966" y="496" width="84" height="88" rx="5" fill="${RED}" stroke="${INK}" stroke-width="2.5"/>` + label(1008, 532, 'DO NOT', 19, '#FFFFFF') + label(1008, 558, 'USE', 22, '#FFFFFF') + `<circle cx="1008" cy="505" r="4" fill="#EEF1F3" stroke="${INK}" stroke-width="1.5"/>`;
  // crew (all full PPE via worker(): hard hat, vest, glasses, gloves, boots)
  s += worker(250, F, 1.25, { hat: C.white, beard: true, skin: C.skinC, shirt: '#5C6E80', arms: 'stand' }).svg;                        // Ray
  s += worker(410, F, 1.2, { hat: '#3DAA4F', skin: '#C98E62', shirt: C.orange, arms: 'stand' }).svg;                                   // Dee
  s += worker(570, F, 1.25, { hat: C.yellow, skin: C.skinB, shirt: '#4A5B6C', arms: 'stand', dir: 1 }).svg;                            // Nate
  s += worker(720, F, 1.2, { hat: C.orange, skin: C.skinA, shirt: '#2E4A73', arms: 'stand' }).svg;                              // Rosa
  s += worker(870, F, 1.3, { hat: C.white, sticker: true, skin: C.skinB, shirt: '#2B3A4A', arms: 'hold', tool: 'clipboard', dir: -1 }).svg; // Tasha
  return doc(W, H, 'Toolbox talk at the ladder rack: Tasha points to a ladder tagged Do Not Use while Ray, Dee, Nate and Rosa listen, all in full PPE', s);
}

/* ======================= write ======================= */
const out = {
  'm3-ladder-setup.svg': ladderSetup(),
  'm2-stair-rails.svg': stairRails(),
  'riverside-interior.svg': riversideInterior(),
  'm1-ladder-types.svg': ladderTypes(),
  'm1-duty-label.svg': dutyLabel(),
  'm3-stepladder.svg': stepladder(),
  'm4-roof-hatch.svg': roofHatch(),
  'm4-talk.svg': talk()
};
Object.entries(EQUIP).forEach(([k, t]) => {
  const f = k === 'step-loose-spreader' ? 'equip-step-loose-spreader.svg' : `equip-ladder-${k}.svg`;
  out[f] = doc(400, 300, t, equipCard(k));
});
const want = process.argv.slice(2);
Object.entries(out).forEach(([f, svg]) => { if (!want.length || want.some(w => f.includes(w))) { fs.writeFileSync(path.join(ART, f), svg); console.log('wrote', f); } });
