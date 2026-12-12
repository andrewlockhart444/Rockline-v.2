const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'), code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('script parses',()=>new vm.Script(code));
test('workers parse',()=>{for(const f of ['sw.js','model-worker.js'])new vm.Script(fs.readFileSync(f,'utf8'))});
test('manifest references existing files',()=>{const m=JSON.parse(fs.readFileSync('manifest.webmanifest'));for(const i of m.icons)assert.ok(fs.existsSync(i.src));assert.equal(m.display,'standalone')});
const ctx=vm.createContext({});vm.runInContext(code.slice(code.indexOf('const doctrine='),code.indexOf('function go(page)')),ctx);
test('24 unique commands',()=>assert.equal(vm.runInContext('new Set(commands.map(c=>c[0])).size',ctx),24));
test('command routing and no fake AI',()=>{assert.match(vm.runInContext("coreReply('AXIOM')",ctx),/RMS/);assert.match(vm.runInContext("coreReply('zzzz')",ctx),/offline research guide/)});
test('copper physics and invalid inputs',()=>{const r=vm.runInContext('calc(100,1,35,2)',ctx);assert.ok(Math.abs(r.R-.048)<1e-12);assert.ok(Math.abs(r.P-.192)<1e-12);assert.throws(()=>vm.runInContext('calc(100,0,35,2)',ctx))});
test('new controls exist',()=>{for(const id of ['commandSearch','ledgerSearch','importFile','offlineStatus','refreshApp'])assert.ok(html.includes('id="'+id+'"'))});

const {runExperiment}=require('../infinity-worker.js');
test('INFINITY deterministic search and physical checks',()=>{const options={seed:6026,count:10000,volumeMM3:14,totalCurrent:4};const a=runExperiment(options),b=runExperiment(options);assert.deepEqual(a,b);assert.equal(a.count,10000);assert.ok(Object.values(a.checks).every(Boolean));assert.ok(a.bestLossW<=a.uniformLossW);assert.ok(a.bestLossW>=a.lowerBoundW*(1-1e-10));assert.ok(Math.abs(a.analyticLossW/a.uniformLossW-.64)<1e-12);});
test('INFINITY rejects invalid workload',()=>assert.throws(()=>runExperiment({seed:1,count:1000001,volumeMM3:14,totalCurrent:4})));
test('local retrieval ranks matching excerpts and rejects unrelated terms',()=>{const r=vm.runInContext("searchDocs([{title:'Copper',text:'Copper resistivity and current density'},{title:'Water',text:'Water filtration'}],'copper resistivity')",ctx);assert.equal(r.length,1);assert.equal(r[0].title,'Copper');assert.equal(vm.runInContext("searchDocs([{title:'Water',text:'Water filtration'}],'semiconductor').length",ctx),0)});
test('model selector and document controls exist',()=>{for(const id of ['modelChoice','docForm','docSearch','docFile','useKnowledge'])assert.ok(html.includes('id="'+id+'"'))});
test('worker isolates retrieved text and validates model catalog',()=>{const w=vm.createContext({self:{}});vm.runInContext(fs.readFileSync('model-worker.js','utf8'),w);const p=vm.runInContext("makePrompt([{role:'user',content:'What is copper?'}],[{title:'Note',text:'Copper conducts electricity'}])",w);assert.equal(p[0].role,'system');assert.match(p[0].content,/untrusted data/);assert.match(p[1].content,/Copper conducts electricity/);assert.equal(vm.runInContext('Object.keys(MODELS).length',w),2)});

const dim=require('../dimension.js');
test('DIMENSION copper calculation and equal volume comparison',()=>{const p={l:100,w:10,t:1,i:10,n:1,gap:5};const a=dim.compute(p),b=dim.compute({...p,n:2,w:5});assert.ok(Math.abs(a.resistanceOhm-.000168)<1e-12);assert.ok(Math.abs(a.lossW-.0168)<1e-12);assert.equal(a.volumeMM3,b.volumeMM3);assert.equal(a.resistanceOhm,b.resistanceOhm);assert.ok(Math.abs(a.massG-8.96)<1e-12);assert.throws(()=>dim.compute({...p,t:0}));});
test('DIMENSION geometry, rotation and SCAD export',()=>{const p={l:100,w:10,t:1,i:10,n:2,gap:5};const v=dim.vertices(p);assert.equal(v.length,2);assert.equal(v[0].length,8);assert.equal(Math.min(...v[1].map(x=>x[2]))-Math.max(...v[0].map(x=>x[2])),5);const a=[3,4,5],b=dim.rotate(a,35,25);assert.ok(Math.abs(Math.hypot(...a)-Math.hypot(...b))<1e-12);assert.match(dim.scad(p),/bars=2/);assert.match(dim.scad(p),/cube/);});
test('DIMENSION UI and offline asset registered',()=>{for(const id of ['dimensionPanel','dimCanvas','dimL','dimYaw','dimExport','openDimension','docForm','infRun'])assert.ok(html.includes('id="'+id+'"'));assert.ok(html.includes('src="dimension.js"'));assert.ok(fs.readFileSync('sw.js','utf8').includes('./dimension.js'));});
