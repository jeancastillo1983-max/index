// Renders a scene SVG into assets/art and PNG previews (+ debug overlay of hazard boxes from dev/scenes/<name>.js).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = async function render(name, svg) {
  const ART = path.join(__dirname, '..', '..', 'assets', 'art');
  const OUT = path.join(__dirname, '..', '..', '..', 'dist', 'aerial-lifts-mewp', 'scene-previews');
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(ART, `scene-${name}.svg`), svg);
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: path.join(OUT, `${name}.png`) });
  const sf = path.join(__dirname, '..', 'scenes', `${name}.js`);
  if (fs.existsSync(sf)) {
    const sb = { COURSE: { scenes: {}, addScene(id, s) { this.scenes[id] = s; } } };
    vm.createContext(sb); vm.runInContext(fs.readFileSync(sf, 'utf8'), sb);
    const sc = sb.COURSE.scenes[name];
    const box = (h, c, d) => `<div style="position:absolute;left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%;border:3px ${d} ${c};background:${c}22"><span style="background:${c};color:#fff;font:13px Arial;padding:1px 3px">${h.id}</span></div>`;
    const boxes = sc.hazards.map(h => box(h, '#e00', 'solid')).join('') + (sc.decoys || []).map(h => box(h, '#0a0', 'dashed')).join('');
    await p.setContent(`<html><body style="margin:0"><div style="position:relative;width:1600px;height:900px">${svg}<div style="position:absolute;inset:0">${boxes}</div></div></body></html>`);
    await p.screenshot({ path: path.join(OUT, `${name}-debug.png`) });
  }
  await b.close();
  console.log(`scene-${name}.svg + previews in dist/aerial-lifts-mewp/scene-previews`);
};
