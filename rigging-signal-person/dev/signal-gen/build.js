#!/usr/bin/env node
/* Generates the 19 standard crane hand-signal figures (29 CFR 1926 Subpart CC, Appendix A)
   → rigging-signal-person/assets/art/sig-<id>.svg (400×400). One parametric figure: Andre, full PPE.
   "R" = the arm on the viewer's right (the figure's left arm); "L" = viewer's left.
   Usage: node rigging-signal-person/dev/signal-gen/build.js                                   */
'use strict';
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'art');
const INK = '#22303C', SKIN = '#6B4430', HAT = '#F26B1D', SHIRT = '#24313D', VEST = '#C6E23A', BAND = '#E6EEF3',
  GLOVE = '#C89B5C', GLOVE_D = '#9C743F', BG = '#DCE8F2', ARROW = '#F26B1D', LENS = '#CDEFFC';
const SH = { L: [156, 214], R: [244, 214] };
const UP = 66, FO = 62;                       // upper arm and forearm lengths
const rad = d => d * Math.PI / 180;
const pt = (p, ang, len) => [p[0] + Math.cos(rad(ang)) * len, p[1] + Math.sin(rad(ang)) * len];
const f = n => Math.round(n * 10) / 10;

/* Two-bone IK: elbow for a hand target. bend = +1 / -1 picks the elbow side. */
function ik(s, t, bend) {
  let dx = t[0] - s[0], dy = t[1] - s[1], d = Math.hypot(dx, dy);
  const maxd = UP + FO - 0.5; if (d > maxd) { t = [s[0] + dx / d * maxd, s[1] + dy / d * maxd]; dx = t[0] - s[0]; dy = t[1] - s[1]; d = maxd; }
  const a = (UP * UP - FO * FO + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, UP * UP - a * a));
  const mx = s[0] + dx * a / d, my = s[1] + dy * a / d;
  return { e: [mx - bend * hh * dy / d, my + bend * hh * dx / d], t };
}
function arm(side, target, bend) {
  const s = SH[side], r = ik(s, target, bend), e = r.e, t = r.t;
  const d = `M${f(s[0])} ${f(s[1])} L${f(e[0])} ${f(e[1])} L${f(t[0])} ${f(t[1])}`;
  return { svg: `<path d="${d}" fill="none" stroke="${INK}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${SHIRT}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>` +
    // hi-vis sleeve band (reflective) on the forearm
    (() => { const m = [e[0] + (t[0] - e[0]) * 0.55, e[1] + (t[1] - e[1]) * 0.55], m2 = [e[0] + (t[0] - e[0]) * 0.68, e[1] + (t[1] - e[1]) * 0.68];
      return `<path d="M${f(m[0])} ${f(m[1])} L${f(m2[0])} ${f(m2[1])}" stroke="${BAND}" stroke-width="25" stroke-linecap="butt"/>`; })(),
    hand: t, fore: Math.atan2(t[1] - e[1], t[0] - e[0]) * 180 / Math.PI };
}

/* ---- hands (absolute directions in degrees: 0 = right, 90 = down, -90 = up) ---- */
const capsule = (p, ang, len, w, start = 0) => { const a = pt(p, ang, start), b = pt(p, ang, len);
  return `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/>` +
    `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}" stroke="${GLOVE}" stroke-width="${w}" stroke-linecap="round"/>`; };
const fistBall = p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="16" fill="${GLOVE}" stroke="${INK}" stroke-width="2.6"/>` +
  `<path d="M${f(p[0] - 9)} ${f(p[1] - 3)} q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="${GLOVE_D}" stroke-width="2"/>`;
const H = {
  fist: (p) => fistBall(p),
  thumb: (p, ang) => fistBall(p) + capsule(p, ang, 30, 10, 8),          // fist with thumb pointing ang
  index: (p, ang) => fistBall(p) + capsule(p, ang, 38, 10, 8),          // fist with forefinger pointing ang
  open: (p, ang) => {                                                    // flat open hand along ang (palm down / up seen edge-on-ish)
    const c = pt(p, ang, 14);
    return `<g transform="translate(${f(c[0])} ${f(c[1])}) rotate(${f(ang)})">` +
      `<rect x="-16" y="-11" width="44" height="22" rx="10" fill="${GLOVE}" stroke="${INK}" stroke-width="2.6"/>` +
      `<path d="M8 -4.5 H25 M8 0.5 H26 M8 5.5 H24" stroke="${GLOVE_D}" stroke-width="1.8" stroke-linecap="round"/></g>`;
  },
  palmOut: (p, side) => {                                                // vertical open hand, palm facing outward (pushing)
    const x = p[0] + (side === 'R' ? 8 : -8), y = p[1] - 14;
    return `<rect x="${f(x - 12)}" y="${f(y - 22)}" width="24" height="44" rx="10" fill="${GLOVE}" stroke="${INK}" stroke-width="2.6"/>` +
      `<path d="M${f(x - 5)} ${f(y - 18)} V${f(y - 2)} M${f(x)} ${f(y - 20)} V${f(y - 2)} M${f(x + 5)} ${f(y - 18)} V${f(y - 2)}" stroke="${GLOVE_D}" stroke-width="1.8" stroke-linecap="round"/>`;
  },
  clasp: (p) => `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="27" ry="18" fill="${GLOVE}" stroke="${INK}" stroke-width="2.6"/>` +
    `<path d="M${f(p[0] - 14)} ${f(p[1] - 8)} l8 6 l-8 6 M${f(p[0] - 2)} ${f(p[1] - 10)} l8 7 l-8 7 M${f(p[0] + 10)} ${f(p[1] - 8)} l8 6 l-8 6" fill="none" stroke="${GLOVE_D}" stroke-width="2" stroke-linejoin="round"/>`
};

/* ---- motion marks ---- */
const head = (p, ang, s = 12) => { const a = pt(p, ang + 150, s), b = pt(p, ang - 150, s);
  return `<path d="M${f(a[0])} ${f(a[1])} L${f(p[0])} ${f(p[1])} L${f(b[0])} ${f(b[1])}" fill="none" stroke="${ARROW}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`; };
const stroke = d => `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".85"/><path d="${d}" fill="none" stroke="${ARROW}" stroke-width="5" stroke-linecap="round"/>`;
const M = {
  // small horizontal circle (ellipse seen from the front) around point c
  circle: (c, rx = 30, ry = 10) => stroke(`M${f(c[0] - rx)} ${f(c[1])} A${rx} ${ry} 0 1 0 ${f(c[0] + rx * 0.7)} ${f(c[1] - ry * 0.72)}`) + head([c[0] + rx * 0.7, c[1] - ry * 0.72], -150, 11),
  // vertical circle in front of the body
  vcircle: (c, r = 26) => stroke(`M${f(c[0])} ${f(c[1] - r)} A${r} ${r} 0 1 1 ${f(c[0] - r * 0.85)} ${f(c[1] - r * 0.52)}`) + head([c[0] - r * 0.85, c[1] - r * 0.52], -60, 11),
  // back-and-forth horizontal arrow
  sway: (c, w = 34) => stroke(`M${f(c[0] - w)} ${f(c[1])} H${f(c[0] + w)}`) + head([c[0] + w, c[1]], 0) + head([c[0] - w, c[1]], 180),
  // one-way straight arrow
  arrow: (a, b) => { const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return stroke(`M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`) + head(b, ang); },
  // short repeated jerk arrows
  jerk: (a, dir = 1) => [0, 26].map(o => { const x = a[0] + o * dir; return stroke(`M${f(x)} ${f(a[1])} h${16 * dir}`) + head([x + 16 * dir, a[1]], dir > 0 ? 0 : 180, 10); }).join(''),
  // tap marks radiating from point c toward angle range
  tap: (c, ang) => [-35, 0, 35].map(o => { const a = pt(c, ang + o, 22), b = pt(c, ang + o, 34); return `<path d="M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}" stroke="${ARROW}" stroke-width="5" stroke-linecap="round"/>`; }).join(''),
  // finger flex arcs around a fist
  flex: (c, side) => { const s = side === 'R' ? 1 : -1; return [24, 34].map(r => `<path d="M${f(c[0] + s * r * 0.5)} ${f(c[1] - r * 0.85)} A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${f(c[0] + s * r * 0.5)} ${f(c[1] + r * 0.85)}" fill="none" stroke="${ARROW}" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="7 6"/>`).join(''); },
  curve: (a, c, b) => { const ang = Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI; return stroke(`M${f(a[0])} ${f(a[1])} Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`) + head(b, ang); }
};

/* ---- body (waist-up, front view) ---- */
function body() {
  const s = [];
  // torso
  s.push(`<path d="M150 206 Q200 192 250 206 L262 400 L138 400 Z" fill="${SHIRT}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
  // vest: two front panels with V-neck, reflective bands
  s.push(`<path d="M152 210 Q170 202 186 204 L200 252 L214 204 Q230 202 248 210 L258 400 L142 400 Z" fill="${VEST}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
  s.push(`<path d="M200 252 V400" stroke="${INK}" stroke-width="2.2"/>`);
  s.push(`<path d="M146 300 H254 M145 336 H255" stroke="${BAND}" stroke-width="11"/><path d="M146 294.5 H254 M146 305.5 H254 M145 330.5 H255 M145 341.5 H255" stroke="#9AA8B4" stroke-width="1.2"/>`);
  s.push(`<path d="M171 206 L183 300 M229 206 L217 300" stroke="${BAND}" stroke-width="10"/>`);
  // neck + head
  s.push(`<path d="M187 176 h26 v22 q-13 8 -26 0 Z" fill="${SKIN}" stroke="${INK}" stroke-width="2.6"/>`);
  s.push(`<ellipse cx="200" cy="146" rx="30" ry="35" fill="${SKIN}" stroke="${INK}" stroke-width="3"/>`);
  s.push(`<ellipse cx="169" cy="150" rx="5" ry="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/><ellipse cx="231" cy="150" rx="5" ry="8" fill="${SKIN}" stroke="${INK}" stroke-width="2.2"/>`);
  // safety glasses
  s.push(`<g stroke="${INK}" stroke-linejoin="round"><path d="M178 139 H222" stroke-width="3.4" stroke-linecap="round"/>` +
    `<path d="M178 139 H197 V146 Q197 152 191 152 H184 Q178 152 178 146 Z M203 139 H222 V146 Q222 152 216 152 H209 Q203 152 203 146 Z" fill="${LENS}" fill-opacity=".7" stroke-width="2.4"/>` +
    `<path d="M178 141 L171 142 M222 141 L229 142" stroke-width="2.4" stroke-linecap="round"/></g>`);
  s.push(`<circle cx="188" cy="146" r="2.6" fill="${INK}"/><circle cx="212" cy="146" r="2.6" fill="${INK}"/>`);
  s.push(`<path d="M190 165 Q200 171 210 165" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`);
  // hard hat
  s.push(`<path d="M168 126 C166 92 234 92 232 126 Z" fill="${HAT}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M196 99 Q200 96 204 99 L204 125 L196 125 Z" fill="rgba(0,0,0,.12)"/>` +
    `<path d="M158 126 L242 126 Q246 133 239 133.5 L161 133.5 Q154 133 158 126 Z" fill="${HAT}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
  return s.join('');
}

/* relaxed arm hanging at the side */
const rest = side => ({ t: side === 'R' ? [262, 372] : [138, 372], bend: side === 'R' ? 1 : -1, hand: p => H.fist(p) });

/* ---- signal poses ---- */
const X = 372;   // full horizontal reach of the R arm (shoulder 244 + 128)
const SIG = {
  'hoist': { R: { t: [310, 152], bend: 1, hand: p => H.index(p, -90) }, marks: () => M.circle([310, 98], 30, 10) },
  'lower': { R: { t: [300, 330], bend: 1, hand: p => H.index(p, 90) }, marks: () => M.circle([300, 374], 30, 9) },
  'main-hoist': { R: { t: [212, 90], bend: 1, hand: p => H.fist(p) }, marks: () => M.tap([212, 84], -90) },
  'whipline': { R: { t: [310, 152], bend: 1, hand: p => H.fist(p) }, L: { t: [304, 244], bend: 1, hand: p => H.open(p, -60) }, marks: () => M.tap([326, 228], 20), order: ['R', 'L'] },
  'raise-boom': { shift: -24, R: { t: [X, 214], bend: 1, hand: p => H.thumb(p, -90) } },
  'lower-boom': { shift: -24, R: { t: [X, 214], bend: 1, hand: p => H.thumb(p, 90) } },
  'move-slowly': { R: { t: [310, 152], bend: 1, hand: p => H.index(p, -90) }, L: { t: [286, 178], bend: 1, hand: p => H.open(p, 0) }, marks: () => M.circle([310, 98], 30, 10), order: ['R', 'L'] },
  'raise-boom-lower-load': { shift: -30, R: { t: [X, 214], bend: 1, hand: p => H.thumb(p, -90) }, marks: () => M.flex([X, 214], 'R') },
  'lower-boom-raise-load': { shift: -30, R: { t: [X, 214], bend: 1, hand: p => H.thumb(p, 90) }, marks: () => M.flex([X, 214], 'R') },
  'swing': { shift: -42, R: { t: [X, 214], bend: 1, hand: p => H.index(p, 0) }, marks: () => M.curve([300, 268], [372, 286], [412, 246]) },
  'stop': { shift: -44, R: { t: [X, 214], bend: 1, hand: p => H.open(p, 0) }, marks: () => M.sway([326, 258], 40) },
  'emergency-stop': { scale: 0.8, R: { t: [X, 214], bend: 1, hand: p => H.open(p, 0) }, L: { t: [400 - X, 214], bend: -1, hand: p => H.open(p, 180) }, marks: () => M.sway([326, 258], 40) + M.sway([74, 258], 40) },
  'dog-everything': { R: { t: [206, 320], bend: -1, hand: () => '' }, L: { t: [194, 320], bend: 1, hand: () => '' }, marks: () => H.clasp([200, 320]) },
  'travel': { shift: -34, R: { t: [X, 214], bend: 1, hand: p => H.palmOut(p, 'R') }, marks: () => M.arrow([350, 262], [398, 262]) },
  'travel-both-tracks': { R: { t: [222, 270], bend: -1, hand: p => H.fist(p) }, L: { t: [180, 294], bend: 1, hand: p => H.fist(p) }, marks: () => M.vcircle([201, 282], 46), order: ['L', 'R'] },
  'travel-one-track': { L: { t: [128, 120], bend: -1, hand: p => H.fist(p) }, R: { t: [226, 284], bend: -1, hand: p => H.fist(p) }, marks: () => M.vcircle([226, 284], 34) },
  'extend-boom': { R: { t: [232, 318], bend: -1, hand: p => H.thumb(p, 0) }, L: { t: [168, 318], bend: 1, hand: p => H.thumb(p, 180) }, marks: () => M.arrow([292, 362], [332, 362]) + M.arrow([108, 362], [68, 362]) },
  'retract-boom': { R: { t: [250, 318], bend: -1, hand: p => H.thumb(p, 180) }, L: { t: [150, 318], bend: 1, hand: p => H.thumb(p, 0) }, marks: () => M.arrow([332, 362], [292, 362]) + M.arrow([68, 362], [108, 362]) },
  'trolley-travel': { shift: -20, R: { t: [322, 262], bend: 1, hand: p => H.thumb(p, 0) }, marks: () => M.jerk([336, 302], 1) }
};

function build(id) {
  const def = SIG[id];
  const parts = { L: def.L || rest('L'), R: def.R || rest('R') };
  const order = def.order || ['L', 'R'];
  let arms = '', hands = '';
  order.forEach(side => { const a = parts[side], r = arm(side, a.t, a.bend); arms += r.svg; hands += a.hand(r.hand); });
  const marks = def.marks ? def.marks() : '';
  const tf = def.scale ? `translate(200 ${400 - 400 * def.scale}) scale(${def.scale}) translate(-200 0)`.replace('translate(-200 0)', '') && `translate(${200 * (1 - def.scale)} ${400 * (1 - def.scale)}) scale(${def.scale})` : `translate(${def.shift || 0} 0)`;
  // arms after body; for crossing poses (hands in front of torso) arms are drawn on top of the vest
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" role="img" aria-label="Crane hand signal: ${id.replace(/-/g, ' ')}">` +
    `<defs><clipPath id="pnl"><rect x="6" y="6" width="388" height="388" rx="28"/></clipPath></defs>` +
    `<rect x="6" y="6" width="388" height="388" rx="28" fill="${BG}"/>` +
    `<g clip-path="url(#pnl)"><rect x="6" y="330" width="388" height="64" fill="#C9D6E1"/><path d="M6 330 H394" stroke="#B9C7D3" stroke-width="2"/>` +
    `<g transform="${tf}">` + body() + arms + hands + marks + '</g></g></svg>\n';
}

fs.mkdirSync(OUT, { recursive: true });
Object.keys(SIG).forEach(id => fs.writeFileSync(path.join(OUT, `sig-${id}.svg`), build(id)));
console.log(`wrote ${Object.keys(SIG).length} signal figures → ${path.relative(process.cwd(), OUT)}`);
module.exports = { SIG };
