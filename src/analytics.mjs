import {estimated1RM} from './domain.mjs';
export function liftStats(workouts,key){
 const records={},sessions=[];let best=null,strictReps=0;
 for(const w of [...workouts].filter(w=>w.status==='completed').sort((a,b)=>a.performed_on.localeCompare(b.performed_on))){
 let sets=0,volume=0,max=null;
 for(const e of w.exercises.filter(e=>e.key===key&&!e.skipped)){
 for(const s of e.logs.filter(s=>s.done&&s.kind==='work')){
 const reps=Number(s.reps),lb=Number(s.weight);if(!Number.isInteger(reps)||reps<=0)continue;sets++;
 if(e.mode==='bodyweight'&&(!s.weight.trim()||lb===0))strictReps=Math.max(strictReps,reps);
 if(!['barbell','dumbbell'].includes(e.mode)||!Number.isFinite(lb)||lb<=0)continue;
 volume+=lb*reps*(e.mode==='dumbbell'?(e.loadCount??2):1);
 if(!records[reps]||records[reps].lb<lb)records[reps]={reps,lb,date:w.performed_on};
 const est=estimated1RM(lb,reps);if(est!==null){max=Math.max(max??0,est);if(!best||est>best.lb)best={lb:est,date:w.performed_on}}
 }}
 if(sets)sessions.push({date:w.performed_on,sets,volume,estimate:max});
 }return {records:Object.values(records).sort((a,b)=>a.reps-b.reps),sessions,best,strictReps};
}
const muscles={squat:['Quads','Glutes','Core'],bench:['Chest','Triceps','Shoulders'],deadlift:['Posterior chain','Glutes','Back'],press:['Shoulders','Triceps','Core'],row:['Back','Biceps','Core'],'assisted-pull-up':['Back','Biceps']};
export function weeklyVolume(workouts,start,end){
 const groups={},unknown=[];let sets=0,sessions=0;
 for(const w of workouts.filter(w=>w.status==='completed'&&w.performed_on>=start&&w.performed_on<=end)){sessions++;for(const e of w.exercises.filter(e=>!e.skipped)){
 const n=e.logs.filter(s=>s.done&&s.kind==='work').length;if(!n)continue;sets+=n;
 const tags=e.muscles?.length?e.muscles:muscles[e.key];if(!tags?.length){if(!unknown.includes(e.name))unknown.push(e.name);continue;}
 for(const [i,name] of [...new Set(tags)].entries()){const g=groups[name]??={primary:0,secondary:0};g[i?'secondary':'primary']+=n}
 }}return {sessions,sets,groups,unknown};
}
export function trendRate(points){
 if(points.length<2)return null;const last=points.at(-1),first=points.find(p=>Date.parse(p.date)>=Date.parse(last.date)-28*86400000);const days=(Date.parse(last.date)-Date.parse(first.date))/86400000;
 if(days<7)return null;return (last.trendLb-first.trendLb)*7/days;
}
export function goalEstimate(points,target){
 const rate=trendRate(points);if(!points.length||!Number.isFinite(target)||target<=0)return null;const gap=target-points.at(-1).trendLb;
 if(Math.abs(gap)<.05)return {weeks:0};if(rate===null||Math.abs(rate)<.1||Math.sign(rate)!==Math.sign(gap))return null;
 const weeks=gap/rate;return weeks<=104?{weeks}:null;
}
