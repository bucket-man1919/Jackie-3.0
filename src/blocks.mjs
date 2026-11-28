// Calendar-week blocks modify a rolling template, never its identity.
export function currentBlock(schedule,date){
 if(!schedule?.start||!schedule.blocks?.length)return null;
 const elapsed=Math.floor((Date.parse(date+'T12:00:00Z')-Date.parse(schedule.start+'T12:00:00Z'))/(7*86400000));
 if(!Number.isFinite(elapsed)||elapsed<0)return null;
 let offset=elapsed;
 for(const b of schedule.blocks){if(offset<b.weeks)return {...b,week:offset+1,totalWeek:elapsed+1};offset-=b.weeks}
 return null;
}
export function applyBlock(ex,block){
 if(!block)return ex;
 const sets=Math.max(1,Math.round(ex.sets*block.setFactor/100));
 const plan=ex.setPlan?.length?ex.setPlan.slice(0,Math.min(sets,ex.setPlan.length)):undefined;
 return {...ex,sets:plan?.length??sets,...(plan?{setPlan:plan}:{}),progression:block.deload||block.loadFactor!==100||block.setFactor!==100?'manual':ex.progression};
}
export function scaleBlockLoads(logs,ex,block){
 if(!block||block.loadFactor===100||!['barbell','dumbbell'].includes(ex.mode))return logs;
 return logs.map(s=>s.kind==='work'&&s.weight.trim()&&Number(s.weight)>0?{...s,weight:String(Math.round(Number(s.weight)*block.loadFactor/100*1000)/1000)}:s);
}
export function validSchedule(s){
 return !!s&&/^\d{4}-\d{2}-\d{2}$/.test(s.start)&&Number.isFinite(Date.parse(s.start))&&Array.isArray(s.blocks)&&s.blocks.length<=20&&s.blocks.every(b=>b.name.trim()&&Number.isInteger(b.weeks)&&b.weeks>=1&&b.weeks<=26&&Number.isFinite(b.setFactor)&&b.setFactor>=10&&b.setFactor<=100&&Number.isFinite(b.loadFactor)&&b.loadFactor>=10&&b.loadFactor<=100&&typeof b.deload==='boolean');
}
