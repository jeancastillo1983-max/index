// renders a contact sheet of m5 art to dist/aerial-lifts-mewp/m5-preview.png
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const dir = path.resolve(__dirname, '..', '..', 'assets', 'art');
  const files = fs.readdirSync(dir).filter(f => f.startsWith('m5-'));
  const html = '<html><body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:6px;width:1240px">' + files.map(f => `<img src="file://${dir}/${f}" style="${f.includes('catapult') ? 'width:1200px' : 'width:400px'}">`).join('') + '</body></html>';
  const out = path.resolve(__dirname, '..', '..', '..', 'dist', 'aerial-lifts-mewp'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, '_m5.html'), html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1240, height: 800 } });
  await p.goto('file://' + path.join(out, '_m5.html')); await p.screenshot({ path: path.join(out, 'm5-preview.png'), fullPage: true }); await b.close();
})();
