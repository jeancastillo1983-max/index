const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const courses = ['fall-protection-cp','fall-protection-cp-es','excavation-cp','excavation-cp-es','ladders-stairways','ladders-stairways-es','silica-cp','silica-cp-es','rigging-signal-person','rigging-signal-person-es','aerial-lifts-mewp','aerial-lifts-mewp-es'];
const out = [];
for (const c of courses) {
  if (!fs.existsSync(c)) { out.push({ c, missing: true }); continue; }
  const j = execSync(`node -e "const {loadCourse}=require('./tools/load-content');const {COURSE}=loadCourse({quiet:true});const m=COURSE.meta,e=COURSE.exam||{};const blocks=COURSE.modules.reduce((n,x)=>n+x.lessons.reduce((k,l)=>k+(l.blocks||[]).length,0),0);const audio=COURSE.audio||{};const secs=Object.values(audio).reduce((s,v)=>s+(v[1]||0),0);process.stdout.write(JSON.stringify({title:m.title,subtitle:m.subtitle,lang:m.lang||'en',minutes:m.minutes,modules:COURSE.modules.length,lessons:COURSE.modules.reduce((n,x)=>n+x.lessons.length,0),blocks,examCount:(e.rules&&e.rules.count)||(e.slots||[]).length,pool:(e.slots||[]).reduce((n,s)=>n+(s.pool||[]).length,0),critical:(e.slots||[]).filter(s=>s.critical).length,media:Object.keys(COURSE.media||{}).length,clips:Object.keys(audio).length,audioMin:Math.round(secs/60),prefix:m.filePrefix,chars:Object.keys(COURSE.characters||{}).length}))"`, { env: { ...process.env, COURSE: c } }).toString();
  const d = JSON.parse(j);
  const dd = c === 'fall-protection-cp' ? 'deliverables' : `deliverables/${c}`;
  const files = []; const walk = (p) => { for (const f of fs.readdirSync(p)) { const q = path.join(p, f); if (fs.statSync(q).isDirectory()) { if (c === 'fall-protection-cp' && p === 'deliverables' && !['powerpoint','job-aids'].includes(f)) continue; walk(q); } else files.push([path.relative(dd, q), fs.statSync(q).size]); } };
  if (fs.existsSync(dd)) walk(dd);
  d.decks = files.filter(f => f[0].endsWith('.pptx')).length;
  d.pdfs = files.filter(f => f[0].endsWith('.pdf')).length;
  d.scormMB = +((files.find(f => /SCORM12\.zip$/.test(f[0])) || [0, 0])[1] / 1048576).toFixed(1);
  d.files = files.filter(f => !/\.(pptx|pdf)$/.test(f[0])).map(f => f[0]);
  out.push({ c, ...d });
}
fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
out.forEach(o => console.log(o.c.padEnd(26), o.missing ? 'MISSING' : `${o.lang} ${o.minutes}m mods=${o.modules} les=${o.lessons} blk=${o.blocks} exam=${o.examCount}/${o.pool} crit=${o.critical} media=${o.media} clips=${o.clips} ${o.audioMin}min decks=${o.decks} pdfs=${o.pdfs} scorm=${o.scormMB}MB chars=${o.chars}`));
