// node aerial-lifts-mewp/dev/art-m5/build.js → Module 5 art (tie-off cards 400×300, catapult strip 1200×400)
'use strict';
const fs = require('fs'), path = require('path');
const L = require('../../../tools/scene-gen/lib.js');
const { C, rect, line, circ, path: pth, worker } = L;
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');
const WEB = '#2F6DB5';
const doc = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>`
  + `<defs><clipPath id="r"><rect width="${w}" height="${h}" rx="18"/></clipPath></defs><g clip-path="url(#r)">${body}</g></svg>\n`;
const sky = (w, h) => `<rect width="${w}" height="${h}" fill="${C.sky}"/><circle cx="${w - 56}" cy="50" r="22" fill="#F7E7B0"/>`;
// lanyard webbing between two points with a little sag
const lanyard = (a, b, sag = 12) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  const d = `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${WEB}" stroke-width="4" stroke-linecap="round"/>`
    + `<rect x="${(mx - 6).toFixed(1)}" y="${((a[1] + b[1]) / 2 + sag / 2 - 9).toFixed(1)}" width="12" height="18" rx="3" fill="${C.dark}" stroke="${C.ink}" stroke-width="1.5"/>`;
};
const hook = (p) => `<path d="M${p[0] - 5} ${p[1] + 6} q0 -14 9 -12 q8 2 5 12" fill="none" stroke="${C.ink}" stroke-width="5"/><path d="M${p[0] - 5} ${p[1] + 6} q0 -14 9 -12 q8 2 5 12" fill="none" stroke="#C9CED3" stroke-width="2.5"/>`;
// boom basket: floor at y, from x0 to x1; rail height rh. back = drawn behind worker, front = over the legs.
function basket(x0, x1, y, rh = 80, o = {}) {
  const back = rect(x0 + 10, y - rh - 8, x1 - x0 - 20, 6, '#C9CED3');
  let front = rect(x0, y - rh, 8, rh + 6, '#C9CED3') + rect(x1 - 8, y - rh, 8, rh + 6, '#C9CED3')
    + rect(x0, y - rh - 4, x1 - x0, 8, '#C9CED3') + rect(x0, y - rh / 2 - 3, x1 - x0, 6, '#C9CED3')
    + rect(x0 - 2, y - 18, x1 - x0 + 4, 22, C.yellow) + rect(x0 - 4, y + 2, x1 - x0 + 8, 10, C.steel);
  if (o.decal) front += `<rect x="${x1 - 76}" y="${y - 15}" width="58" height="14" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/><text x="${x1 - 47}" y="${y - 5}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="8" fill="${C.ink}">500 LB · 2</text>`;
  if (o.controls) front += rect(x1 - 58, y - rh - 20, 44, 22, C.dark) + circ(x1 - 22, y - rh - 9, 5, '#E8492A');
  return { back, front };
}
const anchorRing = (x, y) => `<rect x="${x - 7}" y="${y - 4}" width="14" height="14" fill="${C.steel}" stroke="${C.ink}" stroke-width="2"/>`
  + `<circle cx="${x}" cy="${y - 6}" r="7" fill="none" stroke="${C.ink}" stroke-width="5"/><circle cx="${x}" cy="${y - 6}" r="7" fill="none" stroke="${C.orange}" stroke-width="2.5"/>`;
const tag = (x, y, t, col = C.yellow) => `<rect x="${x}" y="${y}" width="${t.length * 7 + 12}" height="16" rx="2" fill="${col}" stroke="${C.ink}" stroke-width="1.5"/><text x="${x + 6}" y="${y + 12}" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="${C.ink}">${t}</text>`;
const boomTube = (x, y, ang = -35, len = 300, wd = 26) => `<g transform="translate(${x} ${y}) rotate(${ang})">${rect(0, -wd / 2, len, wd, C.orange)}${line(10, -wd / 2 + 6, len - 10, -wd / 2 + 6, '#F79A5E', 3)}</g>`;
const ground = (w, h, y) => rect(-4, y, w + 8, h - y + 4, C.concL);

// --- one card: worker in a basket with a given tie-off ---
function card(name, title, fn) { fs.writeFileSync(path.join(ART, name + '.svg'), doc(400, 300, fn(), title)); }
function basketScene(extra) {
  const B = basket(110, 300, 238, 82, { decal: true, controls: true });
  const w = worker(205, 238, 0.82, { harness: true, dir: 1, arms: extra.arms || 'stand', shirt: '#5E7FA3' });
  const boom = `<g>${rect(150, 250, 90, 20, C.steel)}</g>` + boomTube(-60, 420, -32, 300);
  return { B, w, boom };
}
card('m5-anchor-platform', 'Lanyard clipped to the manufacturer anchor on the boom-lift platform', () => {
  const { B, w, boom } = basketScene({});
  const a = [134, 226];
  return sky(400, 300) + boom + B.back + w.svg + B.front + anchorRing(a[0], a[1]) + lanyard(w.dring, [a[0], a[1] - 6], 10) + hook([a[0], a[1] - 8]) + tag(120, 252, 'ANCHOR');
});
card('m5-anchor-beam', 'Lanyard clipped from the boom basket to a building steel beam', () => {
  const { B, w, boom } = basketScene({ arms: 'reach' });
  const beam = rect(300, 0, 110, 26, C.steel) + rect(330, 26, 18, 300, C.steel) + rect(300, 26, 110, 10, '#3B4A59');
  const p = [320, 34];
  return sky(400, 300) + beam + boom + B.back + w.svg + B.front + lanyard(w.dring, p, -10) + hook(p);
});
card('m5-anchor-toprail', 'Lanyard hooked over the top rail of the boom-lift basket', () => {
  const { B, w, boom } = basketScene({});
  const p = [130, 158];
  return sky(400, 300) + boom + B.back + w.svg + B.front + lanyard(w.dring, p, 6) + hook(p);
});
card('m5-anchor-pole', 'Lanyard clipped from the boom basket to an adjacent light pole', () => {
  const { B, w, boom } = basketScene({});
  const pole = rect(40, 20, 16, 300, '#8C959D') + rect(20, 14, 70, 12, '#8C959D');
  const p = [56, 120];
  return sky(400, 300) + pole + boom + B.back + w.svg + B.front + lanyard(w.dring, p, 14) + hook(p);
});
card('m5-anchor-coworker', 'One worker clipped to the harness of the other worker in the basket', () => {
  const B = basket(80, 330, 238, 82, { decal: true });
  const a = worker(160, 238, 0.8, { harness: true, shirt: '#5E7FA3' });
  const b = worker(255, 238, 0.8, { harness: true, shirt: '#A23F35', skin: C.skinB });
  const boom = boomTube(-60, 420, -32, 300);
  return sky(400, 300) + boom + B.back + a.svg + b.svg + B.front + lanyard(b.dring, a.dring, 14) + hook(a.dring);
});
card('m5-anchor-boom', 'Lanyard wrapped around the boom tube below the platform', () => {
  const B = basket(150, 340, 200, 82, { decal: true });
  const w = worker(240, 200, 0.8, { harness: true, shirt: '#5E7FA3' });
  const boom = boomTube(-40, 360, -30, 260);
  const p = [150, 236];
  return sky(400, 300) + boom + B.back + w.svg + B.front + lanyard(w.dring, p, 20) + `<ellipse cx="${p[0]}" cy="${p[1]}" rx="16" ry="20" fill="none" stroke="${C.ink}" stroke-width="7"/><ellipse cx="${p[0]}" cy="${p[1]}" rx="16" ry="20" fill="none" stroke="${WEB}" stroke-width="4"/>`;
});
card('m5-anchor-scissor', 'Scissor lift with complete guardrails and a closed gate, two workers inside', () => {
  let s = sky(400, 300) + ground(400, 300, 268);
  s += rect(60, 236, 280, 22, C.steel) + circ(96, 262, 14, C.dark) + circ(304, 262, 14, C.dark);
  for (let i = 0; i < 3; i++) { const y0 = 236 - i * 30; s += line(90, y0, 310, y0 - 30, C.yellow, 9) + line(310, y0, 90, y0 - 30, C.yellow, 9); }
  const fy = 146; s += rect(70, fy, 260, 14, C.steel);
  const B = basket(72, 328, fy, 74);
  const a = worker(160, fy, 0.72, { shirt: '#5E7FA3' }), b = worker(250, fy, 0.72, { shirt: '#2E6F73', skin: C.skinB, arms: 'reachup' });
  return s + B.back + a.svg + b.svg + B.front.replace(/fill="#FFC629"/, `fill="${C.steelL}"`);
});

// --- catapult strip: three panels ---
function liftPanel(ox, phase) {
  const gy = 330;
  let s = `<g transform="translate(${ox} 0)"><rect x="4" y="4" width="392" height="392" rx="16" fill="${C.sky}" stroke="${C.ink}" stroke-width="2"/>`;
  s += rect(4, gy, 392, 62, C.concL);
  if (phase >= 1) s += `<ellipse cx="232" cy="${gy + 6}" rx="30" ry="9" fill="#3B4652" stroke="${C.ink}" stroke-width="2"/>`;
  else s += `<ellipse cx="292" cy="${gy + 6}" rx="30" ry="9" fill="#3B4652" stroke="${C.ink}" stroke-width="2"/>`;
  const tilt = phase === 1 ? 4 : phase === 2 ? 2 : 0;
  s += `<g transform="rotate(${tilt} 120 ${gy})">`;
  s += rect(70, gy - 52, 170, 34, C.orange) + rect(120, gy - 86, 80, 36, C.orange) + circ(98, gy - 14, 20, C.dark) + circ(215, gy - 14 + (phase >= 1 ? 6 : 0), 20, C.dark);
  // boom with whip
  const ang = -58 - (phase === 1 ? 6 : 0);
  s += boomTube(170, gy - 70, ang, 175, 22);
  const tipX = 170 + 175 * Math.cos(ang * Math.PI / 180), tipY = gy - 70 + 175 * Math.sin(ang * Math.PI / 180);
  const bx0 = tipX - 20, bx1 = tipX + 80, by = tipY + 20;
  const B = basket(bx0, bx1, by, 52);
  const lean = phase === 1 ? 24 : 0;
  const w = worker(tipX + 34, by - (phase === 1 ? 16 : 0), 0.55, { harness: true, lean, arms: phase === 1 ? 'reachup' : 'stand' });
  const a = [bx0 + 14, by - 6];
  s += B.back + w.svg + B.front + anchorRing(a[0], a[1]) + lanyard(w.dring, [a[0], a[1] - 4], phase === 1 ? 0 : 8);
  if (phase === 1) s += `<path d="M${bx1 + 14} ${by - 70} q22 -14 18 -40 M${bx1 + 28} ${by - 50} q22 -14 18 -40" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  s += '</g>';
  if (phase === 0) s += `<path d="M250 ${gy - 6} l30 0 m-10 -8 l10 8 l-10 8" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (phase === 2) s += `<circle cx="350" cy="50" r="22" fill="#2E8540" stroke="${C.ink}" stroke-width="2.5"/><path d="M339 50 l8 8 l14 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<circle cx="34" cy="34" r="18" fill="${C.ink}"/><text x="34" y="41" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#fff">${phase + 1}</text>`;
  return s + '</g>';
}
fs.writeFileSync(path.join(ART, 'm5-catapult.svg'), doc(1200, 400, `<rect width="1200" height="400" fill="#fff"/>` + liftPanel(0, 0) + liftPanel(400, 1) + liftPanel(800, 2),
  'Catapult effect in three panels: a boom lift drives toward a pothole; the wheel drops and the boom whips, throwing the worker up; the short lanyard to the platform anchor keeps the worker in the basket.'));
console.log('m5 art written');
