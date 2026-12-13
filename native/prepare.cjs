'use strict';
const fs=require('node:fs'),path=require('node:path');
const assets=['index.html','manifest.webmanifest','sw.js','model-worker.js','infinity-worker.js','dimension.js','singularity.js','singularity2.js','titan.js','legion-core.js','legion.js','omega-core.js','omega.js','distributed-core.js','distributed.js','titan.css','icon-192.png','icon-512.png'];
function stage(root=path.resolve(__dirname,'..'),out=path.join(__dirname,'www')){
 for(const name of assets){if(!fs.statSync(path.join(root,name)).isFile())throw Error('Missing runtime asset: '+name)}
 fs.mkdirSync(out,{recursive:true});
 for(const name of assets)fs.copyFileSync(path.join(root,name),path.join(out,name));
 return assets.slice();
}
if(require.main===module){stage();console.log('Runtime staged: '+assets.length+' files')}
module.exports={stage,assets};
