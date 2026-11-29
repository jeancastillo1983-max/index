#!/usr/bin/env node
/* Builds the claude.ai preview (review mode) of the course into <out>/ (default dist/artifact):
   - index.html becomes a fragment (no doctype/html/head/body; the artifact host adds the skeleton)
   - js/config.js swapped: videoMode 'link' (iframes are not allowed in artifacts), reviewMode true
   - everything else copied as-is (dev/ excluded)
   Prints the list of supporting files (relative paths) as JSON to <out>/files.json. */
'use strict';
const P = require('./paths');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = P.CD;
const OUT = path.resolve(process.argv[2] || path.join(P.DIST, 'artifact'));

function copyDir(src, dst, rel = '') {
  const list = [];
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    if (f === 'dev' || f.startsWith('.') || f === 'imsmanifest.xml') continue;
    const s = path.join(src, f), d = path.join(dst, f), r = rel ? `${rel}/${f}` : f;
    if (fs.statSync(s).isDirectory()) list.push(...copyDir(s, d, r));
    else { fs.copyFileSync(s, d); list.push(r); }
  }
  return list;
}

fs.rmSync(OUT, { recursive: true, force: true });
const files = copyDir(SRC, OUT).filter(f => f !== 'index.html');

// Fragment: keep <title>, <meta name=...> (not charset/viewport), <link>, <style>, <script> and body content.
const html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const head = (html.match(/<head[^>]*>([\s\S]*?)<\/head>/i) || [, ''])[1]
  .replace(/<meta[^>]+(charset|viewport)[^>]*>\s*/gi, '');
const bodyMatch = html.match(/<body([^>]*)>([\s\S]*?)<\/body>/i) || [, '', html];
const bodyAttrs = bodyMatch[1].trim();
let frag = head.trim() + '\n' + (bodyAttrs ? `<div ${bodyAttrs}>\n${bodyMatch[2].trim()}\n</div>` : bodyMatch[2].trim()) + '\n';
// <title> must be within the first 8KB
const t = frag.match(/<title>[\s\S]*?<\/title>/i);
if (t) frag = t[0] + '\n' + frag.replace(t[0], '');
fs.writeFileSync(path.join(OUT, 'index.html'), frag);

fs.writeFileSync(path.join(OUT, 'js', 'config.js'), `/* Preview (artifact) build: review mode, videos open on YouTube. */
window.FP_CONFIG = {
  videoMode: 'link',
  reviewMode: true,
  sequential: false,
  narration: true,
  preview: true,
  allowPrint: false,
  brand: { name: 'Upchurch', logo: 'assets/img/upchurch-logo.png', logoDark: 'assets/img/upchurch-logo-white.png' }   // tagline: FP.t('brand.tagline') in the course language
};
`);
// Voice clips → 16 sprite files for the preview (an artifact holds at most 511 files). The LMS build keeps one file per clip.
// Sample-exact: every clip is decoded to PCM, joined with 0.5 s of silence, encoded once; offsets come from sample counts.
// A self-check then decodes each sprite and confirms silence just outside every clip and sound inside it.
const audioDir = path.join(OUT, 'assets', 'audio');
if (fs.existsSync(audioDir)) {
  const { execSync } = require('child_process');
  const SR = 24000, GAP = Math.round(SR * 0.5);
  const txt = fs.readFileSync(path.join(OUT, 'content', 'audio.js'), 'utf8');
  const manifest = JSON.parse(txt.slice(txt.indexOf('COURSE.addAudio(') + 16, txt.lastIndexOf(');')));
  const pcm = f => execSync(`ffmpeg -v error -i "${f}" -f s16le -ac 1 -ar ${SR} -`, { maxBuffer: 1 << 28 });
  const spriteDir = path.join(OUT, 'assets', 'voice');
  fs.mkdirSync(spriteDir, { recursive: true });
  const groups = {};
  Object.entries(manifest).forEach(([key, v]) => { (groups[key[0]] = groups[key[0]] || []).push({ key, src: v[0], dur: v[1], marks: v[2] }); });
  const out = {}; let bad = 0;
  Object.keys(groups).sort().forEach(g => {
    const spriteName = `voice-${g}.mp3`, bufs = [Buffer.alloc(GAP * 2)], spans = [];
    let at = GAP;
    groups[g].forEach(e => {
      const b = pcm(path.join(OUT, e.src)); const n = b.length / 2;
      spans.push({ e, s0: at, s1: at + n });
      bufs.push(b, Buffer.alloc(GAP * 2)); at += n + GAP;
    });
    const raw = Buffer.concat(bufs);
    const dest = path.join(spriteDir, spriteName);
    execSync(`ffmpeg -y -v error -f s16le -ar ${SR} -ac 1 -i pipe:0 -codec:a libmp3lame -b:a 48k "${dest}"`, { input: raw, maxBuffer: 1 << 28 });
    // self-check against the encoded file
    const dec = pcm(dest), peak = (a, b) => { let m = 0; for (let i = Math.max(0, a); i < Math.min(dec.length / 2, b); i++) m = Math.max(m, Math.abs(dec.readInt16LE(i * 2))); return m; };
    spans.forEach(({ e, s0, s1 }) => {
      out[e.key] = [`assets/voice/${spriteName}#t=${(s0 / SR).toFixed(3)},${(s1 / SR).toFixed(3)}`, e.dur].concat(e.marks ? [e.marks] : []);
      const before = peak(s0 - Math.round(SR * 0.4), s0 - Math.round(SR * 0.08)), after = peak(s1 + Math.round(SR * 0.08), s1 + Math.round(SR * 0.4)), inside = peak(s0, s1);
      if (before > 600 || after > 600 || inside < 1500) { bad++; if (bad <= 5) console.warn(`  sprite check: ${e.key} before=${before} after=${after} inside=${inside}`); }
    });
  });
  fs.writeFileSync(path.join(OUT, 'content', 'audio.js'), '/* Preview build: voice clips packed into sprites (file#t=start,end). */\nCOURSE.addAudio({\n' +
    Object.entries(out).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n});\n');
  fs.rmSync(audioDir, { recursive: true, force: true });
  for (let i = files.length - 1; i >= 0; i--) if (files[i].startsWith('assets/audio/')) files.splice(i, 1);
  fs.readdirSync(spriteDir).forEach(f => files.push(`assets/voice/${f}`));
  console.log(`voice sprites: ${Object.keys(out).length} clips in ${Object.keys(groups).length} files · self-check ${bad ? bad + ' FAILED' : 'passed (silence outside every clip, sound inside)'}`);
}
fs.writeFileSync(path.join(OUT, 'files.json'), JSON.stringify(files, null, 0));
let bytes = 0; files.concat(['index.html']).forEach(f => { bytes += fs.statSync(path.join(OUT, f)).size; });
console.log(`artifact build: ${files.length + 1} files, ${(bytes / 1048576).toFixed(1)} MB → ${OUT}`);
