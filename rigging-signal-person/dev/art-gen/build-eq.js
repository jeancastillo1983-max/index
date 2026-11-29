/* Generates eq-*.svg (400x300) and dg-*.svg (800x500) for the Rigging & Signal Person course.
   node rigging-signal-person/dev/art-gen/build-eq.js */
'use strict';
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'art');
const INK = '#22303C', STEEL = '#4A5B6C', GALV = '#A3AFBA', LIGHT = '#D9E0E6', CON = '#B9C0C6', CON2 = '#8C959D', SKY = '#DCE8F2',
  ORANGE = '#F26B1D', YEL = '#FFC629', LIME = '#C6E23A', WOOD = '#C89B5C', RED = '#D63A2F', GREEN = '#2E9B45', PANEL = '#EEF2F5';
let uid = 0; const id = p => `${p}${++uid}`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img">\n<rect x="0" y="0" width="${w}" height="${h}" rx="18" fill="${w === 400 ? PANEL : SKY}"/>${body}\n</svg>\n`;
const P = (d, stroke, sw, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dbl = (d, color, w) => P(d, INK, w + 5) + P(d, color, w);
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${o.size || 22}" font-weight="${o.weight || 700}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}"${o.extra || ''}>${s}</text>`;
const label = (x, y, s, o = {}) => { const w = (o.size || 20) * 0.58 * s.length + 18, h = (o.size || 20) + 12; return `<rect x="${x - w / 2}" y="${y - h + 6}" width="${w}" height="${h}" rx="7" fill="${o.bg || '#FFFFFF'}" stroke="${INK}" stroke-width="2"/>` + txt(x, y - 2, s, Object.assign({ size: 20 }, o)); };
const check = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GREEN}" stroke="${INK}" stroke-width="3"/>` + P(`M ${x - r * .45} ${y} L ${x - r * .1} ${y + r * .38} L ${x + r * .5} ${y - r * .38}`, '#fff', r * .22);
const cross = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${RED}" stroke="${INK}" stroke-width="3"/>` + P(`M ${x - r * .4} ${y - r * .4} L ${x + r * .4} ${y + r * .4} M ${x + r * .4} ${y - r * .4} L ${x - r * .4} ${y + r * .4}`, '#fff', r * .22);

/* ---------- wire rope ---------- */
// straight rope segment from (x1,y1) to (x2,y2), radius r, lay lines; opts.color overlay bands
function ropeSeg(x1, y1, x2, y2, r, o = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, c = id('rc');
  let lines = '';
  for (let x = -r * 2; x < L + r * 2; x += r * 0.9) lines += `<line x1="${x}" y1="${-r}" x2="${x + r * 1.3}" y2="${r}" stroke="${STEEL}" stroke-width="${r * 0.18}"/>`;
  let s = `<g transform="translate(${x1},${y1}) rotate(${a})"><clipPath id="${c}"><rect x="0" y="${-r}" width="${L}" height="${2 * r}" rx="${r * .5}"/></clipPath>`;
  s += `<rect x="-2" y="${-r - 2}" width="${L + 4}" height="${2 * r + 4}" rx="${r * .5}" fill="${INK}"/><rect x="0" y="${-r}" width="${L}" height="${2 * r}" rx="${r * .5}" fill="${GALV}"/>`;
  s += `<g clip-path="url(#${c})">${lines}<rect x="0" y="${-r}" width="${L}" height="${r * .45}" fill="#fff" opacity=".25"/>${o.inner || ''}</g></g>`;
  return s;
}
function ropeEye(cx, cy, rx, ry, r) { // soft eye + ferrule, opening to the right
  return P(`M ${cx + rx * .6} ${cy - ry * .8} C ${cx - rx * 1.2} ${cy - ry * 1.4} ${cx - rx * 1.2} ${cy + ry * 1.4} ${cx + rx * .6} ${cy + ry * .8}`, INK, r * 2 + 4) +
    P(`M ${cx + rx * .6} ${cy - ry * .8} C ${cx - rx * 1.2} ${cy - ry * 1.4} ${cx - rx * 1.2} ${cy + ry * 1.4} ${cx + rx * .6} ${cy + ry * .8}`, GALV, r * 2) +
    P(`M ${cx + rx * .6} ${cy - ry * .8} C ${cx - rx * 1.2} ${cy - ry * 1.4} ${cx - rx * 1.2} ${cy + ry * 1.4} ${cx + rx * .6} ${cy + ry * .8}`, STEEL, r * .25, 'none', `stroke-dasharray="${r * .3} ${r * .6}"`);
}
function ferrule(x, y, r) { return `<rect x="${x}" y="${y - r * 1.5}" width="${r * 3}" height="${r * 3}" rx="${r * .5}" fill="${LIGHT}" stroke="${INK}" stroke-width="3"/><line x1="${x + r * .6}" y1="${y - r * 1.2}" x2="${x + r * .6}" y2="${y + r * 1.2}" stroke="${GALV}" stroke-width="3"/>`; }
function ropeSling(inner, o = {}) { // left eye, ferrule, straight body; inner = defect drawn over
  const r = 15;
  return ropeEye(70, 150, 35, 50, 9) + ferrule(78, 150, r) + ropeSeg(123, 150, 372, 150, r, o) + (inner || '');
}
const tagPlate = (x, y, w = 46, h = 30, rot = 0, color = YEL) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="0" y="0" width="${w}" height="${h}" rx="4" fill="${color}" stroke="${INK}" stroke-width="3"/>` +
  [0.3, 0.5, 0.7].map(f => `<line x1="${w * .15}" y1="${h * f}" x2="${w * (f === .7 ? .55 : .85)}" y2="${h * f}" stroke="${INK}" stroke-width="2"/>`).join('') + `</g>`;

const EQ = {};
EQ['eq-wr-good'] = ropeSling() + tagPlate(86, 186, 40, 26, 8, LIGHT) + P('M 96 168 L 102 188', INK, 3) + check(350, 60);
EQ['eq-wr-broken-wires'] = ropeSling((() => {
  let s = ''; const cx = 250, cy = 150;
  [[-30, -14, -48, -52], [-18, -15, -22, -62], [-6, -15, 8, -58], [8, -14, 34, -54], [20, -13, 52, -40], [-24, 14, -40, 48], [-6, 15, -2, 56], [12, 14, 30, 50], [26, 12, 58, 34], [-36, 10, -66, 30]]
    .forEach(([x1, y1, x2, y2]) => { s += P(`M ${cx + x1} ${cy + y1} Q ${cx + (x1 + x2) / 2 + 6} ${cy + (y1 + y2) / 2} ${cx + x2} ${cy + y2}`, INK, 6) + P(`M ${cx + x1} ${cy + y1} Q ${cx + (x1 + x2) / 2 + 6} ${cy + (y1 + y2) / 2} ${cx + x2} ${cy + y2}`, '#F4F6F7', 3); });
  return s + `<circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
})());
EQ['eq-wr-kink'] = ropeEye(60, 210, 30, 44, 9) + ferrule(68, 210, 15) + ropeSeg(113, 210, 220, 150, 15) + ropeSeg(220, 150, 372, 220, 15) +
  `<path d="M 206 140 L 220 128 L 234 140 L 226 164 L 214 164 Z" fill="${GALV}"/>` + P('M 205 139 L 220 126 L 235 139', INK, 4) +
  `<circle cx="220" cy="150" r="52" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-wr-birdcage'] = ropeSling((() => {
  let s = `<rect x="200" y="132" width="100" height="36" fill="${EQ ? PANEL : PANEL}"/>`;
  [-14, -5, 5, 14].forEach((dy, i) => {
    const b = (i < 2 ? -1 : 1) * (34 + Math.abs(dy) * 1.2);
    s += dbl(`M 198 ${150 + dy * .9} C 225 ${150 + b} 275 ${150 + b} 302 ${150 + dy * .9}`, GALV, 7);
  });
  s += `<ellipse cx="250" cy="150" rx="64" ry="72" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
  return s;
})());
EQ['eq-wr-crushed'] = ropeSling(`<path d="M 215 133 L 290 133 L 296 150 L 290 167 L 215 167 L 209 150 Z" fill="${PANEL}"/>` +
  `<path d="M 212 136 Q 222 144 232 144 L 276 144 Q 286 144 296 136 L 296 164 Q 286 156 276 156 L 232 156 Q 222 156 212 164 Z" fill="${GALV}" stroke="${INK}" stroke-width="4"/>` +
  [236, 248, 260, 272].map(x => `<line x1="${x}" y1="145" x2="${x + 6}" y2="155" stroke="${STEEL}" stroke-width="3"/>`).join('') +
  P('M 254 92 L 254 124 M 244 112 L 254 124 L 264 112', INK, 4) + P('M 254 208 L 254 176 M 244 188 L 254 176 L 264 188', INK, 4) +
  `<ellipse cx="254" cy="150" rx="62" ry="70" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`);
EQ['eq-wr-heat'] = ropeSling('', {}) + (() => { // discolor bands over rope area
  const c = id('hc'); return `<clipPath id="${c}"><rect x="123" y="135" width="249" height="30" rx="7"/></clipPath><g clip-path="url(#${c})">` +
    `<rect x="200" y="130" width="24" height="40" fill="#C98A3A" opacity=".75"/><rect x="224" y="130" width="30" height="40" fill="#3E5FA8" opacity=".7"/><rect x="254" y="130" width="26" height="40" fill="#7A4E9E" opacity=".6"/><rect x="280" y="130" width="22" height="40" fill="#B07A3A" opacity=".6"/></g>` +
    `<ellipse cx="250" cy="150" rx="70" ry="52" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>` +
    P('M 236 112 q -8 -16 0 -30 q 8 -14 0 -26 M 264 112 q -8 -16 0 -30 q 8 -14 0 -26', '#C98A3A', 4);
})();

/* ---------- chain ---------- */
function chainLinks(x0, y, n, o = {}) { // horizontal chain, alternating face/edge links
  let s = '', x = x0;
  for (let i = 0; i < n; i++) {
    const st = (o.stretch || []).includes(i), L = st ? 66 : 46, H = st ? 22 : 30;
    if (i % 2 === 0) {
      s += `<rect x="${x}" y="${y - H / 2}" width="${L}" height="${H}" rx="${H / 2}" fill="none" stroke="${INK}" stroke-width="13"/><rect x="${x}" y="${y - H / 2}" width="${L}" height="${H}" rx="${H / 2}" fill="none" stroke="${o.color || STEEL}" stroke-width="8"/><rect x="${x + 4}" y="${y - H / 2 - 2}" width="${L - 12}" height="3" rx="1" fill="#fff" opacity=".35"/>`;
      if ((o.gouge || []).includes(i)) s += `<path d="M ${x + L / 2 - 14} ${y - H / 2 - 8} L ${x + L / 2} ${y - H / 2 + 8} L ${x + L / 2 + 14} ${y - H / 2 - 8} Z" fill="${INK}"/><path d="M ${x + L / 2 - 5} ${y - H / 2 - 4} L ${x + L / 2} ${y - H / 2 + 1} L ${x + L / 2 + 5} ${y - H / 2 - 4}" fill="none" stroke="#C7CDD2" stroke-width="2"/>`;
    } else {
      s += `<rect x="${x}" y="${y - 6}" width="${L}" height="12" rx="6" fill="${o.color || STEEL}" stroke="${INK}" stroke-width="3"/>`;
    }
    x += L - 16;
  }
  return { s, end: x + 16 };
}
function masterLink(x, y, tag) {
  let s = `<ellipse cx="${x}" cy="${y}" rx="38" ry="24" fill="none" stroke="${INK}" stroke-width="15"/><ellipse cx="${x}" cy="${y}" rx="38" ry="24" fill="none" stroke="${STEEL}" stroke-width="10"/>`;
  if (tag === true) s += P(`M ${x - 6} ${y + 22} L ${x - 8} ${y + 46}`, INK, 3) + `<g transform="translate(${x - 34},${y + 44}) rotate(-6)"><rect width="54" height="40" rx="5" fill="${LIGHT}" stroke="${INK}" stroke-width="3"/><circle cx="27" cy="7" r="3" fill="${INK}"/>${[16, 24, 32].map((yy, i) => `<line x1="8" y1="${yy}" x2="${i === 2 ? 30 : 46}" y2="${yy}" stroke="${INK}" stroke-width="2.5"/>`).join('')}</g>`;
  if (tag === 'missing') s += `<g transform="translate(${x - 34},${y + 44}) rotate(-6)"><rect width="54" height="40" rx="5" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="7 5"/>${txt(27, 30, '?', { size: 26, fill: RED })}</g>` + P(`M ${x - 4} ${y + 22} l -3 8 l 5 3 l -4 7`, INK, 2.5);
  return s;
}
function hookSmall(x, y, s = 1) { // chain sling hook at end
  return `<g transform="translate(${x},${y}) scale(${s})">` + dbl('M 0 0 L 0 26 C 0 62 50 62 50 30 L 44 22', STEEL, 10) + `<circle cx="0" cy="-8" r="9" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="0" cy="-8" r="9" fill="none" stroke="${STEEL}" stroke-width="4"/>` + P('M 4 22 L 42 22', INK, 3) + `</g>`;
}
function chainSling(o, tag = true) { const m = masterLink(58, 120, tag); const c = chainLinks(94, 120, o.stretch ? 5 : 6, o); return m + c.s + hookSmall(c.end + 4, 128, 1.1); }
EQ['eq-ch-good'] = chainSling({}) + check(350, 60);
EQ['eq-ch-stretched'] = chainSling({ stretch: [1, 2, 3] }) + `<rect x="128" y="86" width="190" height="70" rx="14" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>` +
  P('M 134 186 L 310 186 M 144 178 L 134 186 L 144 194 M 300 178 L 310 186 L 300 194', RED, 3.5);
EQ['eq-ch-gouge'] = chainSling({ gouge: [2] }) + `<circle cx="${94 + 2 * 30 + 23}" cy="110" r="34" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-ch-no-tag'] = chainSling({}, 'missing') + `<circle cx="52" cy="194" r="44" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;

/* ---------- synthetic web / round ---------- */
function webBody(x1, x2, y, h, color, inner = '') {
  const c = id('wc');
  let st = ''; for (let x = x1 + 10; x < x2 - 10; x += 14) st += `<line x1="${x}" y1="${y - h / 2 + 4}" x2="${x}" y2="${y + h / 2 - 4}" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`;
  return `<clipPath id="${c}"><rect x="${x1}" y="${y - h / 2}" width="${x2 - x1}" height="${h}"/></clipPath><rect x="${x1}" y="${y - h / 2}" width="${x2 - x1}" height="${h}" fill="${color}" stroke="${INK}" stroke-width="4"/>` +
    `<g clip-path="url(#${c})">${st}<line x1="${x1}" y1="${y - h / 2 + 7}" x2="${x2}" y2="${y - h / 2 + 7}" stroke="#000" stroke-opacity=".15" stroke-width="2" stroke-dasharray="6 4"/><line x1="${x1}" y1="${y + h / 2 - 7}" x2="${x2}" y2="${y + h / 2 - 7}" stroke="#000" stroke-opacity=".15" stroke-width="2" stroke-dasharray="6 4"/>${inner}</g>`;
}
function webSling(color, inner = '', tag = true) {
  let s = '';
  // eyes at both ends (folded loops)
  s += dbl('M 76 118 C 20 118 20 182 76 182', color, 26) + dbl('M 324 118 C 380 118 380 182 324 182', color, 26);
  s += webBody(70, 330, 150, 64, color, inner);
  // stitch patterns near the eyes
  [[84, 138], [290, 318]].forEach(([a, b]) => { let z = `M ${a} 128`; for (let x = a; x < b; x += 8) z += ` L ${x + 4} ${(x / 8) % 2 ? 172 : 128}`; s += P(z, '#FFFFFF', 2, 'none', 'opacity=".85"'); });
  if (tag === true) s += tagPlate(144, 160, 50, 34, 0, '#2B7BD3').replace(/stroke="#22303C" stroke-width="2"/g, 'stroke="#FFFFFF" stroke-width="2"');
  if (tag === 'stub') s += `<path d="M 148 162 L 190 162 L 190 170 L 182 166 L 176 174 L 168 166 L 160 175 L 154 166 L 148 172 Z" fill="#2B7BD3" stroke="${INK}" stroke-width="3"/>` +
    `<rect x="138" y="152" width="64" height="46" rx="8" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"/>`;
  return s;
}
const WEB = '#7B4BA8'; // purple-ish? use yellow-ish typical; pick a strong color readable on light
EQ['eq-web-good'] = webSling('#F2B632') + check(350, 60);
EQ['eq-web-cut'] = webSling('#F2B632', `<path d="M 226 118 L 238 150 L 250 118 Z" fill="${PANEL}" stroke="${INK}" stroke-width="3"/>` + [[228, 124, 220, 112], [232, 132, 224, 126], [246, 128, 254, 118], [243, 136, 252, 132]].map(([a, b, c, d]) => P(`M ${a} ${b} L ${c} ${d}`, '#C78E1C', 2.5)).join('')) +
  `<circle cx="238" cy="128" r="40" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-web-burn'] = webSling('#F2B632', `<path d="M 216 130 C 230 118 256 122 264 136 C 274 152 260 172 242 170 C 224 176 206 162 210 148 C 206 140 210 134 216 130 Z" fill="#3B2A20" stroke="#1A120D" stroke-width="3"/>` +
  `<path d="M 226 140 C 234 134 246 136 250 144 C 254 152 244 160 234 158 C 226 158 222 150 226 140 Z" fill="#6B5244"/><ellipse cx="232" cy="142" rx="6" ry="3" fill="#fff" opacity=".6"/><path d="M 208 150 q -6 4 -2 10 M 266 146 q 6 4 2 10" stroke="#8A5A1C" stroke-width="3" fill="none"/>`) +
  `<circle cx="238" cy="150" r="50" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-web-no-tag'] = webSling('#F2B632', '', 'stub');
EQ['eq-web-red-core'] = webSling('#2E6FD8', `<ellipse cx="250" cy="150" rx="34" ry="20" fill="#E6EEF7" opacity=".55"/>` + [-12, -6, 0, 6, 12].map(d => P(`M 222 ${150 + d} Q 250 ${150 + d + 4} 278 ${150 + d}`, RED, 3.5)).join('') +
  [[224, 132, 216, 124], [272, 132, 282, 124], [230, 168, 222, 176], [270, 168, 280, 176]].map(([a, b, c, d]) => P(`M ${a} ${b} L ${c} ${d}`, '#9DB9E6', 2.5)).join('')) +
  `<circle cx="250" cy="150" r="50" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-round-good'] = (() => {
  const C = '#7B3FA0'; let s = '';
  s += P('M 70 110 L 320 110 C 370 110 370 190 320 190 L 70 190 C 20 190 20 110 70 110 Z', INK, 38) + P('M 70 110 L 320 110 C 370 110 370 190 320 190 L 70 190 C 20 190 20 110 70 110 Z', C, 31);
  for (let x = 80; x < 320; x += 22) s += P(`M ${x} 98 q 6 12 0 24 M ${x} 178 q 6 12 0 24`, '#000', 2, 'none', 'opacity=".18"');
  s += tagPlate(170, 175, 56, 36, 0, LIGHT) + check(350, 56);
  return s;
})();

/* ---------- shackles ---------- */
function shackle(o = {}) { // bow shackle, eyes up, pin across top
  const x = 200, y = 92; let s = '';
  const bow = o.bent ? 'M 158 96 C 146 150 112 186 136 226 C 152 254 206 250 230 214 C 252 182 236 150 242 96' : 'M 160 96 C 150 160 150 200 172 228 C 190 250 210 250 228 228 C 250 200 250 160 240 96';
  s += P(bow, INK, 34) + P(bow, GALV, 26) + P(bow.replace(/^M (\d+) (\d+)/, (m, a, b) => `M ${+a - 6} ${b}`), '#FFFFFF', 4, 'none', 'opacity=".35"');
  // ears
  s += `<rect x="144" y="74" width="32" height="40" rx="14" fill="${GALV}" stroke="${INK}" stroke-width="4"/><rect x="${o.bent ? 226 : 224}" y="74" width="32" height="40" rx="14" fill="${GALV}" stroke="${INK}" stroke-width="4"/>`;
  if (o.bolt) {
    s += `<rect x="112" y="86" width="176" height="16" rx="4" fill="#8C959D" stroke="${INK}" stroke-width="3"/>` + Array.from({ length: 6 }, (_, i) => `<line x1="${262 + i * 4}" y1="87" x2="${258 + i * 4}" y2="101" stroke="${INK}" stroke-width="1.6"/>`).join('');
    s += `<polygon points="100,78 116,78 124,94 116,110 100,110 92,94" fill="#8C959D" stroke="${INK}" stroke-width="3"/>`; // bolt head
    s += `<polygon points="268,80 280,80 286,94 280,108 268,108 262,94" fill="#8C959D" stroke="${INK}" stroke-width="3"/>`; // nut
  } else {
    s += `<rect x="118" y="86" width="164" height="16" rx="6" fill="${RED}" stroke="${INK}" stroke-width="3"/><rect x="118" y="86" width="164" height="5" rx="2" fill="#fff" opacity=".3"/>`;
    s += `<ellipse cx="114" cy="94" rx="14" ry="22" fill="${RED}" stroke="${INK}" stroke-width="3"/><circle cx="110" cy="94" r="5" fill="${INK}"/>`; // collar/eye of pin
    s += Array.from({ length: 5 }, (_, i) => `<line x1="${262 + i * 4}" y1="87" x2="${258 + i * 4}" y2="101" stroke="${INK}" stroke-width="1.6"/>`).join('');
  }
  // markings on bow side
  s += `<rect x="${o.bent ? 150 : 152}" y="150" width="14" height="30" rx="3" fill="#8C959D" opacity=".7"/>`;
  return s;
}
EQ['eq-shackle-good'] = shackle() + check(340, 220);
EQ['eq-shackle-bent'] = shackle({ bent: true }) + `<path d="M 160 96 C 150 160 150 200 172 228 C 190 250 210 250 228 228 C 250 200 250 160 240 96" fill="none" stroke="${STEEL}" stroke-width="3" stroke-dasharray="7 6" opacity=".7"/>` +
  `<ellipse cx="180" cy="200" rx="92" ry="66" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-shackle-bolt-pin'] = shackle({ bolt: true }) + `<rect x="80" y="66" width="220" height="56" rx="16" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;

/* ---------- hooks ---------- */
function hook(o = {}) {
  let s = '';
  // eye
  s += `<circle cx="200" cy="58" r="24" fill="none" stroke="${INK}" stroke-width="20"/><circle cx="200" cy="58" r="24" fill="none" stroke="${o.color || '#E2A21C'}" stroke-width="13"/>`;
  const body = o.open ? 'M 200 82 L 200 120 C 200 140 168 150 160 184 C 150 230 214 262 250 232 C 270 214 280 180 296 150' : 'M 200 82 L 200 120 C 200 140 168 150 160 184 C 150 230 214 262 250 232 C 268 216 270 190 262 168';
  if (o.open) s += P('M 200 82 L 200 120 C 200 140 168 150 160 184 C 150 230 214 262 250 232 C 268 216 270 190 262 168', STEEL, 3, 'none', 'stroke-dasharray="8 6" opacity=".7"');
  if (o.twist) {
    s += P('M 200 82 L 200 120 C 200 140 168 150 160 184 C 150 230 214 262 250 232', INK, 36) + P('M 200 82 L 200 120 C 200 140 168 150 160 184 C 150 230 214 262 250 232', o.color || '#E2A21C', 28);
    s += P('M 250 232 C 268 216 272 196 276 176', STEEL, 3, 'none', 'stroke-dasharray="8 6" opacity=".7"'); // original plane ghost
    s += `<path d="M 246 236 C 262 228 282 222 296 214 L 304 226 C 290 236 270 244 252 248 Z" fill="${o.color || '#E2A21C'}" stroke="${INK}" stroke-width="4"/>`; // twisted tip foreshortened sideways
  } else {
    s += P(body, INK, 36) + P(body, o.color || '#E2A21C', 28);
  }
  s += P('M 186 92 L 186 124', '#fff', 4, 'none', 'opacity=".35"');
  // latch
  if (o.latch !== false && !o.twist) {
    const tip = o.open ? [292, 154] : [258, 170];
    if (o.latch === 'broken') s += `<path d="M 204 128 L 220 132 L 222 140 L 214 146" fill="${LIGHT}" stroke="${INK}" stroke-width="3"/>` + P('M 214 146 l 4 6 l -6 4', INK, 2.5);
    else if (o.open) s += P(`M 206 128 L 252 158`, INK, 9) + P(`M 206 128 L 252 158`, LIGHT, 5); // latch no longer reaches the tip
    else s += P(`M 206 128 L ${tip[0] - 4} ${tip[1] - 2}`, INK, 9) + P(`M 206 128 L ${tip[0] - 4} ${tip[1] - 2}`, LIGHT, 5) + `<circle cx="206" cy="128" r="6" fill="${GALV}" stroke="${INK}" stroke-width="3"/>`;
  }
  // tag/stamp
  s += `<rect x="168" y="196" width="22" height="10" rx="2" fill="#B07A1C" opacity=".7"/>`;
  return s;
}
EQ['eq-hook-good'] = hook() + check(340, 220);
EQ['eq-hook-no-latch'] = hook({ latch: 'broken' }) + `<circle cx="232" cy="150" r="44" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-hook-throat-open'] = hook({ open: true }) + P('M 262 168 L 296 150', RED, 3.5) + `<circle cx="282" cy="160" r="40" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>`;
EQ['eq-hook-twisted'] = hook({ twist: true }) + `<circle cx="276" cy="216" r="44" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>` +
  P('M 316 180 a 26 26 0 0 1 -6 48', RED, 3.5) + P('M 304 222 l 6 8 l 8 -6', RED, 3.5);
EQ['eq-eyebolt-shoulder'] = (() => {
  let s = `<rect x="60" y="190" width="280" height="80" rx="6" fill="${STEEL}" stroke="${INK}" stroke-width="4"/><rect x="60" y="190" width="280" height="10" fill="#fff" opacity=".18"/>`;
  s += `<rect x="186" y="196" width="28" height="54" fill="#8C959D" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`; // threaded hole (section)
  s += Array.from({ length: 6 }, (_, i) => `<line x1="186" y1="${202 + i * 8}" x2="214" y2="${206 + i * 8}" stroke="${INK}" stroke-width="1.6"/>`).join('');
  s += `<rect x="160" y="172" width="80" height="20" rx="6" fill="${GALV}" stroke="${INK}" stroke-width="4"/>`; // shoulder
  s += `<rect x="190" y="140" width="20" height="34" fill="${GALV}" stroke="${INK}" stroke-width="4"/>`;
  s += `<circle cx="200" cy="96" r="38" fill="none" stroke="${INK}" stroke-width="22"/><circle cx="200" cy="96" r="38" fill="none" stroke="${GALV}" stroke-width="15"/>`;
  s += P('M 120 190 L 280 190', GREEN, 4) + label(310, 168, 'flush', { size: 18 }) + check(340, 60);
  return s;
})();

/* ---------- people & crane helpers for diagrams ---------- */
function person(x, y, s = 1, o = {}) { // feet at (x,y)
  const vest = o.vest || LIME, hat = o.hat || '#F4F6F7', skin = o.skin || '#C98E62';
  const arm = o.arms || 'down';
  let a = '';
  const L = { down: ['M -14 -78 L -22 -40', 'M 14 -78 L 22 -40'], up: ['M -14 -78 L -30 -118', 'M 14 -78 L 22 -40'], point: ['M -14 -78 L -22 -40', 'M 14 -78 L 54 -86'], pull: ['M -14 -78 L -40 -60', 'M 14 -78 L -30 -54'], radio: ['M -14 -78 L -22 -40', 'M 14 -78 L 16 -100'], both: ['M -14 -78 L -46 -82', 'M 14 -78 L 46 -82'] }[arm];
  a += P(L[0], INK, 11) + P(L[0], o.shirt || STEEL, 7) + P(L[1], INK, 11) + P(L[1], o.shirt || STEEL, 7);
  const ends = L.map(d => d.match(/L (-?\d+) (-?\d+)/).slice(1).map(Number));
  ends.forEach(([ex, ey]) => { a += `<circle cx="${ex}" cy="${ey}" r="6" fill="${o.glove || '#E8B84A'}" stroke="${INK}" stroke-width="2.5"/>`; });
  if (arm === 'radio') a += `<rect x="12" y="-116" width="9" height="18" rx="2" fill="${INK}"/>`;
  let p = `<g transform="translate(${x},${y}) scale(${s})">`;
  p += P('M -8 -44 L -10 -6 M 8 -44 L 10 -6', INK, 12) + P('M -8 -44 L -10 -6 M 8 -44 L 10 -6', '#3A4D63', 8);
  p += `<rect x="-20" y="-8" width="16" height="9" rx="3" fill="#4A3426" stroke="${INK}" stroke-width="2.5"/><rect x="4" y="-8" width="16" height="9" rx="3" fill="#4A3426" stroke="${INK}" stroke-width="2.5"/>`;
  p += `<rect x="-17" y="-88" width="34" height="48" rx="9" fill="${vest}" stroke="${INK}" stroke-width="3"/><rect x="-17" y="-66" width="34" height="5" fill="#E9EEF0"/><rect x="-17" y="-54" width="34" height="5" fill="#E9EEF0"/>`;
  p += a;
  p += `<circle cx="0" cy="-102" r="13" fill="${skin}" stroke="${INK}" stroke-width="3"/>`;
  p += `<path d="M -15 -106 C -15 -126 15 -126 15 -106 Z" fill="${hat}" stroke="${INK}" stroke-width="3"/><path d="M -19 -106 L 19 -106" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  p += `<rect x="-10" y="-102" width="20" height="6" rx="3" fill="#CDEFFC" stroke="${INK}" stroke-width="2"/>`;
  if (o.clip) p += `<rect x="18" y="-80" width="16" height="22" rx="2" fill="#F4F6F7" stroke="${INK}" stroke-width="2.5"/>`;
  return p + '</g>';
}
function mobileCrane(x, y, s, boomAngle, boomLen, o = {}) { // returns {svg, tip}
  const rad = boomAngle * Math.PI / 180, px = x + 70 * s, py = y - 70 * s;
  const tx = px + Math.cos(rad) * boomLen * s * (o.dir || 1), ty = py - Math.sin(rad) * boomLen * s;
  let g = '';
  g += `<rect x="${x - 70 * s}" y="${y - 44 * s}" width="${210 * s}" height="${30 * s}" rx="${6 * s}" fill="${YEL}" stroke="${INK}" stroke-width="3"/>`;
  [-40, 10, 100].forEach(wx => g += `<circle cx="${x + wx * s}" cy="${y - 10 * s}" r="${14 * s}" fill="${INK}"/><circle cx="${x + wx * s}" cy="${y - 10 * s}" r="${6 * s}" fill="${GALV}"/>`);
  g += `<rect x="${x - 50 * s}" y="${y - 84 * s}" width="${120 * s}" height="${42 * s}" rx="${6 * s}" fill="${YEL}" stroke="${INK}" stroke-width="3"/>`;
  g += `<rect x="${x - 70 * s}" y="${y - 92 * s}" width="${34 * s}" height="${50 * s}" rx="${4 * s}" fill="${STEEL}" stroke="${INK}" stroke-width="3"/>`; // counterweight
  g += `<rect x="${x + 70 * s}" y="${y - 80 * s}" width="${36 * s}" height="${36 * s}" rx="${4 * s}" fill="${SKY}" stroke="${INK}" stroke-width="3"/>`; // cab
  g += dbl(`M ${px} ${py} L ${tx} ${ty}`, YEL, 12 * s);
  g += `<circle cx="${px}" cy="${py}" r="${7 * s}" fill="${STEEL}" stroke="${INK}" stroke-width="3"/>`;
  if (o.outriggers) g += P(`M ${x - 60 * s} ${y - 20 * s} L ${x - 90 * s} ${y + 2} M ${x + 130 * s} ${y - 20 * s} L ${x + 160 * s} ${y + 2}`, INK, 6) + `<rect x="${x - 104 * s}" y="${y}" width="${30 * s}" height="6" fill="${WOOD}" stroke="${INK}" stroke-width="2"/><rect x="${x + 146 * s}" y="${y}" width="${30 * s}" height="6" fill="${WOOD}" stroke="${INK}" stroke-width="2"/>`;
  return { svg: g, tip: [tx, ty] };
}
function hookBlock(x, y, s = 1) { return `<rect x="${x - 12 * s}" y="${y}" width="${24 * s}" height="${28 * s}" rx="${4 * s}" fill="${YEL}" stroke="${INK}" stroke-width="3"/>` + dbl(`M ${x} ${y + 28 * s} L ${x} ${y + 38 * s} C ${x} ${y + 52 * s} ${x + 14 * s} ${y + 52 * s} ${x + 14 * s} ${y + 42 * s}`, STEEL, 5 * s); }
function beam(x, y, w, h = 26) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${STEEL}" stroke="${INK}" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="6" fill="#6C7E90" stroke="${INK}" stroke-width="2"/><rect x="${x}" y="${y + h - 6}" width="${w}" height="6" fill="#6C7E90" stroke="${INK}" stroke-width="2"/>`; }
const ground = (y, w = 800) => `<rect x="0" y="${y}" width="${w}" height="${500 - y}" fill="${CON}"/><line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
const sling = (d, color = GALV) => dbl(d, color, 7);
const crane2 = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#E2A21C" stroke-width="5"/>` + dbl(`M ${x} ${y + 16} L ${x} ${y + 34} C ${x} ${y + 56} ${x + 26} ${y + 56} ${x + 26} ${y + 38}`, '#E2A21C', 9);
const hookTop = (x, y = 40) => P(`M ${x} 0 L ${x} ${y}`, INK, 4) + crane2(x, y);

const DG = {};
// hitches
DG['dg-hitch-vertical'] = hookTop(400, 40) + sling('M 413 96 L 413 300') + `<rect x="300" y="300" width="230" height="110" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>` +
  `<circle cx="413" cy="296" r="12" fill="none" stroke="${INK}" stroke-width="7"/>` + `<rect x="400" y="300" width="26" height="14" fill="${STEEL}" stroke="${INK}" stroke-width="2"/>` +
  label(560, 200, 'vertical = 100%', { size: 22 }) + ground(410);
DG['dg-hitch-choker'] = hookTop(400, 40) + sling('M 413 96 L 413 238') +
  `<g>${[0, 1, 2].map(i => `<circle cx="${370 + i * 30}" cy="${290}" r="16" fill="#8E5A3C" stroke="${INK}" stroke-width="3"/>`).join('')}${[0, 1].map(i => `<circle cx="${385 + i * 30}" cy="${264}" r="16" fill="#8E5A3C" stroke="${INK}" stroke-width="3"/>`).join('')}</g>` +
  sling('M 413 238 C 330 248 330 322 400 318 C 450 316 470 260 413 238') + `<circle cx="413" cy="240" r="9" fill="${GALV}" stroke="${INK}" stroke-width="3"/>` +
  label(400, 380, 'bundle end view', { size: 18 }) + label(600, 150, 'choker ≈ 75–80%', { size: 22 }) + P('M 520 158 L 430 236', INK, 3, 'none', 'stroke-dasharray="6 5"') + label(560, 260, 'choke point', { size: 18 }) + ground(430);
DG['dg-hitch-basket'] = hookTop(400, 40) + sling('M 404 96 L 340 220 L 340 360') + sling('M 422 96 L 470 220 L 470 360') +
  `<rect x="290" y="300" width="230" height="60" rx="8" fill="#8C959D" stroke="${INK}" stroke-width="4"/>` + sling('M 340 360 C 340 380 470 380 470 360') +
  label(620, 160, 'legs vertical: 2 × vertical', { size: 20 }) + label(620, 205, '(check D/d)', { size: 18 }) + ground(430);
DG['dg-hitch-bridle'] = hookTop(400, 30) + sling('M 413 86 L 240 300') + sling('M 413 86 L 586 300') + beam(200, 300, 420) +
  `<circle cx="240" cy="296" r="9" fill="${GALV}" stroke="${INK}" stroke-width="3"/><circle cx="586" cy="296" r="9" fill="${GALV}" stroke="${INK}" stroke-width="3"/>` +
  P('M 240 300 L 360 300', INK, 2.5, 'none', 'stroke-dasharray="7 5"') + P('M 310 300 A 70 70 0 0 0 284 246', ORANGE, 4) + label(338, 270, 'angle from horizontal', { size: 16 }) +
  label(150, 200, 'leg tension = (W ÷ 2) × factor', { size: 18, anchor: 'start' }).replace(/x="(-?[\d.]+)" y/, 'x="$1" y') +
  `<g>${label(640, 80, '60° → 1.155', { size: 20 })}${label(640, 120, '45° → 1.414', { size: 20 })}${label(640, 160, '30° → 2.000', { size: 20 })}</g>` + ground(420);
// fix bridle label (start-anchored helper not supported; replace with centered)
DG['dg-hitch-bridle'] = DG['dg-hitch-bridle'].replace(/<rect x="[^"]+" y="[^"]+" width="[^"]+" height="[^"]+" rx="7" fill="#FFFFFF" stroke="#22303C" stroke-width="2"\/><text x="150" y="198"[^<]*<\/text>/, label(400, 470, 'leg tension = (load ÷ 2) × factor', { size: 20 }));
// CG
DG['dg-cg'] = (() => {
  const cgMark = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M ${x} ${y - 14} A 14 14 0 0 1 ${x + 14} ${y} L ${x} ${y} Z M ${x} ${y + 14} A 14 14 0 0 1 ${x - 14} ${y} L ${x} ${y} Z" fill="${INK}"/>`;
  let s = `<line x1="400" y1="30" x2="400" y2="470" stroke="${CON2}" stroke-width="3" stroke-dasharray="8 8"/>`;
  // left: level
  s += P('M 200 0 L 200 40', INK, 4) + crane2(200, 40) + sling('M 213 96 L 120 260') + sling('M 213 96 L 306 260');
  s += `<rect x="90" y="260" width="250" height="70" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/><rect x="250" y="236" width="80" height="24" fill="${STEEL}" stroke="${INK}" stroke-width="3"/>` + cgMark(213, 290) + P('M 213 96 L 213 290', ORANGE, 3, 'none', 'stroke-dasharray="6 5"');
  s += label(213, 400, 'hook over CG: level', { size: 22 }) + check(213, 450, 20);
  // right: tilted
  s += P('M 600 0 L 600 40', INK, 4) + crane2(600, 40);
  s += `<g transform="rotate(14 600 300)">${sling('M 613 96 L 500 262').replace('', '')}</g>`;
  s += `<g transform="rotate(16 613 96)"><line x1="613" y1="96" x2="520" y2="258" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="613" y1="96" x2="520" y2="258" stroke="${GALV}" stroke-width="7" stroke-linecap="round"/><line x1="613" y1="96" x2="706" y2="258" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="613" y1="96" x2="706" y2="258" stroke="${GALV}" stroke-width="7" stroke-linecap="round"/><rect x="490" y="258" width="250" height="70" rx="6" fill="${WOOD}" stroke="${INK}" stroke-width="4"/><rect x="650" y="234" width="80" height="24" fill="${STEEL}" stroke="${INK}" stroke-width="3"/></g>`;
  s = s.replace(/<g transform="rotate\(14 600 300\)">[\s\S]*?<\/g>/, '');
  s += label(600, 400, 'hook off CG: it tilts', { size: 22 }) + cross(600, 450, 20);
  return s;
})();
DG['dg-dd-ratio'] = (() => {
  let s = `<circle cx="330" cy="250" r="110" fill="${STEEL}" stroke="${INK}" stroke-width="4"/><circle cx="330" cy="250" r="110" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="10"/>`;
  s += P('M 160 470 L 160 250 A 170 170 0 0 1 500 250 L 500 470', INK, 52) + P('M 160 470 L 160 250 A 170 170 0 0 1 500 250 L 500 470', GALV, 44);
  s = s.replace(/A 170 170/g, 'A 170 170');
  // put sling hugging pin: pin radius 110, sling centerline radius 134
  s = `<circle cx="330" cy="250" r="110" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>` + P('M 196 470 L 196 250 A 134 134 0 0 1 464 250 L 464 470', INK, 52) + P('M 196 470 L 196 250 A 134 134 0 0 1 464 250 L 464 470', GALV, 44) +
    Array.from({ length: 12 }, (_, i) => `<line x1="${176}" y1="${280 + i * 16}" x2="${216}" y2="${292 + i * 16}" stroke="${STEEL}" stroke-width="3"/>`).join('');
  s += P('M 220 250 L 440 250', ORANGE, 4) + P('M 232 240 L 220 250 L 232 260 M 428 240 L 440 250 L 428 260', ORANGE, 4) + label(330, 236, 'D', { size: 30 });
  s += P('M 120 380 L 170 380 M 222 380 L 260 380', ORANGE, 4) + P('M 160 370 L 170 380 L 160 390 M 232 370 L 222 380 L 232 390', ORANGE, 4) + label(100, 392, 'd', { size: 30 });
  s += label(650, 160, 'D/d = pin ÷ sling', { size: 24 }) + label(650, 220, 'bigger D/d = stronger', { size: 20 }) + label(650, 280, 'tight bend = less capacity', { size: 20 });
  return s;
})();
DG['dg-shackle-load'] = (() => {
  const sh = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(.9) translate(-200,-160)">${shackle()}</g>`;
  let s = `<line x1="400" y1="30" x2="400" y2="470" stroke="${CON2}" stroke-width="3" stroke-dasharray="8 8"/>`;
  s += sh(200, 220, 0) + P('M 200 270 L 200 420', INK, 6) + P('M 186 404 L 200 424 L 214 404', INK, 6) + label(200, 470, 'in line with the body', { size: 20 }) + check(320, 90, 22);
  s += sh(600, 220, 0) + P('M 600 270 L 700 400', INK, 6) + P('M 680 398 L 702 404 L 702 382', INK, 6) + P('M 600 270 L 600 410', INK, 3, 'none', 'stroke-dasharray="7 6"') +
    P('M 600 340 A 70 70 0 0 0 640 322', ORANGE, 4) + label(600, 470, 'side load: reduce rated load', { size: 20 }) + `<circle cx="720" cy="90" r="22" fill="${YEL}" stroke="${INK}" stroke-width="3"/>` + txt(720, 100, '!', { size: 30 });
  return s;
})();
DG['dg-eyebolt-angle'] = (() => {
  const eb = (x, y, s2 = 1, shoulder = true) => `<g transform="translate(${x},${y}) scale(${s2})"><rect x="-90" y="0" width="180" height="60" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>` +
    (shoulder ? `<rect x="-34" y="-16" width="68" height="16" rx="5" fill="${GALV}" stroke="${INK}" stroke-width="4"/>` : '') + `<rect x="-10" y="${shoulder ? -44 : -40}" width="20" height="${shoulder ? 30 : 40}" fill="${GALV}" stroke="${INK}" stroke-width="4"/>` +
    `<circle cx="0" cy="${shoulder ? -76 : -72}" r="30" fill="none" stroke="${INK}" stroke-width="18"/><circle cx="0" cy="${shoulder ? -76 : -72}" r="30" fill="none" stroke="${GALV}" stroke-width="11"/></g>`;
  let s = ground(420);
  s += eb(140, 360) + P('M 140 254 L 60 110', INK, 6) + P('M 62 132 L 58 108 L 80 118', INK, 6) + label(140, 470, 'shouldered, pull in plane of eye', { size: 17 }) + check(240, 120, 20);
  s += eb(400, 360) + `<ellipse cx="400" cy="284" rx="12" ry="30" fill="none" stroke="${INK}" stroke-width="14"/><ellipse cx="400" cy="284" rx="12" ry="30" fill="none" stroke="${GALV}" stroke-width="8"/>`.replace(/^/, '') + P('M 400 254 L 470 110', INK, 6) + P('M 448 116 L 472 108 L 474 132', INK, 6) + label(400, 470, 'out of plane: wrong', { size: 17 }) + cross(500, 120, 20);
  s = s.replace(/(<g transform="translate\(400,360\) scale\(1\)">[\s\S]*?)<circle cx="0" cy="-76" r="30"[^>]*\/><circle cx="0" cy="-76" r="30"[^>]*\/><\/g>/, '$1</g>');
  s += eb(660, 360, 1, false) + P('M 660 254 L 660 110', INK, 6) + P('M 648 132 L 660 108 L 672 132', INK, 6) + label(660, 470, 'plain shank: vertical only', { size: 17 }) + check(740, 120, 20);
  return s;
})();
DG['dg-fall-zone'] = (() => {
  let s = ground(400);
  s += `<polygon points="330,250 470,250 560,400 240,400" fill="${RED}" fill-opacity=".18" stroke="${RED}" stroke-width="3" stroke-dasharray="10 7"/>`;
  s += P('M 400 0 L 400 120', INK, 4) + hookBlock(400, 120) + sling('M 400 172 L 340 238') + sling('M 400 172 L 460 238') + beam(300, 238, 200);
  s += P('M 300 250 Q 220 300 150 392', '#E2D2A8', 3) + P('M 500 250 Q 580 300 640 392', '#E2D2A8', 3);
  s += person(150, 400, 1, { arms: 'pull' }) + person(650, 400, 1, { arms: 'pull' }).replace('translate(650,400) scale(1)', 'translate(650,400) scale(-1,1)');
  s += label(400, 440, 'fall zone: nobody inside', { size: 22, fill: RED }) + label(150, 470, 'tag line', { size: 18 }) + label(650, 470, 'tag line', { size: 18 });
  return s;
})();
DG['dg-swing-radius'] = (() => {
  let s = `<rect x="0" y="0" width="800" height="500" rx="18" fill="${CON}"/>`;
  const cx = 360, cy = 250;
  s += `<circle cx="${cx}" cy="${cy}" r="150" fill="${YEL}" fill-opacity=".14" stroke="${INK}" stroke-width="3" stroke-dasharray="12 8"/>`;
  // carrier + outriggers (plan)
  s += `<rect x="${cx - 120}" y="${cy - 40}" width="240" height="80" rx="8" fill="#E1B12C" stroke="${INK}" stroke-width="3"/>`;
  [[-100, -1], [100, -1], [-100, 1], [100, 1]].forEach(([dx, sg]) => s += P(`M ${cx + dx} ${cy + sg * 40} L ${cx + dx} ${cy + sg * 100}`, INK, 8) + `<rect x="${cx + dx - 18}" y="${cy + sg * 100 - 12}" width="36" height="24" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>`);
  // upperstructure rotated
  s += `<g transform="rotate(-25 ${cx} ${cy})"><rect x="${cx - 130}" y="${cy - 34}" width="170" height="68" rx="8" fill="${YEL}" stroke="${INK}" stroke-width="3"/><rect x="${cx - 146}" y="${cy - 40}" width="40" height="80" rx="6" fill="${STEEL}" stroke="${INK}" stroke-width="3"/>` +
    dbl(`M ${cx + 20} ${cy} L ${cx + 400} ${cy}`, YEL, 18) + `</g>`;
  s += P(`M ${cx} ${cy} L ${cx - 142} ${cy + 48}`, ORANGE, 4) + label(cx - 60, cy + 80, 'counterweight swing', { size: 18 });
  // barricade ring
  for (let a = 0; a < 360; a += 12) { const r = 175, x1 = cx + r * Math.cos(a * Math.PI / 180), y1 = cy + r * Math.sin(a * Math.PI / 180), x2 = cx + r * Math.cos((a + 8) * Math.PI / 180), y2 = cy + r * Math.sin((a + 8) * Math.PI / 180); s += P(`M ${x1} ${y1} L ${x2} ${y2}`, INK, 10) + P(`M ${x1} ${y1} L ${x2} ${y2}`, (a / 12) % 2 ? RED : '#F4F6F7', 6); }
  s += label(640, 440, 'barricade the swing radius', { size: 20 });
  s += person(640, 380, .9, { arms: 'down' });
  return s;
})();
DG['dg-power-line'] = (() => {
  let s = ground(420);
  // poles & line
  s += `<rect x="560" y="70" width="14" height="350" fill="${WOOD}" stroke="${INK}" stroke-width="3"/><rect x="520" y="80" width="94" height="10" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>`;
  s += P('M 520 86 Q 660 110 800 90', INK, 3) + P('M 614 86 Q 700 104 800 96', INK, 3);
  s += `<circle cx="567" cy="88" r="120" fill="${RED}" fill-opacity=".12" stroke="${RED}" stroke-width="3" stroke-dasharray="10 7"/>`;
  s += P('M 567 88 L 447 88', RED, 3) + label(500, 74, '20 ft', { size: 22, fill: RED });
  const c = mobileCrane(140, 420, 1, 42, 300); s += c.svg;
  s += P(`M ${c.tip[0]} ${c.tip[1]} L ${c.tip[0]} ${c.tip[1] + 120}`, INK, 3) + hookBlock(c.tip[0], c.tip[1] + 120, .8);
  s += P('M 0 400 L 800 400', RED, 3, 'none', 'stroke-dasharray="4 10"').replace(/M 0 400 L 800 400/, 'M 430 418 L 760 418') + `<g>${[440, 500, 560, 620, 680, 740].map(x => `<polygon points="${x},404 ${x + 10},418 ${x - 10},418" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;
  s += person(720, 418, 1, { arms: 'radio' }) + label(700, 470, 'dedicated spotter', { size: 18 }) + label(470, 470, 'line of demarcation', { size: 18 });
  return s;
})();
DG['dg-roles'] = (() => {
  let s = ground(420);
  const c = mobileCrane(140, 420, 1, 55, 300); s += c.svg;
  s += P(`M ${c.tip[0]} ${c.tip[1]} L ${c.tip[0]} 230`, INK, 3) + hookBlock(c.tip[0], 230, .8);
  const hx = c.tip[0];
  s += sling(`M ${hx} 270 L ${hx - 60} 320`) + sling(`M ${hx} 270 L ${hx + 60} 320`) + beam(hx - 90, 320, 180, 22);
  s += P(`M ${hx - 90} 332 Q ${hx - 140} 380 ${hx - 160} 400`, '#E2D2A8', 3) + P(`M ${hx + 90} 332 Q ${hx + 140} 380 ${hx + 170} 400`, '#E2D2A8', 3);
  s += person(hx - 165, 420, .85, { arms: 'pull' }) + person(hx + 175, 420, .85, { arms: 'pull' });
  s += person(610, 420, .9, { arms: 'up', vest: ORANGE, hat: ORANGE }) + person(720, 420, .85, { clip: true, hat: '#F4F6F7' });
  s += label(230, 470, 'operator', { size: 18 }) + label(hx - 160, 470, 'tag line', { size: 16 }) + label(hx + 172, 470, 'tag line', { size: 16 }) + label(hx, 210, 'qualified rigger rigs it', { size: 16 }) + label(610, 300, 'signal person', { size: 18 }) + label(730, 470, 'lift director', { size: 16 });
  s += P(`M 600 290 L 250 340`, '#0074E4', 2.5, 'none', 'stroke-dasharray="6 6"');
  return s;
})();

fs.mkdirSync(OUT, { recursive: true });
for (const [k, b] of Object.entries(EQ)) fs.writeFileSync(path.join(OUT, k + '.svg'), svg(400, 300, b));
for (const [k, b] of Object.entries(DG)) fs.writeFileSync(path.join(OUT, k + '.svg'), svg(800, 500, b));
console.log(`wrote ${Object.keys(EQ).length} eq + ${Object.keys(DG).length} dg svgs`);
