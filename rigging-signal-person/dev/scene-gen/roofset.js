// Riverside roof: 6,800 lb rooftop unit landing on its curb under a spreader bar.
'use strict';
const { C, poly, polyNS, line, rect, circ, worker, svgDoc, r } = require('./lib');
const W = 1600, H = 900;

function background() {
  let s = `<rect width="${W}" height="${H}" fill="url(#rsky2)"/>`;
  [[40, 300, 70, 110], [130, 270, 50, 140], [200, 320, 90, 90], [1420, 300, 80, 110], [1520, 280, 60, 130]].forEach(([x, y, w, h]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#B9CADA"/>`; });
  s += `<path d="M0 360 Q200 330 420 352 T900 340 T1300 352 T1600 340 L1600 410 L0 410 Z" fill="#A9BDA3"/>`;
  // TPO roof
  s += polyNS([[0, 400], [W, 400], [W, H], [0, H]], C.tpo);
  for (let y = 440; y < H; y += 52) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${C.tpoD}" stroke-width="2"/>`;
  // back-edge guardrail (complete, compliant)
  s += `<rect x="0" y="396" width="${W}" height="8" fill="#D3D9DD"/>`;
  for (let x = 20; x < W; x += 110) s += rect(x - 4, 338, 8, 62, '#F2B230');
  s += `<path d="M0 340 L${W} 340" stroke="#C99A1E" stroke-width="6"/><path d="M0 370 L${W} 370" stroke="#C99A1E" stroke-width="5"/>`;
  return s;
}

function boomAndHook() {
  let s = '';
  // boom entering from the upper left (crane is down on the east lot, out of frame)
  s += poly([[-20, 150], [700, 0], [730, 24], [-20, 186]], C.yellow);
  s += circ(712, 16, 14, '#3C4652');
  // hoist lines to the block
  s += line(708, 26, 754, 70, '#1C2228', 3) + line(716, 26, 766, 70, '#1C2228', 3);
  s += rect(736, 66, 48, 40, '#F2C53D') + circ(760, 86, 9, '#3C4652');
  // latched hook
  s += `<path d="M760 106 L760 120 Q760 138 774 136 Q786 132 784 118" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/><path d="M760 106 L760 120 Q760 138 774 136 Q786 132 784 118" fill="none" stroke="#6F7F8F" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M762 110 L784 118" stroke="#F26B1D" stroke-width="3"/>`; // latch
  return s;
}

function shackle(x, y, boltPin) {
  // pin across the top at y; bow hangs down around the spreader-bar lug. boltPin = hex bolt and nut instead of the shackle pin
  const bow = `M${x - 17} ${y} Q${x - 20} ${y + 38} ${x} ${y + 40} Q${x + 20} ${y + 38} ${x + 17} ${y}`;
  let s = `<path d="${bow}" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="${bow}" fill="none" stroke="#C8312B" stroke-width="7" stroke-linecap="round"/>`;
  if (boltPin) {
    s += rect(x - 30, y - 5, 60, 10, '#9AA3AB');
    s += `<polygon points="${x - 42},${y - 11} ${x - 30},${y - 11} ${x - 30},${y + 11} ${x - 42},${y + 11}" fill="#6F7F8F" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += `<polygon points="${x + 26},${y - 10} ${x + 40},${y - 10} ${x + 40},${y + 10} ${x + 26},${y + 10}" fill="#6F7F8F" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += `<path d="M${x + 31} ${y - 5} h5 M${x + 31} ${y + 1} h5 M${x + 31} ${y + 6} h5" stroke="${C.ink}" stroke-width="1.5"/>`;
    s += line(x + 40, y, x + 50, y, '#9AA3AB', 5); // threads sticking out
  } else {
    s += rect(x - 24, y - 6, 48, 12, '#B9C0C6') + circ(x - 24, y, 8, '#B9C0C6') + circ(x + 24, y, 5, '#8C959D');
  }
  return s;
}

function rig() {
  let s = '';
  const hook = [772, 132];
  const BL = [590, 236], BR = [950, 236];
  // upper slings hook → spreader ends
  s += line(hook[0], hook[1], BL[0], 200, '#1C2228', 7) + line(hook[0], hook[1], BL[0], 200, '#8C959D', 3.5);
  s += line(hook[0], hook[1], BR[0], 200, '#1C2228', 7) + line(hook[0], hook[1], BR[0], 200, '#8C959D', 3.5);
  // spreader bar
  s += rect(570, 228, 400, 22, '#F26B1D') + `<path d="M590 239 h360" stroke="#C4501A" stroke-width="3"/>`;
  s += rect(580, 216, 20, 16, '#C4501A') + rect(940, 216, 20, 16, '#C4501A');
  s += shackle(BL[0], 200, true) + shackle(BR[0], 200, false);
  // lower slings: left plumb to the lug; right one draped over the unit's sharp top corner (no softener)
  s += line(592, 250, 596, 446, '#1C2228', 7) + line(592, 250, 596, 446, '#8C959D', 3.5);
  return s;
}

function rightSling() {
  let s = '';
  s += `<path d="M948 250 L931 304 L924 446" fill="none" stroke="#1C2228" stroke-width="7" stroke-linejoin="miter"/><path d="M948 250 L931 304 L924 446" fill="none" stroke="#8C959D" stroke-width="3.5" stroke-linejoin="miter"/>`;
  s += `<path d="M922 298 l6 -9 M938 300 l7 -6" stroke="#C8312B" stroke-width="2.5" stroke-linecap="round"/>`; // fraying where it bends
  return s;
}

function rtu() {
  let s = '';
  // top face, front face, side face (unit 590–930 × 300–450)
  s += poly([[600, 300], [930, 300], [960, 284], [630, 284]], '#C9CFD4');
  s += poly([[930, 300], [960, 284], [960, 436], [930, 452]], '#A7AFB6');
  s += rect(600, 300, 330, 152, '#D8DDE1');
  for (let x = 620; x < 760; x += 14) s += `<line x1="${x}" y1="320" x2="${x}" y2="430" stroke="#A7AFB6" stroke-width="3"/>`;
  s += rect(780, 318, 130, 108, '#CDD3D8') + `<circle cx="845" cy="372" r="34" fill="#B9C0C6" stroke="${C.ink}" stroke-width="2"/><path d="M845 342 v60 M815 372 h60" stroke="#8C959D" stroke-width="3"/>`;
  s += `<rect x="600" y="446" width="330" height="10" fill="#8C959D" stroke="${C.ink}" stroke-width="2"/>`; // base rail
  s += rect(590, 440, 14, 14, '#6F7F8F') + rect(918, 440, 14, 14, '#6F7F8F'); // lifting lugs
  // swing arcs on the right end (no tag line there)
  s += `<path d="M978 330 Q1004 380 980 440" fill="none" stroke="#F26B1D" stroke-width="5" stroke-dasharray="9 7"/><path d="M996 350 Q1014 390 996 430" fill="none" stroke="#F26B1D" stroke-width="4" stroke-dasharray="7 6"/>`;
  // curb waiting below
  s += poly([[610, 590], [940, 590], [968, 570], [638, 570]], '#8C959D') + poly([[610, 590], [940, 590], [940, 612], [610, 612]], '#A3ABB2');
  s += polyNS([[630, 584], [930, 584], [952, 574], [652, 574]], '#4B5560');
  // ground shadow of the suspended unit
  s += `<ellipse cx="780" cy="640" rx="200" ry="16" fill="rgba(34,48,60,.18)"/>`;
  return s;
}

function bulkhead() {
  // stair/elevator penthouse blocking the operator's line of sight to the east
  let s = '';
  s += poly([[1220, 260], [1420, 260], [1460, 236], [1260, 236]], '#AEB6BD');
  s += poly([[1420, 260], [1460, 236], [1460, 620], [1420, 644]], '#8C959D');
  s += rect(1220, 260, 200, 384, '#B9C0C6') + rect(1280, 470, 60, 174, '#5E7083') + circ(1330, 560, 4, C.yellow);
  return s;
}

function dunnage() {
  // steel dunnage piece on cribbing, plain eyebolt pulled sideways by a come-along to a screen post
  let s = '';
  s += rect(960, 800, 40, 14, C.wood) + rect(1150, 800, 40, 14, C.wood);
  s += rect(940, 776, 270, 24, C.steel) + `<line x1="944" y1="782" x2="1206" y2="782" stroke="${C.steelL}" stroke-width="3"/>`;
  // plain-shank eyebolt in the top flange
  s += rect(1001, 758, 6, 20, '#9AA3AB') + `<circle cx="1004" cy="746" r="12" fill="none" stroke="${C.ink}" stroke-width="7"/><circle cx="1004" cy="746" r="12" fill="none" stroke="#B9C0C6" stroke-width="3"/>`;
  // sling running sideways, nearly horizontal, to a come-along on a screen post
  s += line(1016, 746, 1270, 726, '#1C2228', 6) + line(1016, 746, 1270, 726, '#3DAA4F', 3);
  s += rect(1270, 712, 34, 30, '#C8312B') + line(1304, 726, 1360, 720, '#1C2228', 3);
  s += rect(1360, 640, 16, 180, C.steel);
  s += `<path d="M1040 724 l18 -6 l-6 16" fill="none" stroke="#F26B1D" stroke-width="4"/>`; // direction of pull
  return s;
}

function people() {
  let s = '';
  // worker kneeling and reaching under the suspended unit
  s += worker(710, 628, 1.12, { pose: 'kneel', arms: 'reachup', dir: 1, hat: C.white, shirt: '#5E7FA3', skin: C.skinC }).svg;
  // Dee on the tag line at the left end, standing well clear
  const dee = worker(330, 760, 1.12, { dir: 1, hat: '#3DAA4F', shirt: C.orange, arms: 'hold', skin: C.skinA });
  s += `<path d="M${r(dee.hand[0])} ${r(dee.hand[1])} Q470 600 596 452" fill="none" stroke="#E0A800" stroke-width="4"/>`;
  s += dee.svg;
  // signal person behind the penthouse: hidden from the operator (crane is off to the west), no radio
  s += worker(1510, 660, 1.0, { dir: -1, hat: C.orange, shirt: '#24313D', arms: 'reachup', skin: C.skinD }).svg;
  return s;
}

function roofset() {
  const defs = `<linearGradient id="rsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4D8EA"/><stop offset="1" stop-color="#E6EEF5"/></linearGradient>`;
  const body = background() + bulkhead() + boomAndHook() + rig() + rtu() + rightSling() + dunnage() + people();
  return svgDoc(W, H, defs, body, 'Riverside roof: a rooftop unit on a spreader bar being landed on its curb');
}
module.exports = { roofset };
