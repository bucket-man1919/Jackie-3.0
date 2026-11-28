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
export function warmups(target,bar,inventory){if(!Number.isFinite(target)||target<=bar)return [];const out=[];for(const [fraction,reps] of [[0,5],[.5,5],[.7,3],[.85,2]]){let weight=Math.max(bar,Math.floor(target*fraction/2.5)*2.5);while(weight>bar&&!plateLoad(weight,bar,inventory))weight-=2.5;if(weight<target&&plateLoad(weight,bar,inventory)&&!out.some(x=>x.weight===weight))out.push({weight,reps})}return out}
