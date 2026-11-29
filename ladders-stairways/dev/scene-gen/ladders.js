// Riverside Level 2 interior, 9:15 a.m. — ladder setups during drywall and MEP rough-in.
// Course-local generator (Ladders & Stairways). Uses the shared flat-style helpers; never edits tools/.
'use strict';
const { C, poly, polyNS, line, rect, circ, worker, svgDoc, r } = require('../../../tools/scene-gen/lib.js');
const W = 1600, H = 900, WALL = 560;           // back wall base line
const FIBER = '#F2B230', FIBER_D = '#C98A12', ALU = '#C9CED3', ALU_D = '#8E979F';
const YEL = C.yellow;

const rail = (a, b, col, w = 7) => `<path d="M${r(a[0])} ${r(a[1])} L${r(b[0])} ${r(b[1])}" stroke="${C.ink}" stroke-width="${w + 4}" stroke-linecap="round"/>`
  + `<path d="M${r(a[0])} ${r(a[1])} L${r(b[0])} ${r(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const at = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const shoe = (p, col) => `<rect x="${r(p[0] - 9)}" y="${r(p[1] - 4)}" width="18" height="7" rx="2" fill="${col}" stroke="${C.ink}" stroke-width="1.8"/>`;

/** Straight/extension ladder in profile. foot → top. Returns { svg, pt(t) } (pt on the near rail). */
function ladderProfile(foot, top, o = {}) {
  const col = o.col || FIBER, dk = o.dark || FIBER_D, dx = o.dx || 11, dy = o.dy || -7;
  const len = Math.hypot(top[0] - foot[0], top[1] - foot[1]);
  const n = Math.max(3, Math.round(len / (o.sp || 22)));
  const back = [foot[0] + dx, foot[1] + dy], backT = [top[0] + dx, top[1] + dy];
  let s = rail(back, backT, dk, 6);
  for (let i = 1; i < n; i++) {
    const t = i / n; const p = at(foot, top, t), q = at(back, backT, t);
    if (o.broken && Math.abs(i - o.broken) < 0.5) {
      // cracked rung: snapped in the middle, one half hanging
      const m = at(p, q, 0.5);
      s += `<path d="M${r(q[0])} ${r(q[1])} L${r(m[0] + 1)} ${r(m[1] - 1)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${r(q[0])} ${r(q[1])} L${r(m[0] + 1)} ${r(m[1] - 1)}" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>`;
      s += `<path d="M${r(p[0])} ${r(p[1])} L${r(p[0] + 3)} ${r(p[1] + 12)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${r(p[0])} ${r(p[1])} L${r(p[0] + 3)} ${r(p[1] + 12)}" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>`;
      s += `<path d="M${r(m[0] - 2)} ${r(m[1] - 5)} l3 4 l-3 3 l4 4" fill="none" stroke="#B3261E" stroke-width="2"/>`;
      continue;
    }
    s += `<path d="M${r(p[0])} ${r(p[1])} L${r(q[0])} ${r(q[1])}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${r(p[0])} ${r(p[1])} L${r(q[0])} ${r(q[1])}" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  if (o.fly) { // extension fly section: a second rail pair, offset outward, upper part
    const nx = -(top[1] - foot[1]) / len * 7, ny = (top[0] - foot[0]) / len * 7;
    const f0 = at(foot, top, 0.38), f1 = top;
    s += rail([f0[0] - nx + dx, f0[1] - ny + dy], [f1[0] - nx + dx, f1[1] - ny + dy], dk, 5);
    s += rail([f0[0] - nx, f0[1] - ny], [f1[0] - nx, f1[1] - ny], col, 5);
    const lk = at(foot, top, 0.42);
    s += `<path d="M${r(lk[0] - 6)} ${r(lk[1])} q6 -9 12 0" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  }
  s += rail(foot, top, col, 7);
  s += shoe(foot, '#3A444E') + shoe(back, '#3A444E');
  if (o.label) { const p = at(foot, top, 0.55); s += `<rect x="${r(p[0] - 5)}" y="${r(p[1] - 10)}" width="10" height="18" fill="#FFFFFF" stroke="${C.ink}" stroke-width="1.2"/>`; }
  return { svg: s, pt: t => at(foot, top, t) };
}

/** Open stepladder (A-frame) in profile. top = top cap position; feet at y. front leg on the side of `dir` (-1 left). */
function stepladder(topX, footY, h, o = {}) {
  const dir = o.dir || -1, spread = o.spread || h * 0.36, col = o.col || C.orange, dk = o.dark || '#B9520F';
  const top = [topX, footY - h], fF = [topX + dir * spread * 0.55, footY], fR = [topX - dir * spread * 0.45, footY];
  let s = '';
  // rear leg (two rails, offset for depth) + cross-bracing
  s += rail([fR[0] + 10, fR[1] - 6], [top[0] + 10, top[1] - 6], dk, 5) + rail(fR, top, col, 6);
  for (let t = 0.25; t < 0.9; t += 0.3) { const a = at(fR, top, t), b = at(fR, top, t + 0.25); s += `<path d="M${r(a[0])} ${r(a[1])} L${r(b[0] + 10)} ${r(b[1] - 6)}" stroke="${C.ink}" stroke-width="2.5"/>`; }
  // front leg back rail
  s += rail([fF[0] + 10, fF[1] - 6], [top[0] + 10, top[1] - 6], dk, 6);
  // steps
  const steps = o.steps || 5; const st = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / (steps + 1), p = at(fF, top, t);
    if (o.brokenStep === i) {
      // cracked step: tread snapped, the outer half hanging down off the rail, splinter marks
      s += `<path d="M${r(p[0] - 2)} ${r(p[1])} L${r(p[0] + 7)} ${r(p[1] - 3)}" stroke="${C.ink}" stroke-width="11" stroke-linecap="butt"/><path d="M${r(p[0] - 2)} ${r(p[1])} L${r(p[0] + 7)} ${r(p[1] - 3)}" stroke="#9FA6AC" stroke-width="7" stroke-linecap="butt"/>`;
      s += `<path d="M${r(p[0] + 8)} ${r(p[1] - 2)} L${r(p[0] + 4 - dir * 6)} ${r(p[1] + 26)}" stroke="${C.ink}" stroke-width="11" stroke-linecap="butt"/><path d="M${r(p[0] + 8)} ${r(p[1] - 2)} L${r(p[0] + 4 - dir * 6)} ${r(p[1] + 26)}" stroke="#9FA6AC" stroke-width="7" stroke-linecap="butt"/>`;
      s += `<path d="M${r(p[0] + 14)} ${r(p[1] - 10)} l7 6 l-7 5 l8 6" fill="none" stroke="#B3261E" stroke-width="3" stroke-linejoin="round"/>`;
    } else {
      s += `<path d="M${r(p[0] - 2)} ${r(p[1])} L${r(p[0] + 12)} ${r(p[1] - 6)}" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${r(p[0] - 2)} ${r(p[1])} L${r(p[0] + 12)} ${r(p[1] - 6)}" stroke="#9FA6AC" stroke-width="6" stroke-linecap="round"/>`;
    }
    st.push(p);
  }
  s += rail(fF, top, col, 7);
  // spreader (locked or loose)
  const sa = at(fF, top, 0.5), sb = at(fR, top, 0.5);
  s += o.spreaderLoose ? `<path d="M${r(sa[0])} ${r(sa[1])} L${r((sa[0] + sb[0]) / 2)} ${r(sa[1] + 22)}" stroke="#55606A" stroke-width="3"/>`
    : `<path d="M${r(sa[0])} ${r(sa[1])} L${r(sb[0])} ${r(sb[1])}" stroke="#55606A" stroke-width="3.5"/>`;
  // top cap
  s += `<rect x="${r(top[0] - 18)}" y="${r(top[1] - 9)}" width="40" height="11" rx="3" fill="${dk}" stroke="${C.ink}" stroke-width="2.2"/>`;
  s += shoe(fF, '#3A444E') + shoe(fR, '#3A444E');
  return { svg: s, top, steps: st, fF, fR };
}

/** Closed (folded) stepladder leaned against a support — treads end up sloped. */
function foldedStep(foot, top, o = {}) {
  const col = o.col || C.orange, dk = o.dark || '#B9520F';
  const ang = Math.atan2(top[1] - foot[1], top[0] - foot[0]);
  // rear legs folded flat against the front rails (visible as a second, darker rail pair just behind)
  let s = rail([foot[0] + 16, foot[1] + 2], [top[0] + 16, top[1] + 2], dk, 6) + rail([foot[0] + 11, foot[1] - 5], [top[0] + 11, top[1] - 5], dk, 5);
  const pts = [];
  for (let i = 1; i <= 5; i++) {
    const p = at(foot, top, i / 6.2);
    // flat treads stay square to the rails: on a leaned ladder they tilt badly
    const tx = Math.cos(ang + Math.PI / 2) * -16, ty = Math.sin(ang + Math.PI / 2) * -16;
    const q = [p[0] + tx, p[1] + ty];
    s += `<path d="M${r(p[0] - 1)} ${r(p[1])} L${r(q[0] - 1)} ${r(q[1])}" stroke="${C.ink}" stroke-width="12" stroke-linecap="butt"/><path d="M${r(p[0])} ${r(p[1])} L${r(q[0])} ${r(q[1])}" stroke="#9FA6AC" stroke-width="8" stroke-linecap="butt"/>`;
    pts.push(p);
  }
  s += rail(foot, top, col, 7);
  // top cap, tilted with the ladder
  s += `<rect x="${r(top[0] - 4)}" y="${r(top[1] - 12)}" width="34" height="13" rx="3" fill="${dk}" stroke="${C.ink}" stroke-width="2.2" transform="rotate(${r(ang * 180 / Math.PI + 90)} ${r(top[0])} ${r(top[1])})"/>`;
  s += shoe(foot, '#3A444E') + shoe([foot[0] + 16, foot[1] + 2], '#3A444E');
  return { svg: s, pt: t => at(foot, top, t) };
}

function room() {
  let s = '';
  s += `<rect width="${W}" height="${H}" fill="#C7CED4"/>`;
  // underside of Level 3 deck + beams
  s += polyNS([[0, 0], [W, 0], [W, 62], [0, 62]], '#AEB6BD');
  for (let x = -40; x < W; x += 26) s += `<line x1="${x}" y1="0" x2="${x + 10}" y2="62" stroke="#9AA3AB" stroke-width="3"/>`;
  s += rect(-5, 58, W + 10, 20, C.steel);
  // overhead MEP: sprinkler main (red), conduit runs, duct
  s += line(0, 120, W, 120, C.ink, 13) + line(0, 120, W, 120, '#C0392B', 9);
  for (let x = 120; x < W; x += 210) s += line(x, 120, x, 150, '#C0392B', 5) + circ(x, 154, 5, '#B8BEC4');
  s += line(0, 96, W, 100, '#8F98A0', 6) + line(0, 106, W, 110, '#A7AFB6', 5);
  s += rect(620, 70, 380, 26, '#B4BCC3');
  // back wall: hung drywall (left/mid) and open metal studs (right)
  s += rect(-5, 160, W + 10, WALL - 160, '#E9E6DD');
  for (let x = 40; x < 1000; x += 96) s += line(x, 160, x, WALL, '#D8D2C2', 2);
  for (let y = 250; y < WALL; y += 120) s += line(0, y, 1000, y, '#DCD5C3', 3);
  s += rect(1000, 160, 610, WALL - 160, '#D7DCE0');
  for (let x = 1012; x < W; x += 40) s += rect(x, 160, 6, WALL - 160, '#AEB6BD');
  s += rect(1000, 160, W, 8, '#9AA3AB') + rect(1000, WALL - 8, W, 8, '#9AA3AB');
  s += line(-5, 160, W + 5, 160, C.ink, 2.5);
  // floor slab
  s += polyNS([[0, WALL], [W, WALL], [W, H], [0, H]], C.concL);
  s += line(0, WALL, W, WALL, C.ink, 3);
  for (let i = 1; i < 9; i++) { const y = WALL + i * i * 4.6; s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#AEB5BB" stroke-width="1.4"/>`; }
  return s;
}

/* Mezzanine mechanical platform, deck top at y=392, from x=150 to x=560 */
const MZ = { x0: 150, x1: 560, top: 392, th: 18 };
function mezzanine() {
  let s = '';
  // steel legs and bracing
  [MZ.x0 + 14, MZ.x0 + 205, MZ.x1 - 14].forEach(x => { s += rect(x - 8, MZ.top + MZ.th, 16, WALL + 18 - MZ.top - MZ.th, C.steel); });
  s += `<path d="M${MZ.x0 + 22} ${WALL} L${MZ.x0 + 197} ${MZ.top + 26} M${MZ.x0 + 213} ${MZ.top + 26} L${MZ.x1 - 22} ${WALL}" stroke="${C.ink}" stroke-width="7"/><path d="M${MZ.x0 + 22} ${WALL} L${MZ.x0 + 197} ${MZ.top + 26} M${MZ.x0 + 213} ${MZ.top + 26} L${MZ.x1 - 22} ${WALL}" stroke="${C.steelL}" stroke-width="4"/>`;
  // deck
  s += rect(MZ.x0, MZ.top, MZ.x1 - MZ.x0, MZ.th, '#5A6B7C');
  s += polyNS([[MZ.x0, MZ.top], [MZ.x1, MZ.top], [MZ.x1 - 6, MZ.top - 8], [MZ.x0 + 6, MZ.top - 8]], '#8C959D');
  // air handler on the platform
  s += rect(250, 262, 190, 122, '#B7C2CB') + rect(262, 278, 80, 50, '#9EAAB4') + line(360, 290, 425, 290, C.ink, 2) + line(360, 304, 425, 304, C.ink, 2) + line(360, 318, 425, 318, C.ink, 2);
  s += rect(300, 200, 40, 62, '#AEB6BD');
  // guardrail (yellow steel) along the back + front, with openings at both ends for ladder access
  const gy = MZ.top - 8, gh = 84;
  [MZ.x0 + 36, 250, 360, 470, MZ.x1 - 36].forEach(x => { s += rect(x - 4, gy - gh, 8, gh, YEL); });
  s += rect(MZ.x0 + 32, gy - gh - 4, MZ.x1 - MZ.x0 - 64, 8, YEL) + rect(MZ.x0 + 32, gy - gh / 2 - 3, MZ.x1 - MZ.x0 - 64, 6, YEL);
  s += rect(MZ.x0 + 32, gy - 10, MZ.x1 - MZ.x0 - 64, 7, YEL);
  // self-closing gate symbol at left access (decoy side)
  s += rect(MZ.x0 + 6, gy - gh / 2 - 3, 28, 6, YEL);
  return s;
}

function panelOnWall() {
  // open electrical panel, cover off, wires and breakers, DANGER sign
  let s = rect(906, 300, 104, 168, '#9CA6AE') + rect(916, 312, 84, 144, '#2B333B');
  for (let y = 322; y < 446; y += 14) s += rect(926, y, 26, 9, '#D7DCE0') + rect(962, y, 26, 9, '#D7DCE0');
  s += `<path d="M958 316 V452" stroke="#C9A227" stroke-width="5"/>`;
  ['#1F1F1F', '#C0392B', '#2F6DB5', '#E9E9E9', '#3DAA4F'].forEach((c, i) => { s += `<path d="M${930 + i * 14} 312 Q${922 + i * 12} 286 ${940 + i * 10} 262 L${940 + i * 10} 170" stroke="${c}" stroke-width="4" fill="none"/>`; });
  // the cover leaning on the wall below
  s += poly([[868, 470], [900, 470], [906, 556], [872, 556]], '#9CA6AE');
  // DANGER label
  s += rect(916, 472, 84, 34, '#FFFFFF') + rect(916, 472, 84, 12, '#C8102E');
  s += `<text x="958" y="482" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="9" fill="#FFFFFF">DANGER</text><text x="958" y="500" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="11" fill="#22303C">480 V</text>`;
  return s;
}

function door() {
  let s = rect(716, 300, 150, 260, '#A9B4BE');                    // frame
  s += rect(728, 312, 126, 248, '#5F7D9B');                        // door leaf (closed)
  s += rect(752, 336, 30, 60, '#CFE2F2');                           // vision lite
  s += circ(842, 440, 6, '#D7DCE0') + rect(834, 436, 16, 6, '#D7DCE0');
  s += rect(700, 280, 182, 20, '#E9E6DD');                          // header drywall
  s += `<text x="791" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#22303C">CORRIDOR 2B</text>`;
  return s;
}

function column(x, top, base, w = 28) {
  return rect(x - w / 2, top, w, base - top, C.steel) + `<line x1="${x - w / 2 + 5}" y1="${top}" x2="${x - w / 2 + 5}" y2="${base}" stroke="${C.steelL}" stroke-width="3"/>`;
}

function props() {
  let s = '';
  // drywall cart with board stack (foreground right)
  s += poly([[1330, 760], [1580, 760], [1580, 800], [1330, 800]], '#4A5B6C');
  for (let i = 0; i < 6; i++) s += rect(1338, 702 + i * 9, 236, 9, i % 2 ? '#EDEAE2' : '#E2DED3');
  s += circ(1352, 812, 12, C.dark) + circ(1560, 812, 12, C.dark);
  // mud buckets and cord
  s += poly([[1150, 812], [1190, 812], [1186, 862], [1154, 862]], '#F3F4F2') + `<ellipse cx="1170" cy="812" rx="20" ry="5" fill="#D9DCDF" stroke="${C.ink}" stroke-width="2"/>`;
  s += `<path d="M560 860 C700 830 820 880 980 850 S1200 880 1300 846" fill="none" stroke="#2F6DB5" stroke-width="5"/>`;
  return s;
}

function scene() {
  let s = room();
  s += door();
  s += panelOnWall();
  s += column(1046, 78, WALL + 14);   // column beside the panel
  s += column(1262, 78, WALL + 14);   // column the folded stepladder leans on
  s += column(1478, 78, WALL + 14);   // column Dee's ladder leans on
  s += mezzanine();

  // ---------- ext-good (decoy): fiberglass extension ladder to the mezzanine's west end, 1:4, 3 ft above, tied ----------
  {
    const foot = [96, 594], edge = [MZ.x0, MZ.top];
    const v = [edge[0] - foot[0], edge[1] - foot[1]], top = [edge[0] + v[0] * 0.34, edge[1] + v[1] * 0.34];
    const L = ladderProfile(foot, top, { fly: true, label: true });
    s += L.svg;
    // tie strap at the landing + grab point
    s += `<path d="M${MZ.x0 - 4} ${MZ.top - 2} q10 10 22 -2" fill="none" stroke="${C.orange}" stroke-width="5"/>`;
  }

  // ---------- ext-short-landing: extension ladder to the east end, rails end at the deck, not tied; worker near the top ----------
  {
    const foot = [620, 596], top = [MZ.x1 + 6, MZ.top + 10];
    const L = ladderProfile(foot, top, { fly: true, label: true });
    s += L.svg;
    const p = L.pt(0.66);
    s += worker(p[0] + 20, p[1] + 4, 0.8, { dir: -1, arms: 'reachup', hat: YEL, shirt: '#7A6A58', skin: C.skinB, lean: 10 }).svg;
  }

  // ---------- ladder-doorway: stepladder right in front of the corridor door, no barricade or lock ----------
  {
    const SL = stepladder(796, 600, 170, { dir: -1 });
    s += SL.svg;
    const f = SL.steps[2];
    s += worker(f[0] + 6, f[1], 0.8, { dir: 1, arms: 'reachup', tool: 'drill', hat: YEL, shirt: '#5C7A57', skin: C.skinC, lean: 4 }).svg;
  }

  // ---------- metal-near-panel: aluminum extension ladder against the column right beside the open energized panel ----------
  {
    const foot = [968, 598], top = [1030, 238];
    const L = ladderProfile(foot, top, { col: ALU, dark: ALU_D, fly: true });
    s += L.svg;
    const p = L.pt(0.52);
    s += worker(p[0] - 14, p[1] + 2, 0.8, { dir: 1, arms: 'reachup', hat: C.white, shirt: '#6A5D8C', skin: C.skinA, lean: 9 }).svg;
  }

  // ---------- step-top-cap: worker standing on the top cap of a 6 ft stepladder taping a soffit ----------
  {
    const SL = stepladder(1150, 600, 176, { dir: 1 });
    s += SL.svg;
    s += worker(SL.top[0] + 2, SL.top[1] - 8, 0.8, { dir: -1, arms: 'reachup', hat: YEL, shirt: '#8A5F4A', skin: C.skinD }).svg;
  }

  // ---------- step-folded-leaning: closed stepladder leaned against the column and climbed ----------
  {
    const foot = [1348, 600], top = [1280, 318];
    const L = foldedStep(foot, top);
    s += L.svg;
    const p = L.pt(0.48);
    s += worker(p[0] + 22, p[1] + 2, 0.8, { dir: -1, arms: 'reachup', hat: YEL, shirt: '#55708C', skin: C.skinA, lean: 10 }).svg;
  }

  // ---------- base-unstable + carry-load: Dee's ladder, feet on drywall offcuts, Dee climbing with a box ----------
  {
    // offcut pile
    s += poly([[1384, 612], [1450, 606], [1456, 622], [1390, 628]], '#EDEAE2') + poly([[1376, 624], [1446, 620], [1442, 638], [1372, 640]], '#E2DED3');
    s += poly([[1392, 598], [1430, 600], [1428, 610], [1394, 609]], '#EDEAE2');
    const foot = [1408, 604], top = [1462, 300];
    const L = ladderProfile(foot, top, { label: true });
    s += L.svg;
    const p = L.pt(0.42);
    s += worker(p[0] - 18, p[1] + 2, 0.8, { dir: 1, arms: 'carry', tool: 'box', hat: '#3DAA4F', shirt: C.orange, skin: '#C98E62', lean: 6 }).svg;
  }

  s += props();

  // ---------- step-good (decoy, foreground): fully open and locked, worker on a low step facing the ladder ----------
  {
    const SL = stepladder(330, 872, 196, { dir: -1, steps: 5 });
    s += SL.svg;
    const f = SL.steps[1];
    s += worker(f[0] + 4, f[1], 1.02, { dir: 1, arms: 'reachup', hat: YEL, shirt: '#5E7FA3', skin: C.skinB, lean: 4 }).svg;
  }

  // ---------- broken-rung (foreground): stepladder with a cracked step, worker standing above it ----------
  {
    const SL = stepladder(1040, 880, 210, { dir: -1, steps: 5, brokenStep: 2, col: FIBER, dark: FIBER_D });
    s += SL.svg;
    const f = SL.steps[3];
    s += worker(f[0] + 4, f[1], 1.0, { dir: 1, arms: 'reachup', hat: C.white, shirt: '#3D6B6B', skin: C.skinC, lean: 4 }).svg;
  }

  // Tasha with a clipboard, foreground center (not a hazard)
  s += worker(690, 880, 1.06, { dir: 1, arms: 'hold', tool: 'clipboard', hat: C.white, sticker: true, shirt: '#2B3A4A', skin: C.skinD }).svg;
  return s;
}

module.exports = { ladders: () => svgDoc(W, H, '', scene(), 'Riverside Level 2 interior: ladder setups during drywall and MEP rough-in') };
