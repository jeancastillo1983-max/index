#!/usr/bin/env python3
"""Curriculum hub page: every course edition (EN/ES) with preview link, figures, deliverables and review items.
   python3 tools/hub/build-hub.py  ->  docs/curriculum-hub/index.html (publish it as the claude.ai preview page).
   Figures come from each course folder (tools/hub/facts.js); preview links and review notes are listed below."""
import json, base64, html, sys, os
SP = os.path.dirname(os.path.abspath(__file__))   # tools/hub
REPO = os.path.abspath(os.path.join(SP, '..', '..'))
import subprocess; FJ = os.path.join(REPO, 'dist', 'curriculum-facts.json'); os.makedirs(os.path.dirname(FJ), exist_ok=True)
subprocess.run(['node', os.path.join(SP, 'facts.js'), FJ], cwd=REPO, check=True)
facts = {o['c']: o for o in json.load(open(FJ))}
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
logo = b64(f'{REPO}/fall-protection-cp/assets/img/upchurch-logo.png')
logo_w = b64(f'{REPO}/fall-protection-cp/assets/img/upchurch-logo-white.png')
E = html.escape

PREVIEW = {
 'fall-protection-cp': 'https://claude.ai/artifact/E1fdyANqv5aPv931si1rRz',
 'fall-protection-cp-es': 'https://claude.ai/artifact/1hTmDyiG9dvRpGUoi4LVfa',
 'excavation-cp': 'https://claude.ai/artifact/H6GyHAGvv4dRNQuDYXn3ve',
 'excavation-cp-es': 'https://claude.ai/artifact/WqLhnLRnBnw3xpvwMYRBZu',
 'ladders-stairways': 'https://claude.ai/artifact/DZ2EZhwUhvuqYWHFcVsvKt',
 'ladders-stairways-es': 'https://claude.ai/artifact/YMsZEvqa5smqBcFT8RsVjw',
 'silica-cp': 'https://claude.ai/artifact/KRW5oz8oG7GY9qn7aPuy9A',
 'silica-cp-es': 'https://claude.ai/artifact/7jLQaGAmMbrnKw6qH7iorj',
 'rigging-signal-person': 'https://claude.ai/artifact/4osMhRahuroD88mYCzZo7t',
 'rigging-signal-person-es': 'https://claude.ai/artifact/FTBfScdexyQJuZnCsjzU2e',
 'aerial-lifts-mewp': 'https://claude.ai/artifact/Wyghqb16Q5Rox8epH7JUTk',
 'aerial-lifts-mewp-es': 'https://claude.ai/artifact/76yHsiTdx2L5Srv61mroqb',
}
COURSES = [
 dict(slug='fall-protection-cp', std='29 CFR 1926 Subpart M · ANSI/ASSP Z359', audience='Foremen and lead hands', cert='FPCP',
   signoff='Field verification by the safety manager (8 tasks)',
   review=['Qualified-person review of the 40-slot exam pool (120 items) and every clearance number.',
           'Videos: confirm all 22 are still online before rollout.']),
 dict(slug='excavation-cp', std='29 CFR 1926 Subpart P (1926.650–652), Appendices A–F', audience='Foremen and competent persons', cert='EXCP',
   signoff='Field verification by the safety manager',
   review=['Qualified-person review of soil classification, protective-system and exam items flagged in docs/excavation-cp/.',
           'Utility marks, soil tests and rescue use illustrations; no PPE-compliant photo was found.']),
 dict(slug='ladders-stairways', std='29 CFR 1926.32(f) · Subpart X (1926.1050–1060) · ANSI A14', audience='Foremen and competent persons', cert='LADCP',
   signoff='Field verification by the safety manager before designation (7 tasks)',
   review=['Reworked to competent-person level: the learner approves, corrects or stops the crew\'s access, inspects and tags out ladders, and trains the crew (1926.1060).',
           'Confirm the Upchurch policy line "Type I or better on our jobs" before rollout.',
           'No new ladder photo passed the PPE rule; the course keeps licensed DOL/Pexels photos and illustrations.']),
 dict(slug='silica-cp', std='29 CFR 1926.1153 · Table 1', audience='Foremen and competent persons', cert='SILICA',
   signoff='Field verification by the safety manager',
   review=['Qualified-person review of the technical content and all 45 exam keys (Table 1 rows were checked word for word).',
           'Patient and public protection pages are labelled good practice and an owner requirement, not the standard.',
           'Run the SCORM package through your LMS once.']),
 dict(slug='rigging-signal-person', std='29 CFR 1926.251 · Subpart CC (1926.1400–1442) · ASME B30', audience='Foremen and lift leaders', cert='RCP',
   signoff='Field verification by the safety manager (8 items)',
   review=['Scope changed in that session to a competent-person course; signal-person qualification and its practical form were dropped.',
           'Qualified-person review of ASME and manufacturer figures (shackle and eyebolt reductions, hook limits, D/d chart) and five hand-signal poses.',
           'Module 5 cites 1926.1419(g), which is not in that module\'s citation list; confirm or remove.']),
 dict(slug='aerial-lifts-mewp', std='29 CFR 1926.453 · 1926.21(b)(2) · ANSI/SAIA A92.20/22/24', audience='Operators, occupants and foremen', cert='MEWP',
   signoff='Practical evaluation by a qualified evaluator, plus familiarization on each make and model',
   review=['ANSI details (inspection intervals, wind rating, load sensing, record retention) came from secondary summaries; check against the standards.',
           'Only 9 real photos (reused from Fall Protection); other picture slots use credited illustration crops. Wikimedia downloads were blocked.',
           'Several videos are from IPAF, WorkSafeBC and WorkSafe Victoria; the course tells learners to use OSHA distances.',
           'In about 38 of 81 single-answer items the right answer is still the longest option.']),
]
ES_REVIEW = 'Spanish edition: legal review of the certificate wording; a native speaker should listen to the voice cast (Kokoro has three native Spanish voices, so other characters are English voices speaking Spanish); a bilingual reviewer checks the regional terms listed in docs/<course>-es/.'

def dur(m): return f'{m} min' if m < 120 else (f'{m/60:.1f}'.rstrip('0').rstrip('.') + ' h')
def deliv_dir(slug): return 'deliverables/' if slug == 'fall-protection-cp' else f'deliverables/{slug}/'

def edition(slug, lang):
    f = facts.get(slug, {})
    url = PREVIEW.get(slug, '')
    lab = 'English' if lang == 'en' else 'Español'
    if f.get('missing'):
        return f'''<div class="ed is-pending"><div class="ed-head"><span class="lang">{lab}</span><span class="chip chip-wait">Narration in progress</span></div>
<p class="ed-title">Spanish edition</p><p class="muted">Being re-voiced with Latin-American pronunciation. The link appears here when it is merged.</p></div>'''
    stats = [('Length', dur(f['minutes'])), ('Modules', f['modules']), ('Lessons', f['lessons']), ('Screens', f['blocks']),
             ('Exam', f"{f['examCount']} of {f['pool']} · {f['critical']} critical"), ('Narration', f"{f['audioMin']} min · {f['clips']} clips"),
             ('Decks', f['decks']), ('Job aids', f['pdfs']), ('SCORM', f"{f['scormMB']} MB")]
    dl = ''.join(f'<div><dt>{k}</dt><dd>{E(str(v))}</dd></div>' for k, v in stats)
    link = f'<a class="btn" href="{url}" target="_blank" rel="noopener">Open preview<span aria-hidden="true">↗</span></a>' if url else ''
    return f'''<div class="ed"><div class="ed-head"><span class="lang">{lab}</span><span class="chip chip-ok">Built and tested</span></div>
<p class="ed-title">{E(f['title'])}</p><p class="ed-sub">{E(f.get('subtitle', ''))}</p>
<dl class="stats">{dl}</dl>
<div class="ed-foot">{link}<code class="path">{E(deliv_dir(slug))}{E(f.get('prefix') or '')}_*</code></div></div>'''

cards = []
for i, c in enumerate(COURSES):
    en = facts[c['slug']]
    short = en['minutes'] <= 90
    review = ''.join(f'<li>{E(r)}</li>' for r in c['review'])
    cards.append(f'''<article class="course" id="{c['slug']}" data-len="{'short' if short else 'long'}">
<header class="course-head"><div><p class="eyebrow">{E(c['audience'])} · {dur(en['minutes'])}</p><h2>{E(en['title'])}</h2>
<p class="std">{E(c['std'])}</p></div><p class="signoff"><span>Sign-off</span>{E(c['signoff'])}</p></header>
<div class="eds">{edition(c['slug'], 'en')}{edition(c['slug'] + '-es', 'es')}</div>
<details class="review"><summary>Before rollout <span class="count">{len(c['review']) + 1}</span></summary><ul>{review}<li>{E(ES_REVIEW.replace('<course>', c['slug']))}</li></ul></details>
</article>''')

built = [f for f in facts.values() if not f.get('missing')]
tot = dict(editions=len(built), hours=sum(f['minutes'] for f in built if f['lang'] == 'en') / 60,
           clips=sum(f['clips'] for f in built), audio=sum(f['audioMin'] for f in built), decks=sum(f['decks'] for f in built),
           pdfs=sum(f['pdfs'] for f in built), items=sum(f['pool'] for f in built if f['lang'] == 'en'))
pending = 12 - len(built)

page = open(os.path.join(SP, 'template.html'), encoding='utf-8').read()
for k, v in {'{{LOGO}}': logo, '{{LOGO_W}}': logo_w, '{{CARDS}}': '\n'.join(cards),
             '{{EDITIONS}}': str(tot['editions']), '{{PENDING}}': (f'{pending} more finishing' if pending else 'all 12 built'),
             '{{HOURS}}': f"{tot['hours']:g}", '{{ITEMS}}': str(tot['items']), '{{AUDIO}}': f"{tot['audio'] / 60:.1f}",
             '{{CLIPS}}': f"{tot['clips']:,}", '{{DECKS}}': str(tot['decks']), '{{PDFS}}': str(tot['pdfs'])}.items():
    page = page.replace(k, v)
open(os.path.join(REPO, 'docs', 'curriculum-hub', 'index.html'), 'w', encoding='utf-8').write(page)
print('written', len(page), 'bytes;', tot, 'pending', pending)
