const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const dir = path.resolve(__dirname, '../../assets/art'), out = process.argv[2], pre = process.argv[3], w = +process.argv[4];
(async () => { const files = fs.readdirSync(dir).filter(f => f.startsWith(pre) && f.endsWith('.svg')).sort();
 const html = `<html><body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;gap:6px;width:${w*4+30}px">${files.map(f => `<div style="font:12px Arial"><img src="file://${dir}/${f}" style="width:${w}px;display:block">${f}</div>`).join('')}</body></html>`;
 const tmp = out + '.html'; fs.writeFileSync(tmp, html); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w*4+30, height: 400 } });
 await p.goto('file://' + tmp); await p.screenshot({ path: out, fullPage: true }); await b.close(); })();
