// Module illustrations for silica-cp (flat style, docs/BUILD-SPEC.md §8 palette)
'use strict';
const L = require('../../../tools/scene-gen/lib');
const { C, rect, circ, path, line, svgDoc, r } = L;
const { plume, hose, label } = require('./level1');
const DUST = `<radialGradient id="dust"><stop offset="0" stop-color="#D2C6AC" stop-opacity="1"/><stop offset=".55" stop-color="#D9CFB8" stop-opacity=".85"/><stop offset="1" stop-color="#E2DACA" stop-opacity="0"/></radialGradient>`;
const F = 'Arial Black, Arial, sans-serif';
const txt = (x, y, t, fs, fill = C.ink, anchor = 'middle', weight = 900) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${F}" font-weight="${weight}" font-size="${fs}" fill="${fill}">${t}</text>`;

/* ---- m1: a grain of sand vs respirable dust (OSHA: at least 100 times smaller than ordinary sand) ---- */
function dustSize() {
  let s = `<rect width="1600" height="900" fill="#E9EDF0"/>`;
  // sand grain: irregular rounded shape ~620 px across
  const cx = 560, cy = 470, R = 310;
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, k = 1 + 0.07 * Math.sin(i * 2.3) + 0.05 * Math.cos(i * 5.1); pts.push([cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * 0.86 * k]); }
  let d = `M${r(pts[0][0])} ${r(pts[0][1])}`;
  for (let i = 0; i < pts.length; i++) { const p = pts[(i + 1) % pts.length], q = pts[i]; d += ` Q${r(q[0])} ${r(q[1])} ${r((q[0] + p[0]) / 2)} ${r((q[1] + p[1]) / 2)}`; }
  s += `<path d="${d} Z" fill="#E2C28A" stroke="${C.ink}" stroke-width="4"/>`;
  s += `<path d="M${cx - 180} ${cy - 150} Q${cx - 60} ${cy - 220} ${cx + 80} ${cy - 190}" fill="none" stroke="#F3DDB0" stroke-width="22" stroke-linecap="round" opacity=".8"/>`;
  [[-90, 40, 14], [60, 110, 10], [140, -40, 12], [-160, 150, 9], [10, -90, 8]].forEach(([dx, dy, rr]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="${rr}" fill="#C9A66A"/>`; });
  s += txt(cx, 860, 'sand', 44);
  // respirable dust: specks ~1/100 of the grain
  const dx0 = 1240, dy0 = 470;
  [[0, 0], [18, -12], [-14, 16], [30, 22], [-26, -20], [8, 34], [40, -6]].forEach(([x, y], i) => { s += `<circle cx="${dx0 + x}" cy="${dy0 + y}" r="${i % 2 ? 2.4 : 3.2}" fill="#5A4E3A"/>`; });
  s += `<circle cx="${dx0 + 7}" cy="${dy0 + 6}" r="90" fill="none" stroke="${C.orange}" stroke-width="5" stroke-dasharray="14 10"/>`;
  s += txt(dx0 + 7, 860, 'respirable dust', 44);
  return svgDoc(1600, 900, '', s, 'A grain of sand next to respirable dust particles, at least 100 times smaller');
}

/* ---- m2: anatomy of a Table 1 row ---- */
function saw(x, y) { // handheld cut-off saw with water line, side view
  return rect(x, y, 120, 64, '#E0A526', 'rx="10"') + rect(x - 30, y + 10, 40, 16, C.dark, 'rx="6"')
    + circ(x + 190, y + 60, 70, '#C9CED3') + circ(x + 190, y + 60, 14, C.dark)
    + path(`M${x + 120} ${y + 60} A70 70 0 0 1 ${x + 260} ${y + 60} L${x + 190} ${y - 10} Z`, '#E0A526')
    + hose(`M${x - 80} ${y + 120} C${x + 20} ${y + 120} ${x + 110} ${y - 30} ${x + 200} ${y - 6}`, '#2F6DB5', 9)
    + `<path d="M${x + 222} ${y + 120} q8 16 -2 26 M${x + 240} ${y + 110} q10 14 2 26" stroke="#5E8FC0" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function drop(x, y, s = 1) { return `<path d="M${x} ${y - 60 * s} C${x + 40 * s} ${y - 10 * s} ${x + 44 * s} ${y + 10 * s} ${x + 40 * s} ${y + 20 * s} A40 40 0 0 1 ${x - 40 * s} ${y + 20 * s} C${x - 44 * s} ${y + 10 * s} ${x - 40 * s} ${y - 10 * s} ${x} ${y - 60 * s} Z" fill="#5E8FC0" stroke="${C.ink}" stroke-width="4"/>`; }
function face(x, y, mask) { // front-view head with hard hat and safety glasses
  let s = circ(x, y, 62, C.skinA);
  s += `<path d="M${x - 70} ${y - 30} Q${x - 66} ${y - 112} ${x} ${y - 114} Q${x + 66} ${y - 112} ${x + 70} ${y - 30} Z" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/>`;
  s += rect(x - 88, y - 38, 176, 14, C.white, 'rx="6"');
  s += rect(x - 50, y - 14, 44, 24, C.lens, 'rx="8"') + rect(x + 6, y - 14, 44, 24, C.lens, 'rx="8"');
  if (mask) {
    s += `<path d="M${x - 66} ${y + 4} L${x - 38} ${y + 26} M${x + 66} ${y + 4} L${x + 38} ${y + 26}" stroke="${C.ink}" stroke-width="5"/>`;
    s += `<path d="M${x - 40} ${y + 20} Q${x} ${y + 6} ${x + 40} ${y + 20} L${x + 30} ${y + 62} Q${x} ${y + 76} ${x - 30} ${y + 62} Z" fill="#55606C" stroke="${C.ink}" stroke-width="4"/>`;
    s += circ(x - 46, y + 52, 22, '#C2378A') + circ(x + 46, y + 52, 22, '#C2378A');
  } else s += `<path d="M${x - 20} ${y + 36} Q${x} ${y + 46} ${x + 20} ${y + 36}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}
function table1Row() {
  let s = `<rect width="1600" height="900" fill="#E9EDF0"/>`;
  const cols = [[40, 500], [560, 440], [1020, 260], [1300, 260]], top = 120, hh = 90, rowH = 600;
  const heads = ['TASK + TOOL', 'CONTROLS', '≤ 4 HR', '&gt; 4 HR'];
  cols.forEach(([x, w], i) => {
    s += rect(x, top, w, hh, '#10161C', 'rx="8"') + txt(x + w / 2, top + 60, heads[i], 40, '#FFFFFF');
    s += rect(x, top + hh + 14, w, rowH, '#FFFFFF', 'rx="10"');
  });
  // respirator columns header strip
  s += txt(1290, 80, 'RESPIRATOR (APF)', 34, '#0066CC');
  s += line(1030, 92, 1550, 92, '#0066CC', 4);
  // task cell
  s += saw(150, 360);
  // sun = outdoors
  s += circ(140, 290, 34, C.yellow) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return line(140 + Math.cos(a) * 46, 290 + Math.sin(a) * 46, 140 + Math.cos(a) * 62, 290 + Math.sin(a) * 62, C.orange, 6); }).join('');
  s += txt(290, 760, 'HANDHELD SAW', 40) + txt(290, 806, 'OUTDOORS', 34, '#4A5B6C');
  // control cell
  s += drop(780, 420, 1.6);
  s += hose(`M640 610 C700 560 760 640 900 560`, '#2F6DB5', 12);
  s += txt(780, 760, 'WATER TO', 40) + txt(780, 806, 'THE BLADE', 40);
  // ≤4 hr: none
  s += face(1150, 440, false) + txt(1150, 760, 'NONE', 44, '#008200');
  // >4 hr: APF 10
  s += face(1430, 440, true) + txt(1430, 760, 'APF 10', 44, '#C2372B');
  return svgDoc(1600, 900, '', s, 'Anatomy of a Table 1 row: task and tool, required controls, respirator for 4 hours or less and more than 4 hours');
}

/* ---- m3: plan view, restricted area and the clinic next door ---- */
function hat(x, y, col = C.white) { return circ(x, y + 10, 20, C.lime) + circ(x, y, 15, col); }
function arrow(x1, y1, x2, y2, col = '#0066CC') {
  const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - Math.cos(a) * 26, hy = y2 - Math.sin(a) * 26;
  return line(x1, y1, hx, hy, col, 8) + `<polygon points="${r(x2)},${r(y2)} ${r(hx + Math.sin(a) * 16)},${r(hy - Math.cos(a) * 16)} ${r(hx - Math.sin(a) * 16)},${r(hy + Math.cos(a) * 16)}" fill="${col}"/>`;
}
function restricted() {
  let s = `<rect width="1600" height="900" fill="#C9D3C0"/>`;
  // sidewalk / walkway between buildings
  s += `<rect x="1080" y="0" width="90" height="900" fill="#D9DCD6"/>`;
  // Riverside Level 1 footprint
  s += rect(70, 90, 980, 720, C.concL);
  for (let x = 70; x < 1050; x += 140) s += line(x, 92, x, 808, '#A7AFB6', 2);
  for (let y = 90; y < 810; y += 120) s += line(72, y, 1048, y, '#A7AFB6', 2);
  [[70, 90], [560, 90], [1050, 90], [70, 810], [560, 810], [1050, 810], [70, 450], [1050, 450]].forEach(([x, y]) => { s += rect(x - 14, y - 14, 28, 28, C.steel); });
  // windows on north wall + exhaust fan in the far-left window
  [[160], [380], [700]].forEach(([x]) => { s += rect(x, 80, 130, 20, '#A9C9E2'); });
  s += rect(150, 40, 150, 60, '#E0A526', 'rx="6"') + circ(225, 70, 22, C.dark);
  s += txt(225, 30, 'EXHAUST', 30);
  // grinding zone with dust and restricted boundary
  s += `<rect x="200" y="300" width="460" height="330" fill="#E3DBC9"/>`;
  s += plume(260, 420, 340, 60, 8, 40, 70, 0.8, 1.3);
  s += `<rect x="190" y="290" width="480" height="350" fill="none" stroke="#C2372B" stroke-width="10"/><rect x="190" y="290" width="480" height="350" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="26 26"/>`;
  [[190, 290], [670, 290], [190, 640], [670, 640], [430, 290], [430, 640]].forEach(([x, y]) => { s += circ(x, y, 12, C.orange); });
  s += rect(330, 660, 200, 46, '#C2372B', 'rx="6"') + txt(430, 694, 'RESTRICTED', 28, '#FFFFFF');
  // workers inside (grinders) and others outside
  s += hat(330, 420, C.yellow) + hat(520, 500, C.yellow) + hat(860, 560) + hat(880, 240, '#3DAA4F');
  // airflow arrows toward the exhaust, away from the clinic
  s += arrow(400, 290, 270, 150) + arrow(600, 290, 330, 130) + arrow(250, 300, 225, 140);
  // entrance on the east side
  s += rect(1036, 600, 28, 120, '#7D868E');
  // the clinic
  s += rect(1170, 60, 380, 780, '#C46A4E');
  for (let y = 80; y < 840; y += 40) s += line(1172, y, 1548, y, '#A9573F', 2);
  s += rect(1230, 330, 260, 90, '#F7F8F6', 'rx="8"') + txt(1360, 390, 'CLINIC', 46, '#C2372B');
  // air intake louver on its west wall + keep-out arrow
  s += rect(1150, 470, 40, 120, '#9AA5AF');
  for (let y = 482; y < 590; y += 16) s += line(1152, y, 1188, y, C.ink, 3);
  s += txt(1240, 650, 'AIR INTAKE', 30, C.ink, 'start');
  s += line(1196, 530, 1236, 630, C.ink, 4);
  // patient door
  s += rect(1156, 720, 28, 90, '#7D868E');
  return svgDoc(1600, 900, DUST, s, 'Plan view of Riverside Level 1: a taped restricted area around grinding, airflow exhausted away from the clinic next door and its air intake');
}

module.exports = { 'm1-dust-size': dustSize, 'm2-table1-row': table1Row, 'm3-restricted-area': restricted };
