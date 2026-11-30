// Renders each art SVG to PNG (with marker dots from its <!-- targets/markers --> comment) for visual review.
'use strict';
const fs = require('fs'), path = require('path');
const ART = path.resolve(__dirname, '..', '..', 'assets', 'art');
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const want = process.argv.slice(3);
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
  for (const f of fs.readdirSync(ART).filter(f => f.endsWith('.svg') && !f.startsWith('scene-') && (!want.length || want.some(w => f.includes(w))))) {
    const svg = fs.readFileSync(path.join(ART, f), 'utf8');
    const m = svg.match(/<!-- (?:targets|markers): ([^>]*?)(?: \(.*)? -->/);
    const pts = m ? m[1].split(';').map(t => t.trim().match(/(.*) ([\d.]+),([\d.]+)$/)).filter(Boolean) : [];
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/); const w = +vb[1], h = +vb[2];
    const dots = pts.map(([, n, x, y]) => `<div style="position:absolute;left:${x}%;top:${y}%;width:16px;height:16px;margin:-8px;border-radius:50%;background:#e0f;opacity:.8"></div><div style="position:absolute;left:${x}%;top:${y}%;font:12px sans-serif;color:#a0c;background:#fff8">${n}</div>`).join('');
    const tmp = path.join(OUT, f + '.html');
    fs.writeFileSync(tmp, `<html><body style="margin:0"><div style="position:relative;width:${w}px;height:${h}px"><img src="file://${path.join(ART, f)}" style="width:100%;height:100%">${dots}</div></body></html>`);
    await p.setViewportSize({ width: w, height: h }); await p.goto('file://' + tmp);
    await p.screenshot({ path: path.join(OUT, f.replace('.svg', '.png')) });
  }
  await b.close();
})();
