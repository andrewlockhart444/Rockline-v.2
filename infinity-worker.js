'use strict';
/* Fixed-current DC tree model. All quantities SI internally. No thermal rating. */
function rng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}}
function runExperiment(opts,progress=()=>{},checkpoint=null){
 const {seed,count,volumeMM3,totalCurrent}=opts;
 if(!Number.isInteger(seed)||seed<0||seed>4294967295||!Number.isInteger(count)||count<1||count>1000000||!Number.isFinite(volumeMM3)||volumeMM3<0.1||volumeMM3>1000||!Number.isFinite(totalCurrent)||totalCurrent<=0||totalCurrent>20)throw Error('Invalid experiment parameters');
 const rho=1.68e-8, V=volumeMM3*1e-9, L=[.01,.01,.01,.01,.01], I=[totalCurrent,...Array(4).fill(totalCurrent/4)];
 const loss=(a)=>rho*L.reduce((s,l,j)=>s+l*I[j]**2/a[j],0);
 const weighted=L.reduce((s,l,j)=>s+l*Math.abs(I[j]),0), bound=rho*weighted**2/V;
 const uniform=Array(5).fill(V/L.reduce((s,l)=>s+l,0)), optimal=I.map(i=>V*Math.abs(i)/weighted);
 const exactLoss=loss(optimal), base=loss(uniform), random=rng(seed);
 let best=uniform.slice(), bestLoss=base, evaluated=0;const trace=[];if(checkpoint){const c=checkpoint;if(c.version!==1||!c.options||['seed','count','volumeMM3','totalCurrent'].some(k=>c.options[k]!==opts[k])||!Number.isInteger(c.evaluated)||c.evaluated<0||c.evaluated>=count||!Array.isArray(c.best)||c.best.length!==5||c.best.some(x=>!Number.isFinite(x)||x<=0)||Math.abs(c.best.reduce((s,x,j)=>s+x*L[j],0)-V)>V*1e-10||!Array.isArray(c.trace)||c.trace.length>200)throw Error('Invalid checkpoint');best=c.best.slice();bestLoss=loss(best);if(bestLoss>base*(1+1e-10)||bestLoss<bound*(1-1e-10))throw Error('Checkpoint violates bounds');evaluated=c.evaluated;trace.push(...c.trace);for(let k=0;k<evaluated*5;k++)random();}
 const tick=Math.max(1,Math.floor(count/100));
 for(let k=evaluated;k<count;k++){const w=L.map(()=>-Math.log(Math.max(1e-15,1-random()))),sum=w.reduce((a,b)=>a+b,0);const a=w.map((x,j)=>V*x/sum/L[j]);const p=loss(a);evaluated++;if(p<bestLoss){bestLoss=p;best=a;}if(evaluated%tick===0||evaluated===count){const point={evaluated,bestLossW:bestLoss};trace.push(point);progress({...point,checkpoint:{version:1,options:{seed,count,volumeMM3,totalCurrent},evaluated,best:best.slice(),trace:trace.slice()}});}}
 const vol=a=>a.reduce((s,x,j)=>s+x*L[j],0);
 const drop=best.map((a,j)=>rho*L[j]*I[j]/a);
 const energy=I.slice(1).reduce((s,i,j)=>s+i*(drop[0]+drop[j+1]),0);
 const checks={material:Math.abs(vol(best)-V)<=V*1e-10,current:Math.abs(I[0]-I.slice(1).reduce((a,b)=>a+b,0))<=1e-12,energy:Math.abs(energy-bestLoss)<=Math.max(1e-14,bestLoss*1e-10),bound:bestLoss>=bound*(1-1e-10),analytic:Math.abs(exactLoss-bound)<=bound*1e-10};
 if(Object.values(checks).some(v=>!v))throw Error('Numerical verification failed');
 return {schema:1,experiment:'INFINITY fixed-current five-edge DC tree',seed,count:evaluated,volumeMM3,totalCurrent,lengthMM:L.map(l=>l*1000),currentsA:I,uniformLossW:base,bestLossW:bestLoss,analyticLossW:exactLoss,lowerBoundW:bound,bestAreasMM2:best.map(a=>a*1e6),analyticAreasMM2:optimal.map(a=>a*1e6),improvementPct:100*(1-bestLoss/base),gapPct:100*(bestLoss/bound-1),checks,trace,limitations:'Fixed equal terminal currents, ideal bulk copper, no temperature, contacts, failures or manufacturing constraints. Random evaluations are not distinct inventions. Analytic optimum is not credited as a random evaluation.'};
}
if(typeof module!=='undefined')module.exports={rng,runExperiment};
if(typeof self!=='undefined'&&typeof self.postMessage==='function')self.onmessage=({data})=>{if(data.type!=='run')return;try{const result=runExperiment(data.options,p=>self.postMessage({type:'progress',...p}),data.checkpoint||null);self.postMessage({type:'done',result})}catch(e){self.postMessage({type:'error',message:String(e.message||e)})}};