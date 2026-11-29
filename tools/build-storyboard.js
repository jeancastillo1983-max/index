#!/usr/bin/env node
/* Master storyboard (.docx) generated from the course content — the single source for
   Rise 360, Storyline 360, PowerPoint and the HTML5/SCORM build.
   Output: deliverables/FallProtection-CP_Storyboard.docx */
'use strict';
const fs = require('fs');
const path = require('path');
const docx = require('docx');
const { loadCourse } = require('./load-content');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  AlignmentType, HeadingLevel, PageBreak, Header, Footer, PageNumber, TableOfContents, LevelFormat, VerticalAlign, ImageRun
} = docx;
let sizeOf = null; try { const m = require('image-size'); sizeOf = m.imageSize || m; } catch (e) { /* thumbnails without size */ }
const PATHS = require('./paths');
const THUMBS = path.join(PATHS.DIST, 'thumbs');

const ROOT = path.resolve(__dirname, '..');
const { COURSE, FP } = loadCourse({ quiet: true });
const OUT = path.join(PATHS.DELIV, `${PATHS.prefix(COURSE.meta)}_Storyboard.docx`);

/* ---------- palette / type ---------- */
const NAVY = '10161C', ORANGE = '0074E4', INK = '14202B', MUTED = '4F5D6A', SOFT = 'F1F4F6', LINE = 'C9D2DA', BLUE = '1F5FAE', GOOD = '008200', BAD = 'C23A2E', AMBER = 'A86A00';
const FONT = 'Arial', MONO = 'Consolas';
const PAGE_W = 12240, MARGIN = 1080, CONTENT_W = PAGE_W - 2 * MARGIN; // 10080
const LABEL_W = 1900, VALUE_W = CONTENT_W - LABEL_W;

/* ---------- inline HTML → TextRuns ---------- */
function runs(html, base = {}) {
  const out = [];
  const s = String(html == null ? '' : html).replace(/<br\s*\/?>/gi, ' ').replace(/&nbsp;/g, ' ');
  const re = /<(\/?)(b|strong|em|i|cite|span)[^>]*>|<[^>]+>/gi;
  let last = 0, m, st = { b: 0, i: 0, c: 0 };
  const push = t => {
    if (!t) return;
    t = t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    out.push(new TextRun(Object.assign({ text: t, font: st.c ? MONO : FONT, bold: !!st.b || base.bold, italics: !!st.i || base.italics,
      color: st.c ? BLUE : (base.color || INK), size: st.c ? (base.size || 20) - 2 : (base.size || 20) })));
  };
  while ((m = re.exec(s))) {
    push(s.slice(last, m.index)); last = re.lastIndex;
    const close = m[1] === '/', tag = (m[2] || '').toLowerCase();
    if (tag === 'b' || tag === 'strong') st.b += close ? -1 : 1;
    else if (tag === 'em' || tag === 'i') st.i += close ? -1 : 1;
    else if (tag === 'cite') st.c += close ? -1 : 1;
  }
  push(s.slice(last));
  return out.length ? out : [new TextRun({ text: '', font: FONT })];
}
const P = (html, opt = {}) => new Paragraph({ children: runs(html, opt.run || {}), spacing: { after: opt.after == null ? 80 : opt.after, before: opt.before || 0 }, alignment: opt.align, numbering: opt.bullet ? { reference: 'bullets', level: opt.level || 0 } : undefined, keepNext: opt.keepNext });
const paras = body => (Array.isArray(body) ? body : String(body || '').split(/\n\n+/)).filter(Boolean);
const bullets = (list, run) => list.map(t => P(t, { bullet: true, run, after: 40 }));
const H1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t })] });
const H2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t })] });
const H3 = t => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t })] });
const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(children, width, opt = {}) {
  return new TableCell({ children: Array.isArray(children) ? children : [children], width: { size: width, type: WidthType.DXA }, borders,
    shading: opt.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: opt.fill } : undefined,
    margins: { top: 70, bottom: 70, left: 110, right: 110 }, columnSpan: opt.span, verticalAlign: opt.vAlign || VerticalAlign.TOP });
}
function grid(headers, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const head = new TableRow({ tableHeader: true, children: headers.map((h, i) => cell(P(h, { run: { bold: true, color: 'FFFFFF', size: 18 }, after: 0 }), widths[i], { fill: NAVY })) });
  const body = rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell((Array.isArray(c) ? c : [c]).map(x => x instanceof Paragraph ? x : P(String(x), { run: { size: 18 }, after: 30 })), widths[i], { fill: ri % 2 ? SOFT : undefined })) }));
  return new Table({ width: { size: total, type: WidthType.DXA }, columnWidths: widths, rows: [head].concat(body) });
}

/* ---------- block → storyboard screen ---------- */
const T = require('./labels')(COURSE.meta);
const RISE = T('sb.RISE'), SL = T('sb.SL');
const TYPES = ['hero', 'text', 'quote', 'dialogue', 'image', 'art', 'video', 'callout', 'stats', 'cards', 'accordion', 'tabs', 'process', 'timeline',
  'labeled', 'table', 'pyramid', 'poll', 'reflect', 'mcq', 'testout', 'story', 'charintro', 'coursemap', 'checklist', 'download', 'continue',
  'scenario', 'hotspot', 'sort', 'anchorjudge', 'sequence', 'match', 'clearance', 'swing', 'checkreview', 'toolbox', 'commitment'];
const BUILD = {}, LABEL = {};
TYPES.forEach(k => { BUILD[k] = T('build.' + k, { RISE, SL }); LABEL[k] = T('block.' + k); });
const toneTxt = t => (['good', 'ok', 'bad'].includes(t) ? T('tone.' + t) : '');

function mcqLines(q) {
  const lines = [`<b>${T('sb.q')}</b> ${q.question || q.stem}${q.multi ? ` <em>${T('sb.selectAll')}</em>` : ''}`];
  (q.options || []).forEach((o, i) => lines.push(`${o.correct ? '✔' : '○'} ${String.fromCharCode(65 + i)}. ${o.text}${o.fb ? ` — <em>${o.fb}</em>` : ''}`));
  if (q.explain) lines.push(`<b>${T('sb.explain')}</b> ${q.explain}`);
  if (q.cite) lines.push(`<b>${T('sb.cite')}</b> <cite>${q.cite}</cite>`);
  return lines;
}

function describe(b) {
  const on = [], logic = [];
  const add = (arr, x) => paras(x).forEach(p => arr.push(p));
  switch (b.type) {
    case 'hero': if (b.kicker) on.push(`<b>${b.kicker}</b>`); on.push(`<b>${b.title}</b>`); add(on, b.text); break;
    case 'text': if (b.heading) on.push(`<b>${b.heading}</b>`); add(on, b.body); break;
    case 'quote': on.push(`<b>${FP.char(b.speaker).name}:</b> “${b.text}”`); break;
    case 'dialogue': if (b.title) on.push(`<b>${b.title}</b>`); b.lines.forEach(l => on.push(`<b>${FP.char(l.speaker).name}:</b> ${l.text}`)); logic.push(T('sb.dialogueLogic')); break;
    case 'image': case 'art': if (b.caption) on.push(b.caption); break;
    case 'video': { const m = FP.media(b.media); if (m) on.push(`<b>${m.title}</b> — ${m.channel || ''} ${m.duration ? '(' + m.duration + ')' : ''}`, m.url || ''); if (b.caption) on.push(b.caption); if (b.watchFor || (m && m.why)) on.push(`<b>${T('sb.watchFor')}</b> ${String(b.watchFor || m.why).replace(/^watch for:?\s*/i, '')}`); break; }
    case 'callout': on.push(`<b>[${T('sb.variant.' + b.variant, null, b.variant.toUpperCase())}]${b.title ? ' ' + b.title : ''}</b>`); add(on, b.body); if (b.cite) on.push(`<cite>${b.cite}</cite>`); if (b.input) logic.push(T('sb.calloutInput')); break;
    case 'stats': b.items.forEach(i => on.push(`<b>${i.value}</b> — ${i.label}${i.source ? ` <em>(${i.source})</em>` : ''}`)); if (b.note) on.push(b.note); break;
    case 'cards': if (b.title) on.push(`<b>${b.title}</b>`); b.cards.forEach((c, i) => on.push(`<b>${T('sb.cardFront', { n: i + 1 })}</b> ${c.front}  ·  <b>${T('sb.cardBack')}${c.verdict ? ' (' + T('verdict.' + c.verdict, null, c.verdict.toUpperCase()) + ')' : ''}:</b> ${c.back}${c.cite ? ' <cite>' + c.cite + '</cite>' : ''}`)); logic.push(T('sb.cardsLogic')); break;
    case 'accordion': case 'tabs': b.items.forEach(i => { on.push(`<b>${i.title}</b>`); add(on, i.body); }); break;
    case 'process': if (b.title) on.push(`<b>${b.title}</b>`); b.steps.forEach((s, i) => { on.push(`<b>${T('sb.step', { n: i + 1, title: s.title })}</b>`); add(on, s.body); }); break;
    case 'timeline': b.items.forEach(i => { on.push(`<b>${i.label} — ${i.title}</b>`); add(on, i.body); }); break;
    case 'labeled': b.markers.forEach((mk, i) => on.push(`<b>${T('sb.marker', { n: i + 1, x: mk.x, y: mk.y, title: mk.title })}</b> — ${FP.strip(Array.isArray(mk.body) ? mk.body.join(' ') : mk.body)}`)); break;
    case 'table': if (b.title) on.push(`<b>${b.title}</b>`); on.push(`<b>${b.headers.join(' | ')}</b>`); b.rows.forEach(r => on.push(r.join(' | '))); if (b.note) on.push(b.note); break;
    case 'pyramid': if (b.title) on.push(`<b>${b.title}</b>`); b.levels.forEach((l, i) => on.push(`<b>${i + 1}. ${l.title}</b> — ${FP.strip(l.body)}`)); logic.push(T('sb.pyramidLogic')); break;
    case 'poll': on.push(`<b>${b.question}</b>`); b.options.forEach(o => on.push(`○ ${o.label} — ${T('sb.pollPeers', { pct: o.pct })}`)); if (b.note) on.push(b.note); logic.push(T('sb.pollLogic')); break;
    case 'reflect': on.push(`<b>${T('sb.gutCheck')}</b> ${b.prompt}`); logic.push(T('sb.reflectLogic')); break;
    case 'mcq': mcqLines(b).forEach(x => on.push(x)); logic.push(T('sb.mcqLogic')); break;
    case 'testout': on.push(`<b>${b.title || T('sb.testoutTitle')}</b>`); add(on, b.text); b.questions.forEach(q => mcqLines(q).forEach(x => on.push(x))); logic.push(T('sb.testoutLogic', { skips: b.skips.join(', ') })); break;
    case 'story': b.chapters.forEach((c, i) => { on.push(`<b>${T('sb.chapter', { n: i + 1, title: c.title })}</b>`); add(on, c.text); if (c.choice) { on.push(`<b>${c.choice.question}</b>`); c.choice.options.forEach(o => on.push(`${o.best ? '★' : '○'} ${o.text} — <em>${o.fb || ''}</em>`)); } }); logic.push(T('sb.storyLogic')); break;
    case 'charintro': b.characters.forEach(id => { const c = FP.char(id); on.push(`<b>${c.name}</b> — ${c.role}. ${c.carries || ''}`); }); break;
    case 'coursemap': COURSE.outline.forEach(o => on.push(`${o.num === 'Exam' ? T('exam') : T('moduleN', { n: o.num })}: ${o.title} (${o.minutes} min)`)); break;
    case 'checklist': if (b.title) on.push(`<b>${b.title}</b>`); b.items.forEach(i => on.push(`☐ ${i}`)); break;
    case 'download': on.push(`<b>${b.title}</b>${b.desc ? ' — ' + b.desc : ''}`); on.push(T('sb.file', { file: b.pdf || b.file })); break;
    case 'continue': on.push(`[ ${b.label || T('sb.continue')} ]`); logic.push(T('sb.continueLogic')); break;
    case 'scenario': {
      if (b.title) on.push(`<b>${b.title}</b>`); add(on, b.intro);
      if (b.clock) logic.push(T('sb.clock', { label: b.clock.label, unit: b.clock.unit, warn: b.clock.warnAt, limit: b.clock.limit }));
      if (b.scored) logic.push(T('sb.scored'));
      logic.push(T('sb.start', { start: b.start }));
      Object.entries(b.nodes).forEach(([k, n]) => {
        if (n.end) { logic.push(`<b>${T('sb.end')} ${k} [${T('outcome.' + n.outcome, null, n.outcome.toUpperCase())}] ${n.title || ''}</b> — ${FP.strip(Array.isArray(n.text) ? n.text.join(' ') : n.text)}${n.cite ? ' <cite>' + n.cite + '</cite>' : ''}`); return; }
        logic.push(`<b>${T('sb.node')} ${k}</b>${n.speaker ? ' (' + FP.char(n.speaker).name + ')' : ''}: ${FP.strip(Array.isArray(n.text) ? n.text.join(' ') : n.text)}`);
        (n.choices || []).forEach((c, i) => logic.push(`   ${String.fromCharCode(65 + i)}. ${c.text} → ${c.next} [${toneTxt(c.tone)}${c.time ? ', +' + c.time + ' ' + (b.clock ? b.clock.unit : '') : ''}${c.score != null ? ', ' + T('sb.score') + ' ' + c.score : ''}${c.area ? ', ' + c.area : ''}] ${c.fb ? '— <em>' + c.fb + '</em>' : ''}${c.cite ? ' <cite>' + c.cite + '</cite>' : ''}`));
      });
      break;
    }
    case 'hotspot': {
      const sc = FP.scene(b.scene);
      if (b.title) on.push(`<b>${b.title}</b>`); add(on, b.intro);
      if (sc) {
        on.push(T('sb.scene', { title: sc.title || b.scene, src: sc.src }));
        const want = b.hazards && b.hazards.length ? sc.hazards.filter(h => b.hazards.includes(h.id)) : sc.hazards;
        want.forEach(h => logic.push(`<b>${T('sb.hazard')} ${h.id}</b> [${T('sb.sev')} ${h.severity}] ${T('sb.region')} x${h.x}% y${h.y}% w${h.w}% h${h.h}% — <b>${h.label}.</b> ${T('sb.why')} ${h.why} ${T('sb.fix')} ${h.fix} <cite>${h.cite}</cite>`));
        (sc.decoys || []).forEach(d => logic.push(`<b>${T('sb.decoy')} ${d.id}</b> ${T('sb.region')} x${d.x}% y${d.y}% — ${d.label}: ${d.why}`));
      }
      if (b.timeLimit) logic.push(T('sb.timer', { s: b.timeLimit }));
      if (b.rank) logic.push(T('sb.rank'));
      logic.push(T('sb.hotspotVars'));
      break;
    }
    case 'sort': case 'anchorjudge':
      if (b.title) on.push(`<b>${b.title}</b>`); if (b.prompt) add(on, b.prompt);
      on.push(T('sb.buckets', { list: b.buckets.map(x => x.label).join(' / ') }));
      b.items.forEach(it => logic.push(`• ${FP.strip(it.text)}${it.art ? ' [' + T('sb.art') + ': ' + it.art + ']' : ''} → <b>${(b.buckets.find(x => x.id === it.bucket) || {}).label}</b>${it.fb ? ' — <em>' + it.fb + '</em>' : ''}`));
      break;
    case 'sequence': if (b.title) on.push(`<b>${b.title}</b>`); if (b.prompt) add(on, b.prompt); b.items.forEach((it, i) => logic.push(`${i + 1}. ${FP.strip(it)}`)); if (b.fb) logic.push(T('sb.feedback', { fb: b.fb })); logic.push(T('sb.sequenceLogic')); break;
    case 'match': if (b.title) on.push(`<b>${b.title}</b>`); on.push(T('sb.diagram', { src: b.src })); b.tags.forEach(t => { const tg = b.targets.find(x => x.id === t.target) || {}; logic.push(`${T('sb.tag', { text: t.text, target: t.target, x: tg.x, y: tg.y })}${t.fb ? ' — <em>' + t.fb + '</em>' : ''}`); }); break;
    case 'clearance': {
      if (b.title) on.push(`<b>${b.title}</b>`); add(on, b.intro);
      const r = FP.clearance(b.setup);
      logic.push(T('sb.setup', { list: Object.entries(b.setup).map(([k, v]) => k + '=' + v).join(', ') }));
      logic.push(T('sb.result', { ff: r.freeFall, ok: r.freeFallOk ? T('sb.ffOk') : T('sb.ffOver'), feet: r.feet, req: r.required, avail: r.available, verdict: r.hits ? T('sb.hits') : T('sb.clears') }));
      (b.fixes || []).forEach(f => { const fr = FP.clearance(Object.assign({}, b.setup, f.set)); logic.push(T('sb.fixLine', { label: f.label, set: Object.entries(f.set).map(([k, v]) => k + '=' + v).join(', '), req: fr.required, verdict: fr.hits ? T('sb.hits') : T('sb.clears'), text: f.text || '' })); });
      if (b.explain) add(logic, b.explain);
      logic.push(T('sb.clearanceVars'));
      break;
    }
    case 'swing': if (b.title) on.push(`<b>${b.title}</b>`); add(on, b.intro); logic.push(T('sb.swingLogic', { r: b.R ? T('sb.swingR', { R: b.R }) : '' })); break;
    case 'checkreview':
      if (b.title) on.push(`<b>${b.title}</b>`); add(on, b.intro);
      if (b.columns) on.push(`<b>${b.columns.join(' | ')}</b>`);
      b.rows.forEach(r => on.push(`${r.cells.join(' | ')}${r.error ? '  ⟵ <b>' + T('sb.error') + '</b> ' + r.error.text + (r.error.cite ? ' <cite>' + r.error.cite + '</cite>' : '') : ''}`));
      logic.push(T('sb.checkreviewLogic', { n: b.findCount || b.rows.filter(r => r.error).length }));
      break;
    case 'toolbox': ['stories', 'hazards', 'commitments'].forEach(k => { on.push(`<b>${T('sb.toolbox.' + k, null, k[0].toUpperCase() + k.slice(1))}:</b>`); b[k].forEach(x => on.push(`○ ${x.label} — ${FP.strip(x.text)}`)); }); logic.push(T('sb.toolboxLogic')); break;
    case 'commitment': on.push(`<b>${b.title || T('sb.commitmentTitle')}</b>`); on.push(b.prompt); (b.examples || []).forEach(e => on.push(`${T('sb.eg')} ${e}`)); logic.push(T('sb.commitmentLogic')); break;
    default: { const cb = (COURSE.blockTypes || {})[b.type]; if (cb && cb.storyboard) { const d = cb.storyboard(b) || {}; (d.on || []).forEach(x => on.push(x)); (d.logic || []).forEach(x => logic.push(x)); } else on.push(`[${b.type}]`); }
  }
  return { on, logic };
}


/* ---------- thumbnails (dist/thumbs, from tools/make-thumbs.py) ---------- */
function thumbFor(b) {
  const t = n => { const p = path.join(THUMBS, n + '.jpg'); return fs.existsSync(p) ? p : null; };
  const base = f => path.basename(String(f || '')).replace(/\.[a-z0-9]+$/i, '');
  if (b.type === 'hotspot' && b.scene) return t('scene-' + b.scene + '-reveal') || t('scene-' + b.scene);
  if (b.type === 'video') { const m = FP.media(b.media); return m && m.youtube ? t(m.youtube) : null; }
  if (b.media) { const m = FP.media(b.media); if (m && m.src) return t(base(m.src)); }
  if (b.src) return t(base(b.src));
  if (b.type === 'scenario') { const n = Object.values(b.nodes).find(x => x.art || x.media); if (n) { if (n.art) return t(base(n.art)); const m = FP.media(n.media); if (m && m.src) return t(base(m.src)); } }
  return null;
}
function thumbPara(file, maxW = 300) {
  let w = 520, h = 293;
  try { const d = sizeOf(fs.readFileSync(file)); w = d.width; h = d.height; } catch (e) { /* default */ }
  const W2 = Math.min(maxW, w), H2 = Math.round(h * W2 / w);
  return new Paragraph({ children: [new ImageRun({ type: 'jpg', data: fs.readFileSync(file), transformation: { width: W2, height: H2 } })], spacing: { after: 40 } });
}

/* Audio clips per screen (tools/build-audio.py); named as in the narration MP3 package */
let CAST = {}; try { const cf = fs.existsSync(path.join(PATHS.CD, 'voices.json')) ? path.join(PATHS.CD, 'voices.json') : path.join(__dirname, 'voices.json'); CAST = JSON.parse(fs.readFileSync(cf, 'utf8')); } catch (e) { /* no casting */ }
function voiceLines(segs, code) {
  return segs.map((s, i) => {
    const clip = (COURSE.audio || {})[FP.clipKey(s.who, s.text)];
    const c = FP.char(s.who), v = (CAST[s.who] || CAST.tasha || {}).voice || '';
    return `${i + 1}. <b>${c.name}</b>${v ? ' (' + v + ')' : ''}${clip ? ' — ' + code + '_' + (i + 1) + '_' + s.who + '.mp3, ' + clip[1] + ' s' : ' — ' + T('sb.notGenerated')}`;
  });
}
function screenTable(code, b) {
  const { on, logic } = describe(b);
  const media = b.media ? FP.media(b.media) : null;
  const sb = b.sb || {};
  const visual = [];
  if (sb.visual) visual.push(sb.visual);
  if (media && media.type === 'image') visual.push(`${T('sb.photo')} ${media.alt || ''} — ${media.credit || ''} (${media.license || ''})`);
  if (b.src) visual.push(`${T('sb.artLabel')} ${b.src}${b.alt ? ' — ' + b.alt : ''}`);
  if (b.speaker) visual.push(`${T('sb.character')} ${FP.char(b.speaker).name} (${FP.char(b.speaker).role})`);
  const rows = [
    [T('sb.row.on'), on.length ? on : ['—']],
    [T('sb.row.narration'), b.narration ? paras(b.narration) : [T('sb.row.noNarration')]],
  ];
  const voiced = voiceLines(FP.blockScript(b), code);
  if (voiced.length) rows.push([T('sb.row.voice'), voiced]);
  if (logic.length) rows.push([T('sb.row.logic'), logic]);
  if (visual.length) rows.push([T('sb.row.visual'), visual]);
  const th = thumbFor(b);
  if (th) rows.push([T('sb.row.thumb'), [thumbPara(th)]]);
  if (sb.search) rows.push([T('sb.row.search'), [sb.search]]);
  rows.push([T('sb.row.build'), [sb.build || BUILD[b.type] || b.type]]);
  if (sb.notes) rows.push([T('sb.row.notes'), [sb.notes]]);
  const header = new TableRow({ tableHeader: false, cantSplit: true, children: [
    cell(P(`${code}`, { run: { bold: true, color: 'FFFFFF', size: 18 }, after: 0 }), LABEL_W, { fill: NAVY }),
    cell(P(`${(LABEL[b.type] || ((COURSE.blockTypes || {})[b.type] || {}).label || b.type).toUpperCase()}${b.id ? '  ·  id ' + b.id : ''}${b.required === false ? '  ·  ' + T('sb.optional') : ''}`, { run: { bold: true, color: 'FFFFFF', size: 18 }, after: 0 }), VALUE_W, { fill: NAVY })
  ] });
  const body = rows.map(([k, v]) => new TableRow({ children: [
    cell(P(k, { run: { bold: true, size: 17, color: MUTED }, after: 0 }), LABEL_W, { fill: SOFT }),
    cell(v.map(x => x instanceof Paragraph ? x : P(x, { run: { size: 19 }, after: 50 })), VALUE_W)
  ] }));
  return [new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [LABEL_W, VALUE_W], rows: [header].concat(body) }), P('', { after: 120 })];
}

/* ---------- document sections ---------- */
const children = [];
const meta = COURSE.meta;

// Title page
const LOGO = path.join(PATHS.CD, 'assets', 'img', 'upchurch-logo.png');
children.push(new Paragraph({ spacing: { before: 2000, after: 240 }, children: [fs.existsSync(LOGO)
  ? new ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 236, height: 53 } })
  : new TextRun({ text: 'Upchurch', font: FONT, bold: true, size: 28, color: ORANGE })] }));
children.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: meta.title, font: FONT, bold: true, size: 64, color: NAVY })] }));
children.push(new Paragraph({ spacing: { after: 360 }, children: [new TextRun({ text: T('sb.masterStoryboard'), font: FONT, size: 40, color: INK })] }));
children.push(P(meta.subtitle, { run: { italics: true, size: 24, color: MUTED }, after: 360 }));
children.push(grid([T('sb.item'), T('sb.plan')], [
  [T('sb.version'), meta.version], [T('sb.audience'), meta.audience], [T('sb.totalTime'), T('sb.totalTimeVal', { minutes: meta.minutes })],
  [T('sb.delivery'), T('sb.deliveryVal')],
  [T('sb.standards'), meta.standards.join('; ')], [T('sb.passRule'), meta.passRule + T('sb.passRuleSuffix')],
  [T('sb.source'), T('sb.sourceVal', { course: PATHS.COURSE })]
], [2400, CONTENT_W - 2400]));
children.push(P(meta.disclaimer, { run: { italics: true, size: 18, color: MUTED }, before: 240 }));
children.push(pageBreak());

// TOC
children.push(H1(T('sb.contents')));
children.push(new TableOfContents(T('sb.contents'), { hyperlink: true, headingStyleRange: '1-2' }));
children.push(P(`<em>${T('sb.tocHint')}</em>`, { run: { size: 18, color: MUTED } }));
children.push(pageBreak());

// How to read
children.push(H1(T('sb.howTo')));
children.push(P(T('sb.howToBody')));
children.push(H2(T('sb.courseMap')));
let run = 0;
children.push(grid(['#', T('sb.col.module'), T('sb.col.min'), T('sb.col.running'), T('sb.col.mainBuild')], COURSE.outline.map(o => { run += o.minutes; return [o.num === 'Exam' ? T('exam') : String(o.num), o.title, String(o.minutes), String(run), o.build]; }), [800, 5280, 900, 1100, 2000]));
children.push(H2(T('sb.characters')));
children.push(grid([T('sb.col.character'), T('sb.col.role'), T('sb.col.carries')], Object.values(COURSE.characters).filter(c => c.id !== 'narrator').map(c => [c.name, c.role, c.carries]), [1500, 3000, CONTENT_W - 4500]));
children.push(H2(T('sb.project', { name: COURSE.project.name })));
children.push(grid([T('sb.col.fact'), T('sb.col.detail')], COURSE.project.facts, [2000, CONTENT_W - 2000]));

// Build guide
children.push(pageBreak());
children.push(H1(T('sb.buildGuide')));
children.push(H2(T('sb.blockMapping')));
children.push(grid([T('sb.col.element'), T('sb.col.buildAs')], Object.keys(BUILD).map(k => [LABEL[k] || k, BUILD[k]]), [2600, CONTENT_W - 2600]));
children.push(H2(T('sb.slConventions')));
bullets(T('sb.slBullets'), {}).forEach(p => children.push(p));
children.push(H2(T('sb.riseConventions')));
bullets(T('sb.riseBullets')).forEach(p => children.push(p));

// Modules
COURSE.modules.forEach(m => {
  children.push(pageBreak());
  children.push(H1(T('sb.moduleHeading', { n: m.num, title: m.title, minutes: m.minutes })));
  if (m.tagline) children.push(P(`<em>${m.tagline}</em>`, { run: { size: 22, color: MUTED } }));
  children.push(grid([T('sb.item'), T('sb.col.detail')], [
    [T('sb.col.mainBuild'), m.build || (COURSE.outline.find(o => o.id === m.id) || {}).build || ''],
    [T('sb.objectives'), (m.objectives || []).map((o, i) => `${i + 1}. ${o}`)],
    [T('sb.citations'), (m.citations || []).join('; ')],
    [T('sb.lessons'), m.lessons.map(l => `${l.title} (${l.minutes || '?'} min)`)],
    [T('sb.jobAids'), (m.jobAids || []).map(j => `${j.title} — ${j.pdf || j.file}`).concat((m.jobAids || []).length ? [] : ['—'])],
    [T('sb.heroImage'), m.hero && FP.media(m.hero) ? `${FP.media(m.hero).alt} — ${FP.media(m.hero).credit}` : '—']
  ], [2000, CONTENT_W - 2000]));
  m.lessons.forEach((l, li) => {
    children.push(H2(`${T('sb.lessonHeading', { n: li + 1, title: l.title })}${l.minutes ? ' (' + l.minutes + ' min)' : ''}`));
    l.blocks.forEach((b, bi) => {
      const code = `M${m.num}-L${li + 1}-${String(bi + 1).padStart(2, '0')}`;
      screenTable(code, b).forEach(x => children.push(x));
    });
  });
  if (m.kc && m.kc.questions) {
    children.push(H2(T('sb.kcHeading', { n: m.kc.questions.length })));
    m.kc.questions.forEach((q, qi) => {
      screenTable(`M${m.num}-KC-${qi + 1}`, Object.assign({ type: 'mcq', id: q.id || `m${m.num}-kc-${qi + 1}`, sb: { build: T('build.kc', { RISE }) } }, q)).forEach(x => children.push(x));
    });
  }
});

// Exam
if (COURSE.exam) {
  const ex = COURSE.exam;
  children.push(pageBreak());
  const R = ex.rules || {}, nQ = R.count || ex.slots.length, nCrit = ex.slots.filter(x => x.critical).length, passPct = Math.round((R.pass || 0.8) * 100);
  children.push(H1(T('sb.examHeading', { minutes: meta.examMinutes || 25 })));
  children.push(P(T('sb.examIntro', { n: nQ, pool: Math.max(...ex.slots.map(x => x.pool.length)), total: ex.slots.reduce((s, x) => s + x.pool.length, 0), pct: passPct, need: Math.ceil(nQ * passPct / 100), crit: nCrit ? T('sb.examCrit', { n: nCrit }) : '', attempts: R.attempts || 3 })));
  const areas = {};
  ex.slots.forEach(s => { areas[s.area] = areas[s.area] || { n: 0, crit: [] }; areas[s.area].n++; if (s.critical) areas[s.area].crit.push(s.tag || s.id); });
  children.push(grid([T('sb.col.area'), T('sb.col.questions'), T('sb.col.critical')], Object.entries(areas).map(([a, v]) => [`${a.toUpperCase()} — ${(COURSE.outline.find(o => o.id === a) || {}).title || ''}`, String(v.n), v.crit.length ? `${v.crit.length} (${v.crit.join(', ')})` : '0']).concat([[T('sb.total'), String(ex.slots.length), String(ex.slots.filter(s => s.critical).length)]]), [5600, 1600, CONTENT_W - 7200]));
  ex.slots.forEach(s => {
    children.push(H3(`${T('sb.slot', { id: s.id })} · ${s.area.toUpperCase()}${s.critical ? ' · ' + T('sb.criticalTag', { tag: s.tag || '' }) : ''}`));
    s.pool.forEach((q, qi) => {
      const lines = [`<b>${String.fromCharCode(97 + qi)}) [${q.type}]</b> ${q.stem}`];
      if (q.options) q.options.forEach((o, i) => lines.push(`${o.correct ? '✔' : '○'} ${String.fromCharCode(65 + i)}. ${o.text}`));
      if (q.type === 'numeric') lines.push(`${T('sb.answer')} <b>${q.answer} ${q.unit || ''}</b> (± ${q.tolerance || 0})`);
      if (q.type === 'sequence') q.items.forEach((it, i) => lines.push(`${i + 1}. ${it}`));
      if (q.type === 'hotspot') lines.push(T('sb.examScene', { scene: q.scene, list: (q.correct || []).join(', ') }));
      lines.push(`<b>${T('sb.explain')}</b> ${q.explain}  <cite>${q.cite}</cite>`);
      lines.forEach(t => children.push(P(t, { run: { size: 19 }, after: 30 })));
      children.push(P('', { after: 60 }));
    });
  });
}

// Field verification + certificate
children.push(pageBreak());
children.push(H1(T('sb.fieldVerification')));
children.push(P(T('sb.fieldVerificationBody')));
children.push(grid(['#', T('sb.col.fvItem'), T('sb.col.observed'), T('sb.col.pass'), T('sb.col.redo')], (meta.fieldVerification || []).map(x => Array.isArray(x) ? x[0] : x)
  .map((t, i) => [String(i + 1), t, '☐', '☐', '☐']), [500, CONTENT_W - 500 - 3 * 900, 900, 900, 900]));
children.push(H2(T('sb.certificate')));
children.push(P(`“${meta.certificate}”`, { run: { italics: true } }));

// Media credits
const media = Object.entries(COURSE.media || {}).filter(([, m]) => m);
if (media.length) {
  children.push(pageBreak());
  children.push(H1(T('sb.mediaSources')));
  children.push(grid([T('sb.col.id'), T('sb.col.asset'), T('sb.col.credit'), T('sb.col.source')], media.map(([k, m]) => [k, m.type === 'video' ? `${m.title} (${m.channel || ''})` : (m.alt || ''), m.type === 'video' ? T('sb.youtubeLicense') : `${m.credit || ''} — ${m.license || ''}`, m.source || m.url || '']), [1700, 3300, 2700, CONTENT_W - 7700]));
}

/* ---------- document ---------- */
const doc = new Document({
  creator: 'Upchurch Training', title: `${meta.title} — ${T('sb.masterStoryboard')}`, description: T('sb.docDescription', { course: PATHS.COURSE }),
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: FONT, size: 20, color: INK } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 34, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 26, bold: true, color: ORANGE }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 21, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } }
    ]
  },
  numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 15840 }, margin: { top: 1080, bottom: 1080, left: MARGIN, right: MARGIN } } },
    headers: { default: new Header({ children: [new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ORANGE, space: 4 } }, children: [new TextRun({ text: `${meta.title} · ${T('sb.masterStoryboard')} · ${meta.version}`, font: FONT, size: 16, color: MUTED })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: T('sb.page'), font: FONT, size: 16, color: MUTED }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16, color: MUTED }), new TextRun({ text: T('sb.footer'), font: FONT, size: 16, color: MUTED })] })] }) },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, buf);
  const screens = COURSE.modules.reduce((s, m) => s + m.lessons.reduce((a, l) => a + l.blocks.length, 0), 0);
  console.log(`storyboard: ${COURSE.modules.length} modules, ${screens} screens, ${(buf.length / 1024).toFixed(0)} KB → ${path.relative(ROOT, OUT)}`);
});
