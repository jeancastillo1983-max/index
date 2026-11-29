// Excavation scene helpers — flat illustration, docs/BUILD-SPEC.md §8 palette + course soil colors.
// Trench scenes are long-section cutaways: the near wall is cut away so we see into the trench, the far wall
// face, the floor and the people inside; the far ground plane recedes to a horizon.
'use strict';
const L = require('../../../tools/scene-gen/lib');
const { C, r, poly, polyNS, line, rect, circ, path, worker } = L;
const S = { clay: '#9C6B4A', clayL: '#B5835F', clayD: '#7E5539', sand: '#D8C08A', sandD: '#BFA46C', fill: '#8E7F6A', fillD: '#75685A',
  wet: '#6E5A48', top: '#5E4B3A', grass: '#8FAE78', grassD: '#7A9B66', water: '#6FA3C8', waterD: '#4F86AE', asphalt: '#4B5157', asphaltL: '#62696F',
  base: '#A79C8A', box: '#6F7F8E', boxD: '#56636F', boxL: '#8D9CAA' };

function sky(h, wet) {
  return `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wet ? '#AEB9C3' : '#C9DDF0'}"/><stop offset="1" stop-color="${wet ? '#D6DCE1' : '#EAF1F7'}"/></linearGradient>`;
}

// distant Riverside steel frame + trees on the horizon
function horizon(y, x0 = 380, wet = false) {
  let s = '';
  [[0, 30], [90, 46], [170, 36], [1320, 40], [1420, 52], [1520, 34]].forEach(([x, rr]) => { s += `<circle cx="${x + 40}" cy="${y - rr * 0.5}" r="${rr}" fill="${wet ? '#8FA088' : '#9DB78F'}"/>`; });
  // steel frame building (4 stories)
  const bw = 520, bh = 170, bx = x0;
  s += `<rect x="${bx}" y="${y - bh}" width="${bw}" height="${bh}" fill="#C7D1DA"/>`;
  for (let i = 0; i <= 4; i++) s += `<line x1="${bx}" y1="${y - i * bh / 4}" x2="${bx + bw}" y2="${y - i * bh / 4}" stroke="#7F8E9C" stroke-width="${i === 0 ? 0 : 4}"/>`;
  for (let k = 0; k <= 8; k++) s += `<line x1="${bx + k * bw / 8}" y1="${y - bh}" x2="${bx + k * bw / 8}" y2="${y}" stroke="#7F8E9C" stroke-width="4"/>`;
  // tower crane
  s += `<path d="M${bx + bw + 60} ${y} L${bx + bw + 60} ${y - 260} M${bx + bw - 140} ${y - 250} L${bx + bw + 200} ${y - 250}" stroke="#E0A92B" stroke-width="7"/>`;
  s += `<path d="M${bx + bw + 60} ${y - 290} L${bx + bw - 140} ${y - 250} M${bx + bw + 60} ${y - 290} L${bx + bw + 200} ${y - 250}" stroke="#E0A92B" stroke-width="2.5"/>`;
  return s;
}

// far ground plane from horizon to the trench lip
function farGround(y0, y1, color = S.grass, color2 = S.clayL) {
  let s = polyNS([[0, y0], [1600, y0], [1600, y1], [0, y1]], color);
  // worked dirt band near the lip (machine traffic)
  s += polyNS([[0, y1 - 60], [1600, y1 - 70], [1600, y1], [0, y1]], color2, 'opacity=".85"');
  for (let i = 0; i < 26; i++) { const x = (i * 137) % 1600, y = y1 - 20 - (i * 29) % 50; s += `<path d="M${x} ${y} q14 -5 28 0" stroke="${S.clayD}" stroke-width="2" fill="none" opacity=".5"/>`; }
  return s;
}

/* Near soil in section: everything below the lip line g, except the trench void (tx0..tx1, g..fl). */
function section(g, tx0, tx1, fl, o = {}) {
  const top = o.top || S.top, body = o.body || S.clay, deep = o.deep || S.clayD;
  let s = `<path d="M0 ${g} L${tx0} ${g} L${tx0} ${fl} L${tx1} ${fl} L${tx1} ${g} L1600 ${g} L1600 900 L0 900 Z" fill="${body}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  // strata bands
  s += `<path d="M0 ${g} L${tx0} ${g} L${tx0} ${g + 26} L0 ${g + 30} Z" fill="${top}"/><path d="M${tx1} ${g} L1600 ${g} L1600 ${g + 30} L${tx1} ${g + 26} Z" fill="${top}"/>`;
  s += polyNS([[0, fl + 70], [1600, fl + 60], [1600, 900], [0, 900]], deep);
  // cut-face hatching (section convention)
  let hatch = '';
  for (let x = -900; x < 1600; x += 34) hatch += `<line x1="${x}" y1="900" x2="${x + 500}" y2="${g - 40}" stroke="rgba(34,48,60,.13)" stroke-width="2"/>`;
  s += `<clipPath id="secclip"><path d="M0 ${g + 2} L${tx0 - 2} ${g + 2} L${tx0 - 2} ${fl + 2} L${tx1 + 2} ${fl + 2} L${tx1 + 2} ${g + 2} L1600 ${g + 2} L1600 900 L0 900 Z"/></clipPath><g clip-path="url(#secclip)">${hatch}</g>`;
  // pebbles
  for (let i = 0; i < 70; i++) { const x = (i * 97 + 13) % 1600, y = fl + 20 + (i * 53) % (900 - fl - 20); s += `<ellipse cx="${x}" cy="${y}" rx="${3 + i % 4}" ry="${2 + i % 3}" fill="rgba(34,48,60,.18)"/>`; }
  s += `<path d="M0 ${g} L${tx0} ${g} L${tx0} ${fl} L${tx1} ${fl} L${tx1} ${g} L1600 ${g}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  return s;
}

/* Far wall face inside the void + floor strip. */
function farWall(tx0, tx1, g, fl, o = {}) {
  const face = o.face || S.clayL, floorC = o.floor || S.clayD;
  let s = polyNS([[tx0, g], [tx1, g], [tx1, fl], [tx0, fl]], face);
  // bucket tooth scrapes and faint strata
  for (let x = tx0 + 20; x < tx1; x += 46) s += `<line x1="${x}" y1="${g + 30}" x2="${x + 4}" y2="${fl - 30}" stroke="rgba(60,40,25,.18)" stroke-width="3"/>`;
  s += `<line x1="${tx0}" y1="${g + 28}" x2="${tx1}" y2="${g + 26}" stroke="${o.topBand || S.top}" stroke-width="22" opacity=".85"/>`;
  s += `<line x1="${tx0}" y1="${g + (fl - g) * 0.55}" x2="${tx1}" y2="${g + (fl - g) * 0.55}" stroke="rgba(60,40,25,.15)" stroke-width="6"/>`;
  // floor strip (seen slightly from above)
  s += polyNS([[tx0, fl - 22], [tx1, fl - 22], [tx1, fl], [tx0, fl]], floorC);
  s += line(tx0, fl - 22, tx1, fl - 22, 'rgba(34,48,60,.35)', 2);
  return s;
}

function spoil(x, base, w, h, color = S.clayD, light = S.clay) {
  const d = `M${x} ${base} C${x + w * 0.15} ${base - h * 0.5} ${x + w * 0.3} ${base - h} ${x + w * 0.5} ${base - h} C${x + w * 0.72} ${base - h} ${x + w * 0.86} ${base - h * 0.45} ${x + w} ${base} Z`;
  let s = path(d, color);
  s += `<path d="M${x + w * 0.3} ${base - h * 0.75} C${x + w * 0.45} ${base - h * 0.95} ${x + w * 0.6} ${base - h * 0.9} ${x + w * 0.7} ${base - h * 0.7}" stroke="${light}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  for (let i = 0; i < 9; i++) s += `<ellipse cx="${x + w * (0.15 + i * 0.08)}" cy="${base - h * (0.2 + (i % 3) * 0.18)}" rx="7" ry="4" fill="rgba(34,48,60,.22)"/>`;
  return s;
}

// pipe stack (ends toward viewer)
function pipeStack(x, base, n = 3, rr = 22, color = '#2F7D3A') {
  let s = '';
  const rows = [[0, n], [1, n - 1], [2, n - 2]].filter(q => q[1] > 0);
  rows.forEach(([row, cnt]) => {
    for (let i = 0; i < cnt; i++) {
      const cx = x + rr + i * rr * 2 + row * rr, cy = base - rr - row * rr * 1.7;
      s += circ(cx, cy, rr, color) + `<circle cx="${cx}" cy="${cy}" r="${rr * 0.62}" fill="#1E2A22"/>`;
    }
  });
  return s;
}
// pipe lying along the trench (side view)
function pipeSide(x, y, len, d = 26, color = '#2F7D3A') {
  return rect(x, y - d, len, d, color, 'rx="6"') + line(x + 6, y - d + 6, x + len - 6, y - d + 6, 'rgba(255,255,255,.35)', 3)
    + `<ellipse cx="${x + len}" cy="${y - d / 2}" rx="7" ry="${d / 2}" fill="#1E2A22" stroke="${C.ink}" stroke-width="2"/>`;
}

function ladder(x1, y1, x2, y2, w = 30) {
  // side rails from (x1,y1) bottom to (x2,y2) top, rungs between
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = -dy / len * w / 2, uy = dx / len * w / 2;
  let s = '';
  const n = Math.floor(len / 30);
  for (let i = 1; i < n; i++) { const t = i / n, cx = x1 + dx * t, cy = y1 + dy * t; s += line(cx - ux, cy - uy, cx + ux, cy + uy, C.ink, 7) + line(cx - ux, cy - uy, cx + ux, cy + uy, '#C9CED3', 4); }
  [[-1], [1]].forEach(([k]) => { s += line(x1 + ux * k, y1 + uy * k, x2 + ux * k, y2 + uy * k, C.ink, 10) + line(x1 + ux * k, y1 + uy * k, x2 + ux * k, y2 + uy * k, C.yellow, 6); });
  return s;
}

function cone(x, base, h = 46) {
  return path(`M${x - h * 0.32} ${base} L${x - 5} ${base - h} L${x + 5} ${base - h} L${x + h * 0.32} ${base} Z`, C.orange)
    + `<path d="M${x - h * 0.2} ${base - h * 0.42} L${x + h * 0.2} ${base - h * 0.42}" stroke="#F4F6F7" stroke-width="${h * 0.12}"/>`
    + rect(x - h * 0.42, base - 6, h * 0.84, 7, '#2A2F35');
}
function barricade(x, base, w = 120) {
  let s = rect(x + 6, base - 52, 8, 52, '#E9EDEF') + rect(x + w - 14, base - 52, 8, 52, '#E9EDEF');
  s += rect(x, base - 52, w, 16, '#F7F8F6');
  for (let i = 0; i < w; i += 22) s += `<path d="M${x + i} ${base - 36} L${x + i + 11} ${base - 52} L${x + i + 22} ${base - 52} L${x + i + 11} ${base - 36} Z" fill="${C.orange}"/>`;
  s += `<rect x="${x}" y="${base - 52}" width="${w}" height="16" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
  return s;
}
function flagStake(x, base, color) {
  return line(x, base, x, base - 40, '#D8C9A6', 3) + `<path d="M${x} ${base - 40} l20 6 l-20 8 z" fill="${color}" stroke="${C.ink}" stroke-width="1.2"/>`;
}
function paintMark(x, y, color, len = 70) {
  return `<path d="M${x} ${y} l${len} -4" stroke="${color}" stroke-width="7" stroke-linecap="round"/><path d="M${x + len - 12} ${y - 12} l14 8 l-14 8" stroke="${color}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function puddle(x, y, w, h) {
  return `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${h / 2}" fill="${S.water}" stroke="${S.waterD}" stroke-width="2.5"/>`
    + `<path d="M${x + w * 0.25} ${y - h * 0.1} q${w * 0.1} -4 ${w * 0.2} 0 M${x + w * 0.55} ${y + h * 0.1} q${w * 0.1} -4 ${w * 0.2} 0" stroke="#CFE6F5" stroke-width="2.5" fill="none"/>`;
}
function crack(x, y, len, color = '#2A1E15', wid = 4) {
  let d = `M${x} ${y}`; const seg = 8;
  for (let i = 1; i <= seg; i++) d += ` L${r(x + len * i / seg)} ${r(y + (i % 2 ? -5 : 4) + (i % 3) * 1.5)}`;
  return `<path d="${d}" stroke="${color}" stroke-width="${wid}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
}

/* Excavator on the far ground, facing left. Tracks base at (x, base). Boom ends at bucket point (bx, by). */
function excavator(x, base, bx, by, o = {}) {
  const body = o.color || C.yellow;
  let s = '';
  // tracks
  s += `<rect x="${x}" y="${base - 44}" width="250" height="44" rx="22" fill="${C.dark}" stroke="${C.ink}" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) s += circ(x + 24 + i * 40, base - 22, 11, '#59636D');
  // upper structure
  s += path(`M${x + 20} ${base - 50} L${x + 250} ${base - 50} L${x + 250} ${base - 120} L${x + 140} ${base - 120} L${x + 120} ${base - 160} L${x + 20} ${base - 160} Z`, body);
  s += rect(x + 30, base - 152, 80, 92, '#BFD6E6');                       // cab glass
  s += line(x + 70, base - 152, x + 70, base - 60, C.ink, 3);
  s += rect(x + 170, base - 110, 70, 14, '#3A4550');                       // counterweight grill
  s += `<text x="${x + 190}" y="${base - 70}" font-family="Arial Black, Arial" font-size="16" fill="${C.ink}">UP</text>`;
  // boom: pivot → elbow → bucket
  const px = x + 40, py = base - 100;
  const ex = o.elbowX != null ? o.elbowX : (px + bx) / 2 - 30, ey = o.elbowY != null ? o.elbowY : Math.min(py, by) - 170;
  s += line(px, py, ex, ey, C.ink, 30) + line(px, py, ex, ey, body, 22);
  s += line(ex, ey, bx, by - 30, C.ink, 22) + line(ex, ey, bx, by - 30, body, 15);
  s += line(px + 10, py - 20, ex + 4, ey + 24, '#9AA3AB', 6);              // hydraulic cylinder
  s += circ(ex, ey, 10, C.dark) + circ(px, py, 10, C.dark);
  // bucket (teeth down/left), optional load
  s += path(`M${bx - 30} ${by - 34} L${bx + 26} ${by - 34} Q${bx + 34} ${by + 8} ${bx + 4} ${by + 22} L${bx - 34} ${by + 22} Q${bx - 44} ${by - 8} ${bx - 30} ${by - 34} Z`, '#5C6670');
  for (let i = 0; i < 4; i++) s += path(`M${bx - 32 + i * 12} ${by + 22} l4 10 l4 -10 Z`, '#8C959D');
  if (o.load) s += spoil(bx - 36, by - 32, 72, 26, S.clayD, S.clay);
  // operator in the cab (hard hat + glasses)
  s += circ(x + 58, base - 110, 13, C.skinA) + `<path d="M${x + 43} ${base - 114} Q${x + 44} ${base - 136} ${x + 58} ${base - 137} Q${x + 72} ${base - 136} ${x + 73} ${base - 114} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>`
    + `<rect x="${x + 44}" y="${base - 113}" width="13" height="5" rx="2" fill="${C.lens}" stroke="${C.ink}" stroke-width="1.6"/>`
    + `<path d="M${x + 46} ${base - 96} L${x + 70} ${base - 96} L${x + 72} ${base - 74} L${x + 44} ${base - 74} Z" fill="${C.lime}" stroke="${C.ink}" stroke-width="2"/>`;
  return s;
}

/* Dump truck seen from the side, rear toward the left. Rear wheel center x = rx, ground = base. */
function dumpTruck(rx, base, o = {}) {
  let s = '';
  const x = rx - 60;
  s += path(`M${x} ${base - 150} L${x + 230} ${base - 150} L${x + 230} ${base - 60} L${x + 20} ${base - 60} Z`, o.color || '#C8574A');   // dump body
  for (let i = 1; i < 4; i++) s += line(x + i * 56, base - 146, x + i * 56, base - 64, 'rgba(0,0,0,.2)', 4);
  s += rect(x + 240, base - 160, 100, 100, '#E8E2D0');                    // cab
  s += rect(x + 262, base - 148, 60, 40, '#BFD6E6');
  s += rect(x - 4, base - 62, 360, 16, C.dark);                           // frame
  [rx, rx + 70, rx + 250].forEach(cx => { s += circ(cx, base - 26, 26, '#2A2F35') + circ(cx, base - 26, 10, '#9AA3AB'); });
  if (o.load) s += spoil(x + 10, base - 150, 210, 30, S.clayD, S.clay);
  // backup lights
  s += rect(x - 8, base - 100, 8, 16, '#F7F8F6');
  return s;
}

function generator(x, base) {
  let s = rect(x, base - 70, 150, 64, C.yellow) + rect(x + 14, base - 60, 70, 40, '#3A4550');
  s += circ(x + 22, base - 6, 9, C.dark) + circ(x + 128, base - 6, 9, C.dark);
  s += rect(x + 104, base - 92, 12, 24, '#59636D');                       // exhaust stack
  for (let k = 0; k < 6; k++) s += line(x + 20 + k * 10, base - 56, x + 20 + k * 10, base - 24, '#59636D', 3);
  return s;
}
// gray exhaust plume flowing from (x,y) along a path into the excavation
function plume(points) {
  let s = '';
  points.forEach(([x, y, rr], i) => { s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="#7F8890" opacity="${0.55 - i * 0.035}"/>`; });
  return s;
}

function pump(x, base, running) {
  let s = rect(x, base - 40, 70, 40, '#2F6DB5') + circ(x + 18, base - 20, 12, '#9AA3AB');
  s += rect(x + 46, base - 56, 10, 16, '#59636D');
  if (running) s += `<path d="M${x + 60} ${base - 50} q8 -8 16 0 q8 8 16 0" stroke="#7F8890" stroke-width="3" fill="none"/>`;
  return s;
}

/* Trench box far panel seen from inside (near panel cut away). */
function trenchBox(x0, x1, top, bottom, o = {}) {
  let s = rect(x0, top, x1 - x0, bottom - top, S.box);
  for (let x = x0 + 30; x < x1 - 10; x += 60) s += line(x, top + 6, x, bottom - 6, S.boxD, 6);
  s += line(x0, top + 14, x1, top + 14, S.boxL, 5) + line(x0, bottom - 14, x1, bottom - 14, S.boxL, 5);
  // spreaders (cut, toward viewer) — two levels, at each end
  [x0 + 40, x1 - 40].forEach(sx => [top + (bottom - top) * 0.25, top + (bottom - top) * 0.68].forEach(sy => {
    s += circ(sx, sy, 16, '#9AA3AB') + circ(sx, sy, 8, '#59636D');
  }));
  // end edges (panel thickness)
  s += rect(x0 - 10, top - 4, 14, bottom - top + 4, S.boxD) + rect(x1 - 4, top - 4, 14, bottom - top + 4, S.boxD);
  // data plate
  s += rect(x0 + 70, top + 30, 54, 34, '#E7EAEC') + line(x0 + 78, top + 40, x0 + 116, top + 40, '#7C8790', 2) + line(x0 + 78, top + 48, x0 + 110, top + 48, '#7C8790', 2) + line(x0 + 78, top + 56, x0 + 104, top + 56, '#7C8790', 2);
  // lifting eyes
  [x0 + 60, x1 - 60].forEach(lx => { s += `<path d="M${lx - 10} ${top} q10 -18 20 0" fill="none" stroke="${C.ink}" stroke-width="5"/>`; });
  return s;
}

module.exports = Object.assign({}, L, { S, sky, horizon, farGround, section, farWall, spoil, pipeStack, pipeSide, ladder, cone, barricade, flagStake, paintMark, puddle, crack, excavator, dumpTruck, generator, plume, pump, trenchBox });
