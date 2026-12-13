'use strict';
const {parentPort,workerData}=require('node:worker_threads');
const {runExperiment}=require('../infinity-worker.js');
const {verifyTree}=require('../omega-core.js');
try{const j=workerData;const r=runExperiment({seed:j.seed,count:1000,volumeMM3:j.volume,totalCurrent:j.current});const checked=verifyTree(r,{seed:j.seed,volume:j.volume,current:j.current});parentPort.postMessage({ok:true,result:checked})}catch(e){parentPort.postMessage({ok:false,error:String(e.message||e)})}
