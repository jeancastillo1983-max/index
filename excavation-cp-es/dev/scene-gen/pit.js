// Elevator pit excavation — 8 ft deep in sand and old fill, sloped (cross-section).
'use strict';
const X = require('./ex-lib');
const { C, S, r, poly, polyNS, line, rect, circ, path, worker, svgDoc } = X;
const W = 1600, H = 900, HZ = 250, G = 380, F = 636;
const L0 = 330, LT = 520, RT = 900, R1 = 1236;        // left lip, left toe, right toe, right lip (1.5:1 → 384 px at 32 px/ft; cut short at the top)

function pit() {
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  s += X.horizon(HZ, 560, false).replace(/<path d="M[^"]*" stroke="#E0A92B"[^>]*\/>/g, '');
  s += X.farGround(HZ, G, S.grass, S.sand);
  // ---- far ground items ----
  // spoil-set-back-ok: spoil pile well back from the edge
  s += X.spoil(1060, G - 46, 200, 70, S.sandD, S.sand);
  // edge-no-barrier: plank walkway along the back edge, worker carrying a box right at the 8-ft drop, no rail or barricade
  for (let x = 470; x < 880; x += 52) s += rect(x, G - 14, 50, 12, C.wood);
  s += worker(640, G - 14, 0.86, { dir: 1, arms: 'carry', tool: 'box', hat: C.white, shirt: '#6B6F8F', skin: C.skinA }).svg;
  // ---- pit void: back face, ramp, floor ----
  s += polyNS([[L0, G], [R1 + 50, G], [R1 + 50, G + 70], [RT, F], [LT, F]], '#E8D7AC');
  for (let y = G + 30; y < F; y += 44) s += line(L0 + (y - G) * 0.74, y, RT + (F - y) * 1.5, y, 'rgba(120,90,50,.16)', 5);
  s += polyNS([[LT, F - 18], [RT, F - 18], [RT, F], [LT, F]], '#CDB27A');
  // ramp-ok: cleated plank ramp down the back face
  s += polyNS([[600, G + 4], [660, G + 4], [800, F - 18], [740, F - 18]], C.wood, `stroke="${C.ink}" stroke-width="2.5"`);
  for (let t = 0.08; t < 1; t += 0.11) { const ax = 600 + 140 * t, ay = G + 4 + (F - 22 - G) * t; s += line(ax, ay, ax + 60, ay, C.woodD, 4); }
  s += line(600, G + 4, 740, F - 18, C.ink, 2.5) + line(660, G + 4, 800, F - 18, C.ink, 2.5);
  // ---- near section: fill over sand; left face too steep, right face 1.5:1 with an undercut at the crane pad ----
  const sec = `M0 ${G} L${L0} ${G} L${LT} ${F} L${RT} ${F} L${R1} ${G + 54} L${R1 + 60} ${G + 70} L${R1 + 40} ${G + 20} L${R1 + 44} ${G} L1600 ${G} L1600 900 L0 900 Z`;
  s += `<path d="${sec}" fill="#C9AE76" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<clipPath id="pitclip"><path d="${sec}"/></clipPath><g clip-path="url(#pitclip)">`;
  s += polyNS([[0, G], [1600, G], [1600, G + 70], [0, G + 70]], S.fill);
  for (let x = -900; x < 1600; x += 34) s += `<line x1="${x}" y1="900" x2="${x + 500}" y2="${G - 40}" stroke="rgba(34,48,60,.2)" stroke-width="2"/>`;
  for (let i = 0; i < 80; i++) { const x = (i * 97 + 13) % 1600, y = G + 80 + (i * 53) % 440; s += `<ellipse cx="${x}" cy="${y}" rx="${2 + i % 3}" ry="${2 + i % 2}" fill="rgba(34,48,60,.16)"/>`; }
  // groundwater line (dashed)
  s += `<path d="M0 ${G + 9 * 32} L1600 ${G + 9 * 32}" stroke="${S.waterD}" stroke-width="3" stroke-dasharray="18 12"/>`;
  s += `</g>`;
  // seepage-face: water freely seeping from the lower left face, puddle at the toe
  s += polyNS([[L0 + 120, G + 160], [L0 + 190, F - 2], [L0 + 150, F - 2], [L0 + 100, G + 175]], S.wet, 'opacity=".9"');
  for (let i = 0; i < 4; i++) s += `<path d="M${L0 + 112 + i * 16} ${G + 170 + i * 18} q6 20 2 44" stroke="${S.water}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s += X.puddle(LT - 6, F - 8, 170, 18);
  // slope-too-steep: sand raveling off the steep upper left face
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${L0 + 30 + i * 14}" cy="${G + 30 + i * 22}" rx="6" ry="4" fill="${S.sandD}" stroke="${C.ink}" stroke-width="1"/>`;
  s += `<path d="M${L0 + 6} ${G + 6} l40 52 M${L0 + 26} ${G + 4} l44 58" stroke="${S.sandD}" stroke-width="5"/>`;
  // footing-undermined: crane-pad footing at the right lip with the soil cut out from under its corner
  s += rect(R1 + 30, G - 54, 220, 54, '#B9C0C6') + rect(R1 + 44, G, 192, 64, '#A3ABB2');
  s += polyNS([[R1 + 44, G + 64], [R1 + 92, G + 64], [R1 + 60, G + 72]], '#1F1913');
  s += path(`M${R1 + 44} ${G + 2} L${R1 + 44} ${G + 64} L${R1 + 100} ${G + 64} C ${R1 + 90} ${G + 90} ${R1 + 60} ${G + 96} ${R1 + 48} ${G + 76} Z`, '#1F1913');
  // tower crane mast on the pad
  s += `<g stroke="#E0A92B" stroke-width="6">${line(R1 + 100, G - 54, R1 + 100, 0, '#E0A92B', 6)}${line(R1 + 180, G - 54, R1 + 180, 0, '#E0A92B', 6)}</g>`;
  for (let y = G - 54; y > 0; y -= 40) s += line(R1 + 100, y, R1 + 180, y - 40, '#E0A92B', 3);
  // worker-on-face-above: worker raking on the slope directly above a coworker at the toe
  s += worker(1080, F - (1080 - RT) / 1.5 + 2, 1.0, { dir: -1, arms: 'hold', tool: 'rake', hat: C.yellow, shirt: '#8A5F4A', skin: C.skinD, lean: -6 }).svg;
  s += worker(950, F - 4, 1.06, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.white, shirt: '#55708C', skin: C.skinC }).svg;
  // generator-exhaust: generator at the left lip, exhaust rolling down into the pit
  s += X.generator(70, G);
  s += X.plume([[184, G - 96, 16], [214, G - 84, 20], [250, G - 62, 24], [292, G - 34, 26], [340, G - 6, 28], [390, G + 40, 30], [440, G + 90, 32], [480, G + 140, 30], [540, G + 190, 28], [600, G + 220, 26]]);
  return s;
}

module.exports = { pit: () => svgDoc(W, H, X.sky(H, false), pit(), 'Excavación del foso del elevador') };
