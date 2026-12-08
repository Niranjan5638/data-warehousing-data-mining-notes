const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));
global.window={};
const files=['data/meta.js','data/m1.js','data/m2.js','data/m3.js','data/m4.js','data/m5.js'];
for(const f of files) eval(fs.readFileSync(f,'utf8'));
const D=global.window.DWDM;
let errs=[], warn=[];
const topics=D.topics;
console.log('topics:',topics.length);
const ids=new Set();
const nums=new Set();
topics.forEach(t=>{
  if(ids.has(t.id)) errs.push('dup id '+t.id); ids.add(t.id);
  if(nums.has(t.num)) errs.push('dup num '+t.num); nums.add(t.num);
  ['id','num','title','summary','body','subtopics','examples','mcq','short','long'].forEach(k=>{
    if(t[k]===undefined) errs.push(`${t.id}: missing ${k}`);
  });
  if(![1,2,3,4,5].includes(t.unit)) errs.push(`${t.id}: bad unit`);
  if(!/^\d\.\d+$/.test(t.num)) errs.push(`${t.id}: num format ${t.num}`);
  if(t.num.split('.')[0]!==String(t.unit)) errs.push(`${t.id}: num ${t.num} != unit ${t.unit}`);
  if(!t.body || t.body.length<3000) warn.push(`${t.id}: short body ${t.body?t.body.length:0}`);
  if(!t.body.includes('<h2')) errs.push(`${t.id}: no h2`);
  (t.mcq||[]).forEach((q,i)=>{
    if(!Array.isArray(q.options)||q.options.length!==4) errs.push(`${t.id} mcq${i}: options != 4`);
    if(typeof q.a!=='number'||q.a<0||q.a>3) errs.push(`${t.id} mcq${i}: bad answer index`);
    if(!q.exp) errs.push(`${t.id} mcq${i}: no explanation`);
    if(!q.level) errs.push(`${t.id} mcq${i}: no level`);
  });
  (t.examples||[]).forEach((e,i)=>{
    if(!e.title||!e.problem||!e.solution) errs.push(`${t.id} ex${i}: incomplete`);
    if(!['numerical','conceptual'].includes(e.type)) errs.push(`${t.id} ex${i}: bad type`);
    if(!['basic','intermediate','advanced'].includes(e.difficulty)) errs.push(`${t.id} ex${i}: bad difficulty`);
  });
  (t.short||[]).forEach((q,i)=>{ if(!q.q||!q.a) errs.push(`${t.id} short${i}: incomplete`); });
  (t.long||[]).forEach((q,i)=>{ if(!q.q||!q.a) errs.push(`${t.id} long${i}: incomplete`); });
  if(t.lab && !(D.labs||[]).some(l=>l.key===t.lab)) errs.push(`${t.id}: lab ${t.lab} not in labs list`);
});
// units coverage
[1,2,3,4,5].forEach(u=>{
  const n=topics.filter(t=>t.unit===u).length;
  console.log('unit',u,'topics',n);
  if(n===0) errs.push('unit '+u+' empty');
});
// labs registry vs labs.js keys
const labsSrc=fs.readFileSync('assets/labs.js','utf8');
const keys=[...labsSrc.matchAll(/^\s{4}(\w+): LABS_/gm)].map(m=>m[1]);
console.log('LABS keys:',keys.join(','));
D.labs.forEach(l=>{
  if(!keys.includes(l.key)) errs.push('lab list key missing in labs.js: '+l.key);
  if(!ids.has(l.topicId)) errs.push('lab topicId unknown: '+l.topicId);
});
keys.forEach(k=>{ if(!D.labs.some(l=>l.key===k)) errs.push('labs.js key not in registry: '+k); });
// formulas
D.formulas.forEach((f,i)=>{
  ['name','formula','symbols','example','unit'].forEach(k=>{ if(!f[k]) errs.push(`formula${i} ${f.name}: missing ${k}`); });
  if(![1,2,3,4,5].includes(f.unit)) errs.push('formula bad unit '+f.unit);
});
console.log('formulas:',D.formulas.length,'glossary:',D.glossary.length,'refs:',D.references.length,'books:',D.books.length);
// glossary sorted keys unique
const gt=new Set(); D.glossary.forEach(g=>{ if(gt.has(g.t)) errs.push('dup glossary '+g.t); gt.add(g.t); if(!g.d) errs.push('glossary no def '+g.t); });
// references: url or where
D.references.forEach(r=>{ if(!r.url && !r.where) errs.push('ref no url/where: '+r.title); });
// revision units
D.revision.forEach(r=>{ if(![1,2,3,4,5].includes(r.unit)) errs.push('revision bad unit'); ['defs','mistakes','questions'].forEach(k=>{ if(!r[k]||!r[k].length) errs.push('revision u'+r.unit+' missing '+k); }); });
// cite markers
files.concat(['index.html']).forEach(f=>{
  if(fs.readFileSync(f,'utf8').includes('[cite:')) errs.push('cite marker in '+f);
});
// counts
const mcq=topics.reduce((s,t)=>s+t.mcq.length,0);
const ex=topics.reduce((s,t)=>s+t.examples.length,0);
const sh=topics.reduce((s,t)=>s+t.short.length,0);
const lg=topics.reduce((s,t)=>s+t.long.length,0);
console.log('MCQ',mcq,'examples',ex,'short',sh,'long',lg,'total questions',mcq+sh+lg);
console.log('--- WARN',warn.length); warn.slice(0,10).forEach(w=>console.log('  ',w));
console.log('--- ERRORS',errs.length); errs.slice(0,40).forEach(e=>console.log('  ',e));
