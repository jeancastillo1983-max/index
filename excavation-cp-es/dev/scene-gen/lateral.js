// Storm lateral, north lot — 6½ ft deep in stiff clay (and the morning after the storm).
'use strict';
const X = require('./ex-lib');
const { C, S, r, poly, polyNS, line, rect, circ, path, worker, svgDoc } = X;
const W = 1600, H = 900, HZ = 250, G = 470, F = 678, T0 = 120, T1 = 1480;

function base(wet) {
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  if (wet) s += `<g opacity=".55">${[[200, 90, 120], [520, 60, 160], [980, 100, 140], [1350, 70, 130]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="34" fill="#9AA6B1"/>`).join('')}</g>`;
  s += X.horizon(HZ, 420, wet);
  s += X.farGround(HZ, G, wet ? '#7F9C6C' : S.grass, wet ? '#8A6045' : S.clayL);
  return s;
}

function lateral() {
  let s = base(false);
  // ---- far surface, left → right ----
  // no-egress: the only ladder is lying in the grass, far from the work
  s += X.ladder(70, 412, 250, 392, 26);
  // spoil-at-edge: big pile right on the lip
  s += X.spoil(262, G + 2, 330, 118);
  // tension crack parallel to the lip
  s += X.crack(636, 448, 200, '#2A1E15', 4.5) + X.crack(640, 452, 196, 'rgba(255,255,255,.25)', 1.5);
  // pipe stacked on the lip, no chocks
  s += X.pipeStack(880, G, 3, 24);
  // excavator, bucket loaded over the trench
  s += X.excavator(1250, 458, 1196, 432, { load: true, elbowX: 1170, elbowY: 250 });
  // decoy: cones + barricade at the right end (beyond the trench)
  // ---- trench ----
  s += X.farWall(T0, T1, G, F);
  // water-pooling: water on the floor, pump sitting idle on the surface hose dangling
  s += X.puddle(170, F - 10, 330, 26);
  for (let i = 0; i < 5; i++) s += `<path d="M${190 + i * 60} ${G + 120 + (i % 2) * 20} q4 22 0 44" stroke="${S.waterD}" stroke-width="4" fill="none" opacity=".8"/>`;
  // pipe being laid along the floor
  s += X.pipeSide(560, F - 12, 360, 30);
  // unprotected-walls: two workers in a vertical 6½-ft cut, no box, no slope
  s += worker(660, F - 10, 1.08, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.white, shirt: '#2F6DB5', skin: C.skinC }).svg;
  s += worker(770, F - 6, 1.1, { dir: -1, arms: 'hold', hat: '#3DAA4F', shirt: '#F26B1D', skin: '#C98E62' }).svg;
  // under-bucket: laborer directly under the swinging bucket
  s += worker(1206, F - 6, 1.1, { dir: -1, arms: 'reachup', hat: C.yellow, shirt: '#6B4E3A', skin: C.skinB }).svg;
  // near soil in section
  s += X.section(G, T0, T1, F);
  // locate marks decoy on the near-left ground + flags
  s += X.paintMark(8, G - 8, '#3DAA4F', 70);
  s += X.flagStake(26, G - 2, '#3DAA4F') + X.flagStake(66, G - 2, '#3DAA4F') + X.flagStake(100, G - 2, '#FFC629');
  // cones + barricade right end
  s += X.cone(1508, G) + X.cone(1580, G) + X.barricade(1494, G - 2, 100);
  return s;
}

function lateralRain() {
  let s = base(true);
  const B0 = 520, B1 = 1060, BT = F - 8 * 26;          // box 8 ft panels (26 px/ft at this depth)
  // spoil-slid: spoil slumped down toward the lip (wet, flattened)
  s += path(`M200 ${G + 2} C 240 ${G - 34} 330 ${G - 52} 410 ${G - 34} C 470 ${G - 20} 500 ${G - 6} 520 ${G + 2} Z`, S.wet);
  s += path(`M470 ${G - 2} C 490 ${G + 6} 500 ${G + 24} 488 ${G + 40} C 470 ${G + 30} 452 ${G + 10} 470 ${G - 2} Z`, S.wet);
  for (let i = 0; i < 4; i++) s += `<ellipse cx="${492 + i * 6}" cy="${G + 54 + i * 26}" rx="8" ry="6" fill="#4E3A2B"/>`;
  s += `<path d="M250 ${G} q40 -10 80 4 q40 10 90 -2" stroke="#4A3A2C" stroke-width="5" fill="none"/>`;
  // crack-widened: wide open crack back from the lip, water in it
  s += `<path d="M640 444 L680 438 L720 446 L760 437 L800 445 L840 438" stroke="#1E150F" stroke-width="11" fill="none" stroke-linejoin="round"/>`;
  s += `<path d="M646 444 L680 440 L720 446" stroke="${S.waterD}" stroke-width="3" fill="none"/>`;
  // puddles on the surface
  s += X.puddle(940, 430, 120, 14) + X.puddle(80, 440, 90, 12);
  // excavator parked, bucket down on the ground
  s += X.excavator(1250, 458, 1220, 430, { elbowX: 1200, elbowY: 300 });
  // ---- trench ----
  s += X.farWall(T0, T1, G, F, { face: '#A47452', floor: S.wet, topBand: '#4F3E30' });
  // box-shifted: box panel tilted; gap opened at the top-left
  s += `<g transform="rotate(-3 ${B0} ${F})">${X.trenchBox(B0, B1, BT, F)}</g>`;
  s += polyNS([[B0 - 6, BT - 8], [B0 + 90, BT - 6], [B0 + 90, BT + 4], [B0 + 4, BT + 22]], '#1E150F');
  // water-in-box: standing water in the bottom of the box
  s += polyNS([[B0 + 10, F - 40], [B1 - 20, F - 40], [B1 - 20, F - 4], [B0 + 10, F - 4]], S.water, `opacity=".85"`);
  s += line(B0 + 10, F - 40, B1 - 20, F - 40, S.waterD, 3);
  // ladder-ok: ladder inside the box extending ~3 ft above grade
  s += X.ladder(980, F - 30, 1000, G - 80, 30);
  // sloughing-face: a slab of the far wall has fallen onto the floor (left, open trench)
  s += path(`M190 ${G + 34} C 240 ${G + 20} 330 ${G + 24} 370 ${G + 44} C 380 ${G + 90} 350 ${G + 140} 300 ${G + 150} C 250 ${G + 150} 200 ${G + 120} 190 ${G + 34} Z`, '#4A3528');
  s += `<path d="M200 ${G + 44} C 250 ${G + 34} 320 ${G + 36} 360 ${G + 52}" stroke="#2E2118" stroke-width="5" fill="none"/>`;
  s += path(`M170 ${F - 6} C 200 ${F - 70} 330 ${F - 80} 400 ${F - 6} Z`, S.wet);
  for (let i = 0; i < 7; i++) s += `<ellipse cx="${200 + i * 28}" cy="${F - 24 - (i % 3) * 12}" rx="12" ry="7" fill="#4E3A2B"/>`;
  // bulging-wall: far wall bulging beyond the open end of the box
  s += `<ellipse cx="1235" cy="${G + 110}" rx="85" ry="72" fill="#B98762" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<ellipse cx="1215" cy="${G + 92}" rx="40" ry="28" fill="#CB9A73"/>`;
  s += `<path d="M1235 ${G + 110} l-50 -40 M1235 ${G + 110} l60 -34 M1235 ${G + 110} l-58 44 M1235 ${G + 110} l52 50 M1235 ${G + 110} l4 -66" stroke="#3A2A1F" stroke-width="3.5"/>`;
  s += `<path d="M1170 ${F - 8} q20 -26 40 -4 q16 -18 34 0 Z" fill="#8E6145" stroke="${C.ink}" stroke-width="2"/>`;
  // pump-running-ok: pump on the surface running, discharge hose led away from the trench
  s += X.pump(1440, G - 6, true);
  s += `<path d="M1450 ${G - 30} C 1420 ${G - 80} 1500 ${G - 110} 1560 ${G - 120}" fill="none" stroke="#3A4550" stroke-width="7"/>`;
  s += `<path d="M1470 ${G - 10} C 1474 ${G + 80} 1440 ${F - 80} 1430 ${F - 16}" fill="none" stroke="#3A4550" stroke-width="7"/>`;
  // Tasha at the lip with the inspection log, before anyone goes in
  s += worker(70, G - 2, 1.0, { dir: 1, arms: 'hold', tool: 'clipboard', hat: C.white, sticker: true, shirt: '#2B3A4A', skin: '#8A5A3C' }).svg;
  // near soil in section (wet)
  s += X.section(G, T0, T1, F, { top: '#4F3E30', body: '#8E6145', deep: '#6E4B34' });
  // rain streaks
  let rain = ''; for (let i = 0; i < 90; i++) { const x = (i * 173) % 1600, y = (i * 97) % 420; rain += `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + 26}" stroke="#E8EEF3" stroke-width="2" opacity=".55"/>`; }
  s += rain;
  return s;
}

module.exports = {
  lateral: () => svgDoc(W, H, X.sky(H, false), lateral(), 'Zanja del lateral pluvial, lote norte'),
  lateralRain: () => svgDoc(W, H, X.sky(H, true), lateralRain(), 'Zanja del lateral pluvial, la mañana después de la tormenta'),
  G, F, T0, T1
};
