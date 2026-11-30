const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const dir=path.resolve(__dirname,'../../assets/art'), out=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1300}});
const files=fs.readdirSync(dir).filter(f=>f.startsWith('sig-'));
const big=files.map(f=>`<figure style="margin:4px;display:inline-block;text-align:center;font:12px Arial"><img src="file://${dir}/${f}" width="300"><br>${f}</figure>`).join('');
const small=files.map(f=>`<img src="file://${dir}/${f}" width="120" style="margin:2px">`).join('');
const tmp=path.join(out,'_s.html');fs.writeFileSync(tmp,`<body style="margin:0;background:#fff">${big}<div style="background:#10161C;padding:6px">${small}</div></body>`);
await p.goto('file://'+tmp);await p.screenshot({path:path.join(out,'sheet.png'),fullPage:true});await b.close();})();
