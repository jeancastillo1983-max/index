# Generates aerial-lifts-mewp/jobaids/mewp-rescue-plan.html (page 1 blank, page 2 Riverside example).
import os, html
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'jobaids', 'mewp-rescue-plan.html')

def f(v):  # fill cell
    return f'<span class="fill">{v}</span>' if v else '<span class="write"></span>'
def t(on): return '<i class="tick on"></i>' if on else '<i class="tick"></i>'

def sheet(ex=None):
    e = ex or {}
    g = lambda k: e.get(k, '')
    kicker = 'Aerial Lifts &amp; MEWPs · Module 8 job aid' + (' · <span class="example">Filled-in example</span>' if ex else '')
    title = 'MEWP Rescue Plan' + (': Riverside North Face' if ex else '')
    sub = ('Example only. Riverside Medical Office is a fictional project used throughout the course.' if ex else
           'One page per lift location. Checked with today\'s crew, before anyone goes up. <cite>ANSI/SAIA A92.22</cite> <cite>1926.453(b)(2)(ix)</cite>')
    meth = e.get('meth', set())
    s = f'''<div class="sheet{' ex' if ex else ''}">
  <div class="ja-head"><div><div class="kicker">{kicker}</div><h1 class="ja-title">{title}</h1><p class="ja-sub">{sub}</p></div>
    <div class="brand"><img src="../assets/img/upchurch-logo.png" alt="Upchurch"></div></div>
  <div class="stripe"></div>
  <div class="ids">
    <div><label>Project</label>{f(g('project'))}</div>
    <div><label>Lift location / task</label>{f(g('loc'))}</div>
    <div><label>Max platform height</label>{f(g('height'))}</div>
    <div><label>MEWP (make / model / unit #)</label>{f(g('mewp'))}</div>
    <div><label>Prepared by (MEWP supervisor)</label>{f(g('by'))}</div>
    <div><label>Date / re-verify when</label>{f(g('date'))}</div>
  </div>

  <h2><span class="n">1</span>What could go wrong up there?</h2>
  <div class="opts">
    <span>{t('a' in meth)}Operator ill or hurt on the platform</span><span>{t('b' in meth)}Machine fault: platform controls dead</span>
    <span>{t('c' in meth)}No power / out of fuel or battery</span><span>{t('d' in meth)}Occupant thrown, hanging from lanyard</span>
    <span>{t('e' in meth)}Platform caught on structure (crush / entrapment)</span><span>{t('f' in meth)}Line contact (stay on, call utility)</span>
  </div>

  <h2><span class="n">2</span>How we bring them down</h2>
  <div class="two">
    <div class="box"><span class="lbl">Primary: ground controls on this machine</span>
      <ol class="steps"><li>Key switch to GROUND; both e-stops out.</li><li>Hold function enable.</li><li>Clear structure first (swing / retract), then lower slowly with a spotter.</li></ol>
      <span class="lbl">Where the ground station is</span>{f(g('gs'))}</div>
    <div class="box"><span class="lbl">If there's no power: emergency lowering</span>
      <span class="lbl" style="margin-top:4px">Method on this model (aux power / manual valve) and where</span>{f(g('aux'))}
      <span class="lbl" style="margin-top:6px">Backup: second MEWP that can reach (unit #, where staged)</span>{f(g('backup'))}</div>
  </div>

  <h2><span class="n">3</span>People (named, on shift, trained on this machine)</h2>
  <table><thead><tr><th>Role</th><th>Name</th><th>Backup</th><th>Shown ground controls &amp; lowering (date)</th></tr></thead><tbody>
    <tr><td>Rescue lead (MEWP supervisor)</td><td>{g('p1')}</td><td>{g('p1b')}</td><td>{g('p1d')}</td></tr>
    <tr><td>Ground-control person (stays on the ground while the lift is up)</td><td>{g('p2')}</td><td>{g('p2b')}</td><td>{g('p2d')}</td></tr>
    <tr><td>Spotter during lowering</td><td>{g('p3')}</td><td>{g('p3b')}</td><td>{g('p3d')}</td></tr>
    <tr><td>911 caller</td><td>{g('p4')}</td><td>{g('p4b')}</td><td></td></tr>
    <tr><td>Gate runner (meets EMS, walks them in)</td><td>{g('p5')}</td><td>{g('p5b')}</td><td></td></tr>
  </tbody></table>

  <h2><span class="n">4</span>Checked today, before anyone goes up</h2>
  <table class="equip"><thead><tr><th>Item</th><th>Where / note</th><th class="c">OK</th><th>By / time</th></tr></thead><tbody>
    <tr><td>Manual on board; ground station decals readable</td><td>{g('c1')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
    <tr><td>Ground controls function tested (pre-start)</td><td>{g('c2')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
    <tr><td>Fuel / charge enough for the shift; aux power works</td><td>{g('c3')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
    <tr><td>Radio channel / phone signal at the ground station</td><td>{g('c4')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
    <tr><td>Backup MEWP staged, charged, keys location</td><td>{g('c5')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
    <tr><td>First aid kit / AED; harness relief straps</td><td>{g('c6')}</td><td class="c">{t(ex)}</td><td>{g('ct')}</td></tr>
  </tbody></table>

  <div class="two">
    <div><h2><span class="n">5</span>For the 911 call</h2>
      <span class="lbl">Site address</span>{f(g('addr'))}<span class="lbl" style="margin-top:5px">Gate EMS should use</span>{f(g('gate'))}<span class="lbl" style="margin-top:5px">Utility emergency number (line contact)</span>{f(g('util'))}</div>
    <div><h2><span class="n">6</span>When it happens</h2>
      <ol class="steps">
        <li><b>Call it out</b>, radio it. 911 and the rescue start at the same time; runner to the gate.</li>
        <li><b>Look before you lower:</b> structure, canopy, lines, people below.</li>
        <li><b>Hanging worker:</b> lower the platform now, slowly; keep talking to them.</li>
        <li><b>Medical evaluation</b> for anyone rescued, even if they "feel fine".</li>
        <li><b>Tag out</b> the machine and any harness or lanyard that arrested a fall. Report; fix the plan.</li>
      </ol></div>
  </div>

  <h2><span class="n">7</span>Drill record</h2>
  <table><thead><tr><th>Date</th><th>Who ran the ground controls</th><th>Time to platform on the ground</th><th>What we fixed</th><th>Initials</th></tr></thead>
    <tbody><tr><td>{g('dd') or '&nbsp;'}</td><td>{g('dw')}</td><td>{g('dt')}</td><td>{g('df')}</td><td>{g('di')}</td></tr></tbody></table>
  <div class="ja-foot"><span>Prompt rescue: someone hanging still in a harness can pass out within minutes (OSHA SHIB 03-24-2004). 911 is part of every plan, never the whole plan. Use the decals and manual of the machine on site.</span><span>MEWP-2026 · Rescue Plan v1.0</span></div>
</div>
'''
    return s

EX = dict(project='Riverside Medical Office', loc='North face curtain wall, grid lines 1–4', height='About 42 ft (Level 3 head)',
          mewp='60-ft telescopic boom, unit B-2 (rental)', by='Tasha (lead hand, MEWP supervisor)', date='Mon 6:40 a.m. · re-verify each shift / new machine',
          meth=set('abcde'), gs='Rear of the turntable, driver side; key stays in the switch',
          aux='Aux power button under the guard on the ground panel; hold with function enable (decal on panel)',
          backup='B-1 (45-ft articulating), staged at the NE corner, charged; keys in the lockbox',
          p1='Tasha', p1b='Ray', p1d='Mon (with Owen)', p2='Dee', p2b='Nina', p2d='Mon 6:40', p3='Nina', p3b='Marco', p3d='Mon 6:40',
          p4='Marco', p4b='Jordan', p5='Nina\'s apprentice', p5b='Gate guard',
          c1='Manual box on platform; decals clean', c2='Done at pre-start', c3='Fuel 3/4; aux tested', c4='Ch. 3 at the north lot', c5='B-1 at NE corner', c6='Kit + AED in the north trailer',
          ct='Dee 6:45', addr='Riverside Medical Office, River Rd (north gate)', gate='North gate off River Road', util='Posted on the north-lot sign board',
          dd='Mon', dw='Dee', dt='3 min 40 s', df='Fuel check added to 6:40 walk', di='T.')

head = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>MEWP Rescue Plan — Aerial Lifts &amp; MEWPs</title>
<link rel="stylesheet" href="jobaid.css">
<style>
  .sheet { font-size: 8.6pt; zoom: .88; }
  .ids { display: grid; grid-template-columns: 1.2fr 1.2fr 1fr; gap: 2px 14px; margin: 0 0 4px; }
  .ids label, .lbl { font: 700 7.5pt/1 var(--display); text-transform: uppercase; letter-spacing: .08em; color: var(--muted); display: block; }
  .ids .write { margin-top: 7px; }
  .fill { color: var(--blue); font-weight: 600; font-size: 8.6pt; display: block; min-height: 14px; border-bottom: 1px solid var(--ink); padding-top: 2px; }
  .ex td { color: var(--blue); font-weight: 600; }
  h2 .n { display: inline-block; background: var(--orange); color: #fff; width: 18px; text-align: center; border-radius: 3px; margin-right: 6px; }
  h2 { margin: 7px 0 4px; font-size: 11.5pt; }
  table { font-size: 8.2pt; margin: 2px 0 4px; }
  td { padding: 3px 6px; height: 13px; } th { padding: 4px 6px; }
  table.equip td:first-child { width: 2.9in; }
  td.c, th.c { width: 0.45in; text-align: center; }
  .ja-head { margin-bottom: 8px; } .stripe { margin-bottom: 8px; }
  .opts { display: flex; flex-wrap: wrap; gap: 3px 14px; font-size: 8.4pt; }
  .opts span { display: inline-flex; gap: 5px; align-items: center; }
  .tick.on { background: var(--blue); box-shadow: inset 0 0 0 2px #fff; }
  ol.steps { margin: 2px 0 2px; padding-left: 16px; font-size: 8.2pt; line-height: 1.32; } ol.steps li { margin-bottom: 1px; }
  .box { padding: 5px 8px; } .two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .example { color: var(--blue); }
  table, .box, .two { break-inside: avoid; page-break-inside: avoid; }
  .ja-foot { margin-top: 8px; }
</style></head><body>
'''
open(OUT, 'w').write(head + sheet() + '\n' + sheet(EX) + '</body></html>\n')
print('wrote', OUT)
