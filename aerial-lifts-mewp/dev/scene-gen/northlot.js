// Riverside north lot: curtain-wall work from boom lifts (M4 spot-the-hazard scene).
//   node aerial-lifts-mewp/dev/scene-gen/northlot.js [--png <dir>]
// Writes aerial-lifts-mewp/assets/art/scene-northlot.svg. With --png also renders the scene and a debug overlay
// of the hazard boxes from dev/scenes/northlot.js (for checking that boxes sit on the hazards).
'use strict';
const fs = require('fs'), pth = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, poly, polyNS, line, rect, circ, path, worker, svgDoc, r } = L;

const W = 1600, H = 900;
const ART = pth.join(__dirname, '..', '..', 'assets', 'art');
const ORANGE = C.orange, YELLOW = C.yellow;

/* ---------- helpers ---------- */
// thick boom section between two points
function beam(x1, y1, x2, y2, w, fill) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), nx = -dy / len * w / 2, ny = dx / len * w / 2;
  return poly([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]], fill)
    + line(x1 + nx * 0.5, y1 + ny * 0.5, x2 + nx * 0.5, y2 + ny * 0.5, 'rgba(255,255,255,.35)', 2);
}
function wheel(x, y, rr, sunk = 0) {
  return circ(x, y + sunk, rr, '#2B333B') + circ(x, y + sunk, rr * 0.45, '#8C959D');
}
// MEWP chassis; feet (ground contact) at y. Returns svg + turntable point
function chassis(x, y, w, color, o = {}) {
  const h = 46, wr = 22;
  let s = '';
  s += wheel(x + 30, y - wr, wr, o.sinkRear || 0) + wheel(x + w - 30, y - wr, wr, o.sinkFront || 0);
  s += rect(x, y - wr - h + 8, w, h, color, 'rx="6"');
  s += rect(x + 10, y - wr - h + 16, w * 0.32, 16, '#2E3A46', 'rx="3"');       // grille/vent
  s += `<rect x="${r(x + w - 40)}" y="${r(y - wr - h + 18)}" width="24" height="12" rx="2" fill="#F7F8F6" stroke="${C.ink}" stroke-width="1.5"/>`; // decal
  // counterweight + turntable
  s += rect(x + w * 0.18, y - wr - h - 22, w * 0.5, 34, color, 'rx="5"');
  s += rect(x + w * 0.2, y - wr - h - 14, w * 0.46, 6, 'rgba(0,0,0,.18)');
  const tt = [x + w * 0.45, y - wr - h - 18];
  return { svg: s, tt };
}
// work platform (basket). feet level y, left x, width w. Returns svg parts drawn behind/front + anchor point
function basket(x, y, w, color, sc = 0.72) {
  const rail = Math.round(90 * sc), mid = Math.round(45 * sc);
  const back = rect(x + 8, y - rail - 6, w - 16, 4, '#5F6E7C');                          // back top rail (behind people)
  let front = '';
  front += rect(x - 4, y - 2, w + 8, 12, color, 'rx="2"');                                // floor/toe board
  front += line(x, y - rail, x + w, y - rail, C.ink, 7) + line(x, y - rail, x + w, y - rail, '#C9CED3', 4);
  front += line(x, y - mid, x + w, y - mid, C.ink, 6) + line(x, y - mid, x + w, y - mid, '#C9CED3', 3);
  [0, w / 2, w].forEach(px => { front += line(x + px, y - rail, x + px, y + 2, C.ink, 7) + line(x + px, y - rail, x + px, y + 2, '#C9CED3', 4); });
  // control box on the front rail
  front += rect(x + w * 0.6, y - rail - 4, 30, 20, '#2E3A46', 'rx="3"') + circ(x + w * 0.62 + 20, y - rail + 1, 3.5, '#E8492A');
  return { back, front, anchor: [x + 12, y - 4] };
}
// D-shaped anchor eye on platform floor
const eye = (x, y) => `<path d="M${r(x - 5)} ${r(y)} q5 -12 10 0" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
// lanyard with shock pack
function lanyard(a, b, color = '#2F6DB5') {
  const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + 14;
  return `<path d="M${r(a[0])} ${r(a[1])} Q${r(mx)} ${r(my)} ${r(b[0])} ${r(b[1])}" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M${r(a[0])} ${r(a[1])} Q${r(mx)} ${r(my)} ${r(b[0])} ${r(b[1])}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`
    + `<rect x="${r((a[0] + mx) / 2 - 5)}" y="${r((a[1] + my) / 2 - 7)}" width="10" height="14" rx="3" fill="#1F3A57" stroke="${C.ink}" stroke-width="1.5"/>`
    + circ(b[0], b[1], 4, '#C9CED3');
}
function cone(x, y, s = 1) {
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${s})"><path d="M-10 0 L-3 -30 L3 -30 L10 0 Z" fill="${ORANGE}" stroke="${C.ink}" stroke-width="2"/><path d="M-6.5 -14 L6.5 -14 L5 -20 L-5 -20Z" fill="#F7F8F6"/><rect x="-14" y="-2" width="28" height="5" rx="1" fill="${ORANGE}" stroke="${C.ink}" stroke-width="2"/></g>`;
}

/* ---------- scene ---------- */
function northlot() {
  let s = '';
  // sky + far trees
  s += `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  s += `<path d="M0 560 Q60 520 120 548 T260 540 T420 548 T600 540 L600 640 L0 660 Z" fill="#9FB596"/>`;
  s += `<path d="M0 590 Q90 560 170 585 T330 580 T520 590 L600 600 L600 660 L0 680 Z" fill="#88A07F"/>`;

  // ---------------- building north face (x 600–1600, ground 600, roof 92) ----------------
  const BX = 600, GY = 600, FL = [600, 473, 346, 219, 92];
  s += rect(BX, 86, 1000, 514, '#D7DEE4');                                                    // back (interior dark-ish)
  s += polyNS([[BX + 2, 92], [1600, 92], [1600, 598], [BX + 2, 598]], '#55616D');                 // open interior
  // glazing installed: floors 1–2 all bays except canopy bay, floor 3 east bays
  const bays = [600, 800, 1000, 1200, 1400, 1600];
  for (let b = 0; b < 5; b++) for (let f = 0; f < 4; f++) {
    const x0 = bays[b], x1 = bays[b + 1], y0 = FL[f + 1], y1 = FL[f];
    const glazed = (f <= 1) || (f === 2 && b >= 3);
    if (glazed) {
      s += polyNS([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], C.glass);
      s += `<path d="M${x0 + 20} ${y1 - 10} L${x0 + 70} ${y0 + 12}" stroke="#DDEEFA" stroke-width="10" opacity=".55"/>`;
      for (let m = 1; m < 4; m++) s += line(x0 + (x1 - x0) * m / 4, y0, x0 + (x1 - x0) * m / 4, y1, '#6E7F8F', 4);
      s += line(x0, (y0 + y1) / 2, x1, (y0 + y1) / 2, '#6E7F8F', 3);
    } else {
      // open steel: diagonal brace hint inside
      s += polyNS([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#4C5864');
      s += line(x0 + 10, y1 - 8, x1 - 10, y0 + 22, '#3E4954', 5);
    }
  }
  // spandrel beams + columns
  FL.forEach(y => { s += rect(BX - 4, y - 10, 1008, 18, C.steel); s += line(BX - 4, y - 4, 1604, y - 4, C.steelL, 3); });
  bays.forEach(x => { s += rect(x - 11, 86, 22, 514, C.steel); s += line(x - 5, 86, x - 5, 600, C.steelL, 3); });
  // roof parapet
  s += rect(BX - 6, 74, 1012, 16, '#8C959D');
  // flagpole + flag straight out (wind) + windsock
  s += line(1490, 74, 1490, 6, '#9AA3AB', 6);
  s += `<path d="M1493 12 L1576 16 L1572 34 L1578 52 L1493 50 Z" fill="#E8492A" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += `<path d="M1493 25 L1574 29 M1493 38 L1574 41" stroke="#F7F8F6" stroke-width="5"/>`;
  s += line(1440, 74, 1440, 20, '#9AA3AB', 5);
  s += `<path d="M1442 26 L1530 34 L1528 54 L1442 50 Z" fill="${ORANGE}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += `<path d="M1466 28 L1466 51 M1490 30 L1490 52 M1512 32 L1512 53" stroke="#F7F8F6" stroke-width="7"/>`;
  s += `<path d="M1536 38 l18 -2 M1538 48 l22 2 M1596 14 l14 -1 M1598 40 l12 1" stroke="#7A8D9E" stroke-width="3" stroke-linecap="round"/>`; // wind lines

  // entry canopy (east end, ground floor): steel canopy projecting toward the viewer
  s += polyNS([[1330, 470], [1600, 470], [1600, 600], [1330, 600]], '#3E4954');
  s += rect(1360, 500, 80, 100, '#2E3A46');                                              // doors
  s += line(1400, 500, 1400, 600, '#6E7F8F', 3);
  s += poly([[1300, 468], [1604, 468], [1604, 496], [1300, 496]], C.steel);              // canopy fascia
  s += line(1300, 476, 1604, 476, C.steelL, 3);
  s += line(1318, 496, 1318, 600, C.ink, 10) + line(1318, 496, 1318, 600, C.steel, 6);   // canopy post
  s += polyNS([[1300, 496], [1604, 496], [1604, 506], [1300, 506]], 'rgba(0,0,0,.25)');

  // ---------------- ground: lot slopes down toward River Road (left) ----------------
  // lot surface
  s += poly([[300, 660], [1604, 600], [1604, 904], [300, 904]], '#7F8891');
  s += polyNS([[300, 660], [1604, 600], [1604, 612], [300, 674]], '#959DA5');
  // parking stripes, angled to show the slope
  for (let x = 520; x < 1600; x += 150) s += `<path d="M${x} ${r(650 - (x - 300) * 0.046 + 30)} l-30 210" stroke="#ECE8D8" stroke-width="5" opacity=".8"/>`;
  // new curb + soft fill strip (brown, wet) at the low side
  s += poly([[200, 666], [330, 659], [330, 904], [200, 904]], '#7A5A3A');
  for (let i = 0; i < 9; i++) s += `<ellipse cx="${222 + (i % 3) * 34}" cy="${700 + i * 22}" rx="${10 + (i % 2) * 6}" ry="4" fill="#5E4329" opacity=".8"/>`;
  s += `<ellipse cx="300" cy="860" rx="34" ry="8" fill="#9DB8CC" stroke="#5E4329" stroke-width="2" opacity=".9"/>`;  // puddle
  s += poly([[322, 659], [338, 658], [338, 904], [322, 904]], '#C5C9C4');                     // curb face
  // River Road (lowest)
  s += polyNS([[0, 676], [202, 667], [202, 904], [0, 904]], '#5D646B');
  s += `<path d="M110 680 L110 904" stroke="#F3D34A" stroke-width="4" stroke-dasharray="26 18"/>`;

  // ---------------- utility poles + 13.2 kV line ----------------
  const pole = (x, base, top) => rect(x - 9, top, 18, base - top, '#8A6A47') + rect(x - 60, top + 18, 120, 12, '#7A5C3D')
    + [-48, 0, 48].map(dx => rect(x + dx - 4, top + 6, 8, 14, '#D9DEE2')).join('');
  s += pole(70, 690, 150) + pole(590, 600, 120);
  // three conductors from left edge to the pole at the building corner and on (off to the right, behind)
  [[-48, 0], [0, -2], [48, 2]].forEach(([dx]) => {
    s += `<path d="M-10 ${r(170 + dx * 0.06)} Q30 ${r(176)} ${r(70 + dx)} ${r(156)} Q${r(330 + dx)} ${r(206)} ${r(590 + dx)} ${r(126)}" fill="none" stroke="#1C2228" stroke-width="3.5"/>`;
  });
  s += `<rect x="40" y="200" width="60" height="38" rx="3" fill="#FFC629" stroke="${C.ink}" stroke-width="2"/><path d="M70 205 l-8 14 h8 l-6 14 l14 -18 h-8 l6 -10 z" fill="${C.ink}"/>`; // danger sign on pole

  // ======== BOOM A (telescopic, orange): soft ground at the curb + platform near the line ========
  {
    const cx = 225, gy = 772;
    const ch = chassis(cx, gy, 220, ORANGE, { sinkRear: 16 });
    s += ch.svg;
    // rear wheel sunk in the wet fill: mud squeezed up around it, ruts behind
    s += `<path d="M${cx - 26} ${gy + 14} q10 -18 22 -10 q10 -14 22 -6 q14 -14 26 -4 q12 -12 24 4 q10 0 14 16 z" fill="#5E4329" stroke="${C.ink}" stroke-width="2"/>`;
    s += `<path d="M${cx - 14} ${gy + 8} q44 -10 88 0" fill="none" stroke="#4A3420" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M${cx + 8} ${gy - 30} l-6 -10 M${cx + 52} ${gy - 30} l6 -10" stroke="#5E4329" stroke-width="5" stroke-linecap="round"/>`;
    const tt = ch.tt;
    const p = [455, 262];                                                  // platform floor (feet) point
    s += beam(tt[0], tt[1], p[0] - 14, p[1] + 22, 28, ORANGE);
    s += beam(tt[0] + 20, tt[1] - 2, (tt[0] + p[0]) / 2, (tt[1] + p[1]) / 2, 20, '#D95A12');
    const b = basket(p[0] - 50, p[1], 150, '#3E4954');
    s += b.back;
    const w1 = worker(p[0] + 20, p[1], 0.72, { harness: true, dir: 1, arms: 'reachup', skin: C.skinB, shirt: '#4A6E8F' });
    s += w1.svg + b.front + eye(b.anchor[0], b.anchor[1]) + lanyard(w1.dring, b.anchor);
  }

  // ======== BOOM B (telescopic, orange): chassis across the slope (tilted) + platform at L3 ========
  // occupant 1 clipped to the building steel (hazard), occupant 2 clipped to the platform (decoy)
  let truckLayer = '';
  {
    const cx = 640, gy = 735;
    const ch = chassis(cx, gy, 220, ORANGE);
    // tilted: rotate about the downhill wheel; amber tilt beacon flashing
    s += `<g transform="rotate(-6 ${cx + 30} ${gy})">${ch.svg}`
      + `<rect x="${cx + 184}" y="${gy - 84}" width="12" height="8" fill="#2E3A46"/><circle cx="${cx + 190}" cy="${gy - 90}" r="9" fill="#FFB020" stroke="${C.ink}" stroke-width="2"/>`
      + `<path d="M${cx + 176} ${gy - 104} l-10 -10 M${cx + 190} ${gy - 108} l0 -14 M${cx + 204} ${gy - 104} l10 -10" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M${cx + 176} ${gy - 104} l-10 -10 M${cx + 190} ${gy - 108} l0 -14 M${cx + 204} ${gy - 104} l10 -10" stroke="#FFB020" stroke-width="3.5" stroke-linecap="round"/></g>`;
    // wedge-shaped gap under the uphill wheel shows the slope
    const tt = [cx + 120, gy - 98];
    const p = [905, 352];
    s += beam(tt[0], tt[1], p[0] - 20, p[1] + 22, 26, ORANGE);
    s += beam(tt[0] + 10, tt[1] - 4, (tt[0] + p[0]) / 2, (tt[1] + p[1]) / 2, 18, '#D95A12');
    const b = basket(p[0] - 100, p[1], 230, '#3E4954');
    s += b.back;
    // occupant 1 (left) reaching to the column at x 800, lanyard wrapped on the spandrel beam
    const w1 = worker(p[0] - 56, p[1], 0.72, { harness: true, dir: -1, arms: 'reach', skin: C.skinC, shirt: '#7A4E8F', beard: true });
    // occupant 2 (right) clipped to the platform anchor
    const w2 = worker(p[0] + 76, p[1], 0.72, { harness: true, dir: 1, arms: 'hold', skin: C.skinA, shirt: '#3D6E5A' });
    const anchorR = [p[0] + 112, p[1] - 4];
    s += w1.svg + w2.svg + b.front + eye(anchorR[0], anchorR[1]);
    // beam wrap at the column/spandrel (x 800, floor 3 spandrel y ~336)
    s += `<rect x="784" y="318" width="32" height="26" rx="4" fill="none" stroke="${C.ink}" stroke-width="8"/><rect x="784" y="318" width="32" height="26" rx="4" fill="none" stroke="#2F6DB5" stroke-width="5"/>`;
    s += lanyard(w1.dring, [816, 330]);
    s += lanyard(w2.dring, anchorR);
    // delivery truck driving under boom B (no barricade, no spotter) — drawn later in front
    truckLayer = (() => {
      let t = '';
      const tx = 930, ty = 830;
      t += rect(tx, ty - 92, 250, 70, '#E8E2D0', 'rx="4"');                         // box/flatbed load (glass crates)
      t += rect(tx + 10, ty - 86, 70, 58, '#C89B5C') + rect(tx + 90, ty - 86, 70, 58, '#C89B5C') + rect(tx + 170, ty - 86, 70, 58, '#C89B5C');
      [tx + 10, tx + 90, tx + 170].forEach(x => { t += line(x + 6, ty - 80, x + 64, ty - 34, '#A57A40', 3) + line(x + 64, ty - 80, x + 6, ty - 34, '#A57A40', 3); });
      t += rect(tx - 70, ty - 100, 74, 80, '#2F6DB5', 'rx="8"');                     // cab facing left (driving downhill)
      t += rect(tx - 60, ty - 92, 40, 30, '#CFE3F5', 'rx="4"');
      t += rect(tx - 76, ty - 24, 330, 14, '#3B4652');
      t += wheel(tx - 30, ty - 4, 20) + wheel(tx + 120, ty - 4, 20) + wheel(tx + 200, ty - 4, 20);
      t += `<path d="M${tx - 100} ${ty - 40} l-30 0 m10 -12 l-12 12 l12 12" fill="none" stroke="#F7F8F6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`; // motion arrow
      return t;
    })();
  }

  // ======== BOOM C (articulating, yellow): overloaded platform with a glass unit, cones around the base (decoy) ========
  let coneLayer = '';
  {
    const cx = 1190, gy = 800;
    const ch = chassis(cx, gy, 200, YELLOW);
    s += ch.svg;
    const knee = [1180, 480], p = [1300, 250];
    s += beam(ch.tt[0], ch.tt[1], knee[0], knee[1], 26, YELLOW) + circ(knee[0], knee[1], 14, '#C9A21A');
    s += beam(knee[0], knee[1], p[0] - 50, p[1] + 26, 22, YELLOW);
    const b = basket(p[0] - 110, p[1], 260, '#3E4954');
    s += b.back;
    // glass unit standing on the platform, tied to the rails: a big sail (light green tint, suction-cup lifter)
    const gx = p[0] - 104, gy2 = p[1] - 178;
    s += `<g transform="rotate(-4 ${gx + 60} ${p[1]})"><rect x="${gx}" y="${gy2}" width="124" height="176" fill="#BFE3D9" stroke="${C.ink}" stroke-width="3" opacity=".96"/>`
      + `<path d="M${gx + 16} ${gy2 + 158} L${gx + 70} ${gy2 + 14}" stroke="#F2FBF8" stroke-width="12" opacity=".8"/>`
      + `<rect x="${gx}" y="${gy2}" width="124" height="176" fill="none" stroke="#C9CED3" stroke-width="7"/><rect x="${gx}" y="${gy2}" width="124" height="176" fill="none" stroke="${C.ink}" stroke-width="2"/>`
      + `<rect x="${gx + 30}" y="${gy2 + 70}" width="64" height="10" rx="4" fill="#2E3A46"/>` + circ(gx + 34, gy2 + 75, 11, ORANGE) + circ(gx + 90, gy2 + 75, 11, ORANGE) + `</g>`;
    // three occupants + stacked crates
    const a = worker(p[0] - 40, p[1], 0.66, { harness: true, dir: 1, arms: 'hold', skin: C.skinD, shirt: '#2E6F73' });
    const bb = worker(p[0] + 40, p[1], 0.66, { harness: true, dir: -1, arms: 'hold', skin: C.skinC, shirt: '#8F4A3D' });
    const c = worker(p[0] + 96, p[1], 0.66, { harness: true, dir: 1, arms: 'carry', skin: C.skinA, shirt: '#4A5B6C' });
    s += a.svg + bb.svg + c.svg;
    s += rect(p[0] + 112, p[1] - 40, 36, 38, '#C89B5C') + rect(p[0] + 114, p[1] - 72, 32, 32, '#C89B5C');
    s += b.front;
    // all three clipped to platform anchors
    const an = [[p[0] - 60, p[1] - 4], [p[0] + 14, p[1] - 4], [p[0] + 80, p[1] - 4]];
    an.forEach(q => { s += eye(q[0], q[1]); });
    s += lanyard(a.dring, an[0]) + lanyard(bb.dring, an[1]) + lanyard(c.dring, an[2]);
    // cones + caution tape around the base (decoy)
    const cs = [[1140, 868], [1250, 872], [1360, 868], [1420, 840], [1150, 828]];
    coneLayer += `<path d="M1140 848 L1250 852 L1360 848 L1420 820" fill="none" stroke="${YELLOW}" stroke-width="5"/><path d="M1140 848 L1250 852 L1360 848 L1420 820" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 12"/>`;
    cs.forEach(([x, y]) => { coneLayer += cone(x, y, 1); });
  }

  // ======== BOOM D (small articulating, yellow): raising under the entry canopy (overhead crush) ========
  {
    const cx = 1440, gy = 770;
    const ch = chassis(cx, gy, 150, YELLOW);
    s += ch.svg;
    const p = [1494, 612];
    s += beam(ch.tt[0], ch.tt[1], p[0] - 10, p[1] + 22, 22, YELLOW);
    const b = basket(p[0] - 56, p[1], 120, '#3E4954');
    s += b.back;
    const w = worker(p[0] + 2, p[1], 0.72, { harness: true, dir: -1, arms: 'hold', skin: C.skinB, shirt: '#5E7FA3' });
    s += w.svg + b.front + eye(p[0] - 44, p[1] - 4) + lanyard(w.dring, [p[0] - 44, p[1] - 4]);
    // up-arrow showing the platform is still rising toward the canopy steel
    s += `<path d="M1588 650 l0 -54 m-12 14 l12 -14 l12 14" fill="none" stroke="#F7F8F6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="M1588 650 l0 -54 m-12 14 l12 -14 l12 14" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  s += truckLayer + coneLayer;
  const defs = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BCD3E6"/><stop offset=".6" stop-color="${C.sky}"/><stop offset="1" stop-color="#EEF3F7"/></linearGradient>`;
  return svgDoc(W, H, defs, s, 'Riverside north lot: boom lifts at the curtain wall');
}

if (require.main === module) {
  const svg = northlot();
  fs.writeFileSync(pth.join(ART, 'scene-northlot.svg'), svg);
  console.log('wrote assets/art/scene-northlot.svg', (svg.length / 1024).toFixed(1) + ' KB');
  const i = process.argv.indexOf('--png');
  if (i > 0) (async () => {
    const out = process.argv[i + 1]; fs.mkdirSync(out, { recursive: true });
    const vm = require('vm'); const sb = {}; sb.window = sb; vm.createContext(sb);
    vm.runInContext(fs.readFileSync(pth.join(__dirname, '..', '..', 'content', 'course.js'), 'utf8'), sb);
    const sf = pth.join(__dirname, '..', 'scenes', 'northlot.js');
    if (fs.existsSync(sf)) vm.runInContext(fs.readFileSync(sf, 'utf8'), sb);
    const sc = sb.COURSE.scenes.northlot;
    const { chromium } = require('playwright');
    const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1600, height: 900 } });
    const tmp = pth.join(out, '_t.html');
    const go = async html => { fs.writeFileSync(tmp, html); await pg.goto('file://' + tmp); };
    await go(`<html><body style="margin:0">${svg}</body></html>`); await pg.screenshot({ path: pth.join(out, 'northlot.png') });
    if (sc) {
      const box = (h, c, dash) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${dash} ${c};background:rgba(0,0,0,.05)"><span style="background:${c};color:#fff;font:13px Arial;padding:1px 3px">${h.id}</span></div>`;
      await go(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${sc.hazards.map(h => box(h, 'red', 'solid')).join('')}${(sc.decoys || []).map(h => box(h, '#0a0', 'dashed')).join('')}</div></div></body></html>`);
      await pg.screenshot({ path: pth.join(out, 'northlot-debug.png') });
    }
    await br.close(); console.log('png →', out);
  })();
}
module.exports = { northlot };
