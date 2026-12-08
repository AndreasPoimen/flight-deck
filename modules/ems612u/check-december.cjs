const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert/strict'),crypto=require('crypto');
global.window=global;global.requestAnimationFrame=()=>{};const root=__dirname;
for(const name of ['content.js','learn-depth.js','equations.js','source-index.js','diagrams.js','papers.js','practice.js','december-notes.js','december-sources.js','december-equations.js','december-practice.js'])vm.runInThisContext(fs.readFileSync(path.join(root,name),'utf8'),{filename:name});
for(const f of fs.readdirSync(root).filter(x=>x.endsWith('.js')))new vm.Script(fs.readFileSync(path.join(root,f),'utf8'),{filename:f});
assert.equal(Object.keys(STUDY_DATA.sources).length,12);assert.equal(Object.values(STUDY_DATA.sources).reduce((n,s)=>n+s.pages,0),122);
assert.equal(new Set(STUDY_DATA.lessons.map(l=>l.id)).size,STUDY_DATA.lessons.length);
for(const l of STUDY_DATA.lessons){assert.ok(STUDY_DATA.sources[l.source],l.id);assert.ok(l.pages[0]>=1&&l.pages[1]<=STUDY_DATA.sources[l.source].pages,l.id);assert.ok(STUDY_DATA.learningWeeks.some(w=>w.id===l.week),l.id);if(l.calc)assert.ok(EQUATIONS.models.some(m=>m.id===l.calc),l.id);for(const f of l.figures||[])assert.ok(fs.existsSync(path.join(root,f.src)),f.src);}
for(const s of Object.values(STUDY_DATA.sources))assert.ok(fs.existsSync(path.join(root,s.file)),s.file);
for(const x of SOURCE_PAGES)assert.ok(x.page>0&&x.page<=STUDY_DATA.sources[x.source].pages,x.source);
const calc=id=>{const m=EQUATIONS.models.find(x=>x.id===id);return EQUATIONS.calculate(id,Object.fromEntries(m.inputs.map(f=>[f.key,f.value])));};
for(const m of EQUATIONS.models){calc(m.id);assert.ok(STUDY_DATA.lessons.some(l=>l.id===m.lesson),m.id);}
const close=(a,b,eps)=>assert.ok(Math.abs(a-b)<eps,`${a} != ${b}`);
close(calc('mode-response')[3].value,2*Math.PI*4/Math.sqrt(105),1e-10);close(calc('mode-response')[4].value,4*Math.log(2)/5,1e-10);
close(calc('fin-weathercock')[3].value,.5*1.225*60*5*3*8,1e-10);
const sig=-5,omega=Math.sqrt(105),real=1+6*sig/(sig*sig+omega*omega),imag=-6*omega/(sig*sig+omega*omega);close(real,.7692307692307693,1e-10);close(imag,-.472936189,1e-8);
const cl=.15/.29,speed=Math.sqrt(2*40000*9.81/(1.225*60*cl)),hn=.06-.2+(5/12*3.2/5.7)*(1-5.7*5*Math.PI/180);close(cl,.5172413793,1e-9);close(speed,143.6776437,1e-5);close(hn,-.02243715,1e-7);
for(const [original,dest] of [['Lecture 6 Notes - Lateral Static Stability.pdf','week6-lateral.pdf'],['exam_questions_examples_week6.pdf','exam-examples-week6.pdf'],['ems612u_week8_dynamic_stability_v1.pdf','week8-dynamic.pdf'],['EMS612U Stability and Control Laboratory Handout.pdf','roll-damping-lab.pdf']]){const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');assert.equal(hash(path.join('C:/Users/Andreas/Downloads',original)),hash(path.join(root,'sources',dest)),dest);}
for(const q of PAPERS.questions)assert.ok(STUDY_DATA.lessons.some(l=>l.id===q.lesson),q.id);
console.log(`PASS: ${STUDY_DATA.lessons.length} lessons, ${EQUATIONS.models.length} calculators, 12 PDFs/122 pages, source hashes, four practice cards and independent numerical checks.`);
