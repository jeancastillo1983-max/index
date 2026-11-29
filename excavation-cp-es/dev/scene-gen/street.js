// Riverside Avenue sanitary tie-in — 11 ft deep, trench box, lane closure.
'use strict';
const X = require('./ex-lib');
const { C, S, r, poly, polyNS, line, rect, circ, path, worker, svgDoc } = X;
const W = 1600, H = 900, HZ = 214, G = 372, F = 702, T0 = 300, T1 = 1640;
const B0 = 560, B1 = 1080, BT = F - 240;                 // 8-ft box in an 11-ft trench (30 px/ft)

function car(x, y, s, color) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${path('M0 0 L0 -26 L24 -30 L44 -54 L120 -54 L144 -30 L176 -26 L176 0 Z', color)}`
    + `${rect(52, -50, 30, 20, '#BFD6E6')}${rect(88, -50, 30, 20, '#BFD6E6')}${circ(36, 2, 16, '#2A2F35')}${circ(140, 2, 16, '#2A2F35')}</g>`;
}

function street() {
  let s = `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  // buildings across the avenue
  [[0, 90, 260, '#C9B9A3'], [270, 120, 200, '#B7C3CC'], [480, 70, 300, '#D2C6B4'], [1120, 100, 240, '#BFC9D1'], [1370, 80, 240, '#CDBFA9']].forEach(([x, y, w, c]) => {
    s += rect(x, y, w, HZ - y, c);
    for (let yy = y + 20; yy < HZ - 20; yy += 34) for (let xx = x + 18; xx < x + w - 30; xx += 44) s += `<rect x="${xx}" y="${yy}" width="24" height="18" fill="#8FA9BE"/>`;
  });
  s += X.horizon(HZ, 800, false).replace(/<circle[^>]*\/>/g, '');
  // the avenue: sidewalk, open lane, cone taper, closed lane (work zone)
  s += polyNS([[0, HZ], [W, HZ], [W, HZ + 14], [0, HZ + 14]], '#C9CCC8');
  s += polyNS([[0, HZ + 14], [W, HZ + 14], [W, G], [0, G]], S.asphalt);
  s += `<path d="M0 ${HZ + 62} L${W} ${HZ + 62}" stroke="#F1D04B" stroke-width="5" stroke-dasharray="44 30"/>`;
  s += polyNS([[0, HZ + 96], [W, HZ + 96], [W, G], [0, G]], S.asphaltL);
  // open-lane traffic
  s += car(60, HZ + 58, 0.62, '#3B7DD8') + car(1290, HZ + 56, 0.6, '#E9EDEF');
  // cones along the closure line
  for (let x = 20; x < W; x += 110) s += X.cone(x, HZ + 100, 36);
  // paint-marks-ok: yellow gas marks + white outline on the pavement, right
  s += X.paintMark(1330, G - 40, '#FFC629', 90) + X.paintMark(1450, G - 44, '#FFC629', 90);
  s += `<path d="M1310 ${G - 70} L1590 ${G - 74}" stroke="#F7F8F6" stroke-width="4" stroke-dasharray="14 10"/>`;
  s += `<text x="1384" y="${G - 52}" font-family="Arial Black, Arial" font-size="20" fill="#FFC629">G</text>`;
  // no-hivis-traffic: flagger at the lane edge, no vest
  s += worker(214, HZ + 122, 0.82, { dir: 1, arms: 'point', vest: false, hat: C.white, shirt: '#7D8B99', skin: C.skinC }).svg;
  s += line(260, HZ + 64, 260, HZ + 30, C.ink, 4) + `<polygon points="244,${HZ + 14} 276,${HZ + 14} 276,${HZ + 40} 244,${HZ + 40}" fill="#D7312B" stroke="${C.ink}" stroke-width="2"/>`;
  // truck-at-edge: loaded dump truck parked with its wheels at the lip, no stop log, no spotter
  s += X.dumpTruck(660, G - 2, { load: true, color: '#C8574A' });
  // ---- trench ----
  s += X.farWall(T0, T1, G, F, { face: S.sand, floor: S.sandD, topBand: S.fillD });
  // asphalt + base edge on the far lip
  s += polyNS([[T0, G], [T1, G], [T1, G + 16], [T0, G + 16]], S.asphalt) + polyNS([[T0, G + 16], [T1, G + 16], [T1, G + 34], [T0, G + 34]], S.base);
  // gas-line-unsupported: exposed yellow gas main running along the far wall, sagging, nothing under it
  s += polyNS([[1220, G + 60], [1600, G + 60], [1600, G + 150], [1220, G + 150]], '#9E8A62');
  s += `<path d="M1220 ${G + 82} C 1330 ${G + 112} 1460 ${G + 116} 1600 ${G + 84}" stroke="${C.ink}" stroke-width="24" fill="none"/><path d="M1220 ${G + 82} C 1330 ${G + 112} 1460 ${G + 116} 1600 ${G + 84}" stroke="${C.yellow}" stroke-width="17" fill="none"/>`;
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${1270 + i * 54}" cy="${G + 170 + (i % 2) * 40}" rx="9" ry="6" fill="${S.sandD}"/>`;
  // box-too-short: 8-ft box in an 11-ft cut — 3 ft of vertical sand above the box, not sloped back
  s += X.trenchBox(B0, B1, BT, F);
  s += `<path d="M${B0 + 260} ${G + 36} L${B0 + 262} ${BT - 4} M${B0 + 330} ${G + 40} L${B0 + 334} ${BT - 4} M${B0 + 400} ${G + 36} L${B0 + 398} ${BT - 4} M${B0 + 470} ${G + 40} L${B0 + 472} ${BT - 4}" stroke="${S.sandD}" stroke-width="4"/>`;
  // gap-behind-box: open void between the panel and the wall, sand trickling in
  s += polyNS([[B0 - 4, BT - 2], [B0 + 240, BT - 2], [B0 + 240, BT + 12], [B0 - 4, BT + 16]], '#15100C');
  s += path(`M${B0 + 20} ${BT - 2} C ${B0 + 60} ${BT - 60} ${B0 + 150} ${BT - 70} ${B0 + 220} ${BT - 2} Z`, '#2A2016');
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${B0 + 50 + i * 30}" cy="${BT - 18 - (i % 2) * 14}" rx="7" ry="5" fill="${S.sandD}"/>`;
  // pipe on the floor running out of the box
  s += X.pipeSide(600, F - 12, 700, 34, '#2F7D3A');
  // worker inside the box
  s += worker(760, F - 6, 1.06, { dir: 1, pose: 'kneel', arms: 'kneel', hat: C.white, shirt: '#55708C', skin: C.skinB }).svg;
  // ladder-in-box-ok: ladder inside the box, top 3 ft above the landing
  s += X.ladder(1010, F - 20, 1030, G - 92, 30);
  // worker-outside-box: Nina setting pipe beyond the open end of the box
  s += worker(1190, F - 6, 1.06, { dir: -1, arms: 'hold', hat: C.orange, shirt: '#2F6DB5', skin: '#E2B08C' }).svg;
  // ---- near section: asphalt over base over old fill; left end undermined ----
  s += X.section(G, T0, T1, F, { top: S.base, body: S.fill, deep: S.fillD });
  // undermine the pavement at the left end: cavity under the asphalt slab
  s += path(`M${T0 + 2} ${G + 16} L${T0 - 90} ${G + 16} C ${T0 - 110} ${G + 60} ${T0 - 70} ${G + 110} ${T0 + 2} ${G + 130} Z`, '#1F1913');
  s += polyNS([[0, G], [T0 - 100, G], [T0 - 100, G + 16], [0, G + 16]], S.asphalt);
  s += rect(T0 - 104, G - 1, 104 + 58, 18, S.asphalt);                 // slab cantilevered over the cut
  s += rect(T0 - 104, G + 17, 104 + 30, 10, S.base);
  s += X.crack(T0 - 140, G + 6, 50, '#15100C', 3);
  // a few chunks of base that have dropped into the trench
  s += `<ellipse cx="${T0 + 40}" cy="${F - 14}" rx="18" ry="10" fill="${S.base}" stroke="${C.ink}" stroke-width="2"/><ellipse cx="${T0 + 70}" cy="${F - 10}" rx="12" ry="8" fill="${S.base}" stroke="${C.ink}" stroke-width="2"/>`;
  return s;
}

module.exports = { street: () => svgDoc(W, H, X.sky(H, false), street(), 'Conexión sanitaria en Riverside Avenue'), G, F };
