export function plateLoad(target,bar,inventory) {
 if(!Number.isFinite(target)||!Number.isFinite(bar)||bar<=0||target<bar)return null;
 const goal=(target-bar)*500;if(!Number.isInteger(goal))return null;
 const inv=inventory.filter(p=>Number.isFinite(p.lb)&&p.lb>0&&Number.isInteger(p.pairs)&&p.pairs>0).sort((a,b)=>b.lb-a.lb);
 let best=null, count=Infinity;
 function visit(i,remaining,out,n){if(remaining===0){if(n<count){best=out;count=n}return}if(i===inv.length||n>=count)return;
 const p=inv[i],unit=p.lb*1000;if(!Number.isInteger(unit))return;
 for(let k=Math.min(p.pairs,Math.floor(remaining/unit));k>=0;k--)visit(i+1,remaining-k*unit,k?[...out,{lb:p.lb,pairs:k}]:out,n+k)}
 visit(0,goal,[],0);return best;
}
export function weightTrend(points,halfLife=7){
 const map=new Map();for(const p of points){if(p.lb>0&&Number.isFinite(p.lb)&&Number.isFinite(Date.parse(p.date)))map.set(p.date,p)}
 const sorted=[...map.values()].sort((a,b)=>a.date.localeCompare(b.date));let last;
 return sorted.map(p=>{const alpha=last?1-Math.pow(.5,(Date.parse(p.date)-Date.parse(last.date))/86400000/halfLife):1;return last={...p,trendLb:last?last.trendLb+alpha*(p.lb-last.trendLb):p.lb}});
}
export function estimated1RM(lb,reps){return Number.isFinite(lb)&&lb>0&&Number.isInteger(reps)&&reps>=1&&reps<=10?(reps===1?lb:lb*(1+reps/30)):null}
// Enumerate attainable loads directly from the actual plate inventory.
export function warmups(target,bar,inventory,options={}){
 if(!Number.isFinite(target)||!Number.isFinite(bar)||bar<=0||target<=bar||target>3000)return [];
 const cap=Math.floor((target-bar)*1000-0.00001);let sums=new Set([0]);
 const plates=inventory.filter(p=>Number.isFinite(p.lb)&&p.lb>0&&Number.isInteger(p.pairs)&&p.pairs>0);
 // Without equipment configured, suggest theoretical 5 lb increments, not verified loads.
 if(!plates.length)for(let n=5000;n<=cap;n+=5000)sums.add(n);
 for(const p of plates){
  if(!Number.isFinite(p.lb)||p.lb<=0||!Number.isInteger(p.pairs)||p.pairs<=0)continue;
  const step=Math.round(p.lb*2000);if(step<1||Math.abs(step-p.lb*2000)>1e-6)continue;
  const old=[...sums],limit=Math.min(p.pairs,Math.floor(cap/step));
  for(const n of old)for(let i=1;i<=limit&&n+i*step<=cap;i++)sums.add(n+i*step);
 }
 const min=Number.isFinite(options.minimum)?Math.max(bar,options.minimum):bar;
 const available=[...sums].map(s=>bar+s/1000).filter(w=>w>=min&&w<target).sort((a,b)=>a-b);
 if(!available.length)return [];
 const gap=Math.max(5,target*.075);
 const heavy=target>=bar*6;
 const ramp=options.short?[[.6,3],[.82,1]]:heavy?[[.33,5],[.55,3],[.78,2],[.9,1]]:[[0,5],[.5,3],[.7,2],[.85,1]];
 const out=[];
 const simple=w=>Math.abs((w-bar)/5-Math.round((w-bar)/5))<1e-8;
 for(const [fraction,reps] of ramp){
  const firstHeavy=heavy&&!options.short&&fraction===.33&&available.includes(bar+90)&&bar+90<=target*.45;
  const desired=Math.max(min,bar,firstHeavy?Math.max(bar+90,target*fraction):target*fraction);
  const lower=out.length?out.at(-1).weight+gap:min;
  const candidates=available.filter(w=>w>=lower&&target-w>=gap);
  if(!candidates.length)continue;
  // Round to practical 5 lb increments when close enough, without inventing plates.
  const tolerance=Math.max(2.5,target*.035);
  const nearby=candidates.filter(w=>Math.abs(w-desired)<=tolerance+1e-8);
  const conventional=nearby.filter(simple);
  const pool=conventional.length?conventional:nearby;
  const w=pool.length?pool.reduce((best,x)=>Math.abs(x-desired)<Math.abs(best-desired)-1e-8?x:best):candidates.filter(w=>w<=desired+1e-8).at(-1);
  if(w===undefined)continue;
  out.push({weight:w,reps,rest:fraction>=.8?90:fraction>=.65?60:45});
 }
 if(options.includeBar&&min===bar&&out.length&&out[0].weight>bar)out.unshift({weight:bar,reps:5,rest:45});
 // Very light work may have only an empty-bar preparation set.
 if(!out.length&&!options.short&&available[0]===bar)out.push({weight:bar,reps:3,rest:45});
 return out;
}
export function replaceWarmups(logs,plan){
 if(logs.some(s=>s.kind==='work'&&s.done))return logs;
 const done=logs.filter(s=>s.kind==='warmup'&&s.done),max=done.reduce((n,s)=>Math.max(n,Number(s.weight)||0),0);
 return [...done,...plan.filter(s=>s.weight>max).map(s=>({weight:String(s.weight),reps:String(s.reps),done:false,rpe:'',kind:'warmup',restSeconds:s.rest})),...logs.filter(s=>s.kind==='work')];
}
export function restAfterSet(ex,logs,index){
 const s=logs[index];if(!s)return ex.rest;
 if(s.kind==='warmup')return logs.slice(index+1).some(t=>t.kind==='warmup'&&!t.done)?s.restSeconds??60:Math.max(90,Math.min(ex.rest,180));
 if(logs.slice(index+1).find(t=>t.kind==='work'&&!t.done)?.target?.role==='drop')return 0;
 return ex.rest;
}
