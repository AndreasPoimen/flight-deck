const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),crypto=require('node:crypto');
global.window=global;
const root=__dirname,html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const name of [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1])){
 if(name==='app.js')break;
 vm.runInThisContext(fs.readFileSync(path.join(root,name),'utf8'),{filename:name});
}
for(const name of fs.readdirSync(root).filter(x=>x.endsWith('.js')))new vm.Script(fs.readFileSync(path.join(root,name),'utf8'),{filename:name});
assert.equal(Object.keys(STUDY_DATA.sources).length,40);
assert.equal(Object.values(STUDY_DATA.sources).reduce((a,s)=>a+s.pages,0),599);
assert.equal(new Set(STUDY_DATA.lessons.map(l=>l.id)).size,STUDY_DATA.lessons.length);
assert.equal(new Set(EQUATIONS.models.map(l=>l.id)).size,EQUATIONS.models.length);
for(const s of Object.values(STUDY_DATA.sources))assert.ok(fs.existsSync(path.join(root,s.file)),s.file);
for(const l of STUDY_DATA.lessons){assert.ok(l.week,l.id);assert.ok(l.pages[0]>0&&l.pages[1]<=STUDY_DATA.sources[l.source].pages,l.id);if(l.calc)assert.ok(EQUATIONS.models.some(m=>m.id===l.calc),l.id);for(const s of l.sections)if(s.steps)assert.ok(Array.isArray(s.steps),l.id);}
for(const p of SOURCE_PAGES)assert.ok(p.page>0&&p.page<=STUDY_DATA.sources[p.source].pages,p.source);
const defaults=id=>Object.fromEntries(EQUATIONS.models.find(m=>m.id===id).inputs.map(f=>[f.key,f.value]));
const calc=(id,values={})=>EQUATIONS.calculate(id,{...defaults(id),...values});
for(const m of EQUATIONS.models){calc(m.id);assert.ok(STUDY_DATA.lessons.some(l=>l.id===m.lesson),m.id);}
const close=(actual,expected,tolerance)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} != ${expected}`);
close(calc('twinjet-match')[0].value,.28832,.0001);close(calc('twinjet-match')[1].value,.318,.001);
close(calc('transport-sizing')[0].value,148557.2177,.01);close(calc('transport-sizing')[6].value,0,.0001);
close(calc('tail-controls')[4].value,7.4666666667,1e-8);close(calc('tail-controls')[6].value,2.7733333333,1e-8);
close(calc('equivalent-friction')[0].value,.018,1e-12);close(calc('equivalent-friction')[1].value,180,1e-10);
close(calc('dr1-budget')[1].value,97.1146,.001);close(calc('dr1-budget')[3].value,165.9774,.01);
close(calc('shifted-polar',{clmin:0})[4].value,1/(2*Math.sqrt(.018/(Math.PI*9*.8))),1e-10);
assert.throws(()=>calc('twinjet-match',{lapse:0}));assert.throws(()=>calc('tail-controls',{outer:.4}));assert.throws(()=>calc('dr1-budget',{w:900}));
assert.equal(NOV29_QUIZZES.length,48);
for(const q of NOV29_QUIZZES)assert.ok(!/Answer\s+grid/.test(q.prompt+' '+q.options.join(' ')),q.id);
assert.equal(NOV29_QUIZZES.filter(q=>q.id.startsWith('w9-')).map(q=>q.answer).join(''),'DBAADCCDBCACDBBA');
assert.equal(NOV29_QUIZZES.filter(q=>q.id.startsWith('test-')).map(q=>q.answer).join(''),'AABBCDCDCBA BABB CACD D ACD BDCACDABD'.replaceAll(' ',''));
for(const q of NOV29_QUIZZES){assert.equal(q.options.length,4,q.id);assert.ok(q.explanation,q.id);for(const [source,page] of [[q.source,q.page],[q.solution,q.solutionPage]])assert.ok(page>0&&page<=STUDY_DATA.sources[source].pages,q.id);}
const sections=[];global.document={createElement:()=>({innerHTML:''})};
// Exercise the existing stacked practice renderers with a minimal DOM surface.
const fake={innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null,prepend:s=>sections.push(s.innerHTML)};
try{PAPERS.render(fake);}catch(e){if(!sections.length)throw e;}
const rendered=sections.join('');assert.equal((rendered.match(/id="paper-w9-quiz-/g)||[]).length,16);assert.equal((rendered.match(/id="paper-test-review-/g)||[]).length,32);assert.ok(!rendered.includes('sources/sources/'));
for(const match of rendered.matchAll(/href="(sources\/[^"#]+)(?:#page=(\d+))?"/g))assert.ok(fs.existsSync(path.join(root,match[1])),match[1]);
const newSources=Object.values(STUDY_DATA.sources).filter(s=>s.originalFilename&&fs.existsSync(path.join('C:/Users/Andreas/Downloads',s.originalFilename))&&/week9|week10|week8-worked|test-review/.test(s.file));
assert.equal(newSources.length,14);
for(const s of newSources){const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');assert.equal(hash(path.join(root,s.file)),hash(path.join('C:/Users/Andreas/Downloads',s.originalFilename)),s.file);}
console.log(`PASS: ${STUDY_DATA.lessons.length} lessons, ${EQUATIONS.models.length} calculators; 40 PDFs / 599 pages, 14 original hashes, 48 quiz keys, practice source links and numerical benchmarks.`);
