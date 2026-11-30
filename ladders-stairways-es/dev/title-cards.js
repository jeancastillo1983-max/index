// Branded video title cards (playbook §1): 1280×720, #10161C ground, caution stripe, white title, play button, no people.
// node ladders-stairways-es/dev/title-cards.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const OUT = path.join(__dirname, '..', 'assets', 'video');
const cards = [
  ['5QY8MKxehmQ', 'No te dejes caer', 'Uso seguro de escaleras · CPWR · video en inglés'],
  ['jeeKSlteKZY', 'Uso seguro de escaleras en la construcción', 'CPWR – The Center for Construction Research and Training · video en inglés'],
  ['tcsdVup8NzA', 'Seguridad en escaleras de tijera', 'American Ladder Institute · video en inglés']
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  for (const [id, title, sub] of cards) {
    const html = `<html><body style="margin:0;width:1280px;height:720px;background:#10161C;font-family:Arial,Helvetica,sans-serif;position:relative;overflow:hidden">
      <div style="position:absolute;left:0;right:0;top:470px;height:44px;background:repeating-linear-gradient(-45deg,#FFC629 0 34px,#10161C 34px 68px)"></div>
      <div style="position:absolute;left:96px;top:150px;width:900px;color:#fff;font-weight:800;font-size:76px;line-height:1.05;text-transform:uppercase;letter-spacing:1px">${title}</div>
      <div style="position:absolute;left:96px;top:560px;color:#C9D3DC;font-size:30px">${sub}</div>
      <div style="position:absolute;right:120px;top:190px;width:150px;height:150px;border-radius:50%;background:#0074E4;display:flex;align-items:center;justify-content:center">
        <div style="width:0;height:0;border-top:36px solid transparent;border-bottom:36px solid transparent;border-left:58px solid #fff;margin-left:14px"></div></div>
    </body></html>`;
    const f = path.join(__dirname, '_card.html'); fs.writeFileSync(f, html);
    await p.goto('file://' + f); await p.screenshot({ path: path.join(OUT, id + '.jpg'), type: 'jpeg', quality: 88 });
  }
  fs.unlinkSync(path.join(__dirname, '_card.html')); await b.close(); console.log('cards written');
})();
