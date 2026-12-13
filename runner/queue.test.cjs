'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rockline-queue-'));process.env.ROCKLINE_QUEUE=dir;
const q=require('./queue.cjs');
test('bounded durable queue, lock, duplicate rejection and actual verified jobs',async()=>{try{assert.throws(()=>q.validate({seed:1,volume:0,current:4}));const unlock=q.lock();try{assert.throws(()=>q.lock());q.enqueue({seed:6026,volume:14,current:4});q.enqueue({seed:6027,volume:14,current:4});assert.throws(()=>q.enqueue({seed:6026,volume:14,current:4}));while(await q.cycle(new AbortController().signal)){}const rows=q.read();assert.equal(rows.length,2);assert.ok(rows.every(x=>x.status==='done'&&x.result.verified&&x.result.count===1000));assert.equal(rows.reduce((n,x)=>n+x.result.count,0),2000)}finally{unlock()}}finally{fs.rmSync(dir,{recursive:true,force:true})}});
