// Branded YouTube title cards (1280x720) for posters that fail the PPE rule. node excavation-cp-es/dev/title-cards.js
// Spanish edition: [channel, Spanish title, English-only?]
const { chromium } = require('playwright'); const path = require('path');
const cards = {
  '29lCiaj3OIk': ['NAHB', 'Seguridad en zanjas y excavaciones', true],
  'Ym5UIJArWbs': ['NAHB', 'Seguridad en zanjas', false],
  'uLs1_8yohb8': ['Oregon OSHA', 'Un derrumbe de zanja, grabado en video', true]
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  for (const [id, [ch, t, en]] of Object.entries(cards)) {
    await p.setContent(`<html><body style="margin:0;width:1280px;height:720px;background:#10161C;font-family:Arial,sans-serif;position:relative;overflow:hidden">
<div style="position:absolute;left:0;right:0;top:80px;height:36px;background:repeating-linear-gradient(-45deg,#FFC629 0 28px,#10161C 28px 56px)"></div>
<div style="position:absolute;left:90px;top:190px;color:#9FB3C4;font-size:34px;letter-spacing:4px;text-transform:uppercase;font-weight:700">Video · ${ch}</div>
<div style="position:absolute;left:90px;top:250px;width:780px;color:#fff;font-size:68px;font-weight:800;line-height:1.08">${t}${en ? '<div style="margin-top:22px;color:#9FB3C4;font-size:32px;font-weight:700;line-height:1.2">(en inglés)</div>' : ''}</div>
<div style="position:absolute;right:150px;top:270px;width:170px;height:170px;border-radius:50%;background:#0074E4;display:flex;align-items:center;justify-content:center"><div style="width:0;height:0;border-top:42px solid transparent;border-bottom:42px solid transparent;border-left:68px solid #fff;margin-left:14px"></div></div>
<div style="position:absolute;left:0;right:0;bottom:80px;height:36px;background:repeating-linear-gradient(-45deg,#FFC629 0 28px,#10161C 28px 56px)"></div>
</body></html>`);
    await p.screenshot({ path: path.join(__dirname, '..', 'assets', 'video', id + '.jpg'), type: 'jpeg', quality: 85 });
  }
  await b.close();
})();
