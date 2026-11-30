/* Spanish branded title-card posters (1280x720, no people) for videos whose YouTube thumbnail failed the PPE rule.
   node aerial-lifts-mewp-es/dev/make-title-cards.js aerial-lifts-mewp-es <tmpdir> */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = process.argv[2], OUT = process.argv[3];
const src = fs.readFileSync(path.join(ROOT, 'content/media.js'), 'utf8');
const items = [...src.matchAll(/^  (vid_[a-z_0-9]+): (\{.*\}),$/mg)].map(m => JSON.parse(m[2])).filter(d => d.posterNote);
const font = f => 'file://' + path.resolve(ROOT, 'assets/fonts', f);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  for (const d of items) {
    const title = d.title.replace(/ \(video en inglés\)$/, '');
    const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:BC;font-weight:500;src:url(${font('barlow-condensed-500.woff2')})}
@font-face{font-family:BC;font-weight:700;src:url(${font('barlow-condensed-700.woff2')})}
@font-face{font-family:BC;font-weight:800;src:url(${font('barlow-condensed-800.woff2')})}
body{margin:0;width:1280px;height:720px;background:#10161C;font-family:BC;position:relative;overflow:hidden}
.k{position:absolute;left:80px;top:72px;color:#8EC1FF;font-weight:700;font-size:30px;letter-spacing:.3px}
.t{position:absolute;left:80px;top:150px;width:720px;color:#fff;font-weight:800;font-size:${title.length > 70 ? 60 : 74}px;line-height:1.08}
.s{color:#C9CED6;font-weight:500;font-size:38px;margin-top:12px;line-height:1.2}
.play{position:absolute;left:948px;top:208px;width:185px;height:185px;border-radius:50%;background:#0A74E6}
.play:after{content:'';position:absolute;left:62px;top:46px;border-left:80px solid #fff;border-top:47px solid transparent;border-bottom:47px solid transparent}
.band{position:absolute;left:0;right:0;top:624px;height:56px;background:repeating-linear-gradient(-60deg,#FFC629 0 30px,#10161C 30px 56px)}
</style><div class="k">VIDEO · CAPACITACIÓN EN SEGURIDAD UPCHURCH</div>
<div class="t">${title}<div class="s">${d.channel} · ${d.duration} · Video en inglés</div></div><div class="play"></div><div class="band"></div>`;
    const f = path.join(OUT, 'card.html'); fs.writeFileSync(f, html);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(ROOT, d.poster), type: 'jpeg', quality: 88 });
    console.log('card', d.poster);
  }
  await b.close();
})();
