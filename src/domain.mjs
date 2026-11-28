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
// Exercise-specific defaults; the ramp is planned backwards from the first work set.
export function warmupProfile(exerciseKey,mode){
 if(mode==='dumbbell')return 'accessory';
 if(exerciseKey==='deadlift')return 'deadlift';
 if(['squat','front-squat'].includes(exerciseKey))return 'squat';
 if(['bench','press'].includes(exerciseKey))return 'press';
 return 'accessory';
}
export function warmups(target,bar,inventory,options={}){
 if(!Number.isFinite(target)||!Number.isFinite(bar)||bar<=0||target>3000)return [];
 const dumbbell=options.mode==='dumbbell',base=dumbbell?5:bar,profile=options.profile??'squat';
 if(target<=base)return [];
 const cap=Math.floor((target-base)*1000-0.00001);let sums=new Set([0]);
 const plates=dumbbell?[]:inventory.filter(p=>Number.isFinite(p.lb)&&p.lb>0&&Number.isInteger(p.pairs)&&p.pairs>0);
 if(!plates.length)for(let n=5000;n<=cap;n+=5000)sums.add(n);
 for(const p of plates){
  const step=Math.round(p.lb*2000);if(step<1||Math.abs(step-p.lb*2000)>1e-6)continue;
  const old=[...sums],limit=Math.min(p.pairs,Math.floor(cap/step));
  for(const n of old)for(let i=1;i<=limit&&n+i*step<=cap;i++)sums.add(n+i*step);
 }
 // Conventional deadlifts need the bar elevated to normal pulling height.
 const floor=profile==='deadlift'?(target>225?bar+90:target>=185?bar+50:bar+20):base;
 const min=Number.isFinite(options.minimum)?Math.max(floor,options.minimum):floor;
 const available=[...sums].map(s=>base+s/1000).filter(w=>w>=min&&w<target).sort((a,b)=>a-b);
 if(!available.length)return [];
 const gap=Math.max(5,target*.05);
 const pick=(desired,lo,hi,tolerance=target*.025)=>{
  const candidates=available.filter(w=>w>=lo-1e-8&&w<=hi+1e-8);
  if(!candidates.length)return undefined;
  const near=candidates.filter(w=>Math.abs(w-desired)<=Math.max(2.5,tolerance)+1e-8);
  const conventional=near.filter(w=>Math.abs((w-base)/5-Math.round((w-base)/5))<1e-8);
  const pool=conventional.length?conventional:near.length?near:candidates;
  return pool.reduce((a,b)=>Math.abs(b-desired)<Math.abs(a-desired)-1e-8?b:a);
 };
 const reduced=!!options.short||profile==='accessory';
 const starting=profile==='deadlift'?floor:profile==='squat'?(target>=300?Math.min(135,target*.45):Math.max(base,target*.4)):profile==='press'?Math.min(bar+50,Math.max(base,target*.4)):Math.max(base,target*.5);
 const first=pick(Math.max(min,reduced?target*.6:starting),min,target-gap);
 if(first===undefined)return profile==='deadlift'||options.short?[]:available[0]===base?[{weight:base,reps:3,rest:45}]:[];
 const final=pick(target*(reduced?.85:.9),first,target-gap);
 if(final===undefined)return [];
 // Start with the final single; increase the size of the jumps going backwards.
 // Moderate weights need fewer sets; heavier work can have additional singles.
 const reverse=[final];
 if(!reduced){
  let jump=Math.max(5,(target-final)*1.25);
  const maxJump=profile==='press'?Math.max(25,Math.min(60,target*.25)):Math.max(45,Math.min(90,target*.25));
  while(reverse.length<12){
   const current=reverse.at(-1),remaining=current-first;
   if(remaining<=gap)break;
   if(remaining<=jump*1.35){reverse.push(first);break}
   const w=pick(current-jump,first+gap,current-gap);
   if(w===undefined||w>=current)break;
   // Avoid squeezing in a tiny extra jump next to the initial loaded set.
   if(w-first<Math.max(gap,jump*.5)){reverse.push(first);break}
   reverse.push(w);jump=Math.min(maxJump,jump*1.8);
  }
 }else if(final-first>=gap)reverse.push(first);
 const weights=reverse.reverse();
 if(!reduced){
  const limit=profile==='press'?Math.max(25,Math.min(60,target*.25)):Math.max(45,Math.min(90,target*.25));
  for(let i=0;i<weights.length-1&&weights.length<12;i++){const a=weights[i],b=weights[i+1];if(b-a>limit+5){const mid=pick((a+b)/2,a+gap,b-gap);if(mid!==undefined){weights.splice(i+1,0,mid);i--}}}
  for(let i=1;i<weights.length-1;i++){const a=weights[i-1],b=weights[i],c=weights[i+1];if(b-a+5<c-b){const mid=pick(a+(c-a)*.55,a+gap,c-gap);if(mid!==undefined)weights[i]=mid}}
 }
 const out=weights.map((weight,i)=>({weight,reps:weights.length===1?(weight===base?5:weight/target>=.8?1:5):i===0?5:i===1&&i<weights.length-1?3:1,rest:i===weights.length-1?90:weight/target>=.7?60:45}));
 // Separate light movement practice from the loaded ramp. Optional and repeatable.
 const prep=Math.max(0,Math.min(3,Number.isInteger(options.prepSets)?options.prepSets:options.includeBar?1:0));
 if(prep&&profile!=='deadlift'&&min===base&&out[0]?.weight>base)for(let i=0;i<prep;i++)out.unshift({weight:base,reps:5,rest:45});
 else if(prep>1&&profile!=='deadlift'&&min===base&&out[0]?.weight===base)for(let i=1;i<prep;i++)out.unshift({weight:base,reps:5,rest:45});
 if(prep&&profile==='deadlift'&&out[0]?.weight<=target*.65)for(let i=0;i<prep;i++)out.unshift({weight:out[0].weight,reps:5,rest:45});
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
