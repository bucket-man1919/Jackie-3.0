// Adjacent two-exercise pairs only. Link to the actual key, never to an index.
export function pairAt(exercises,index){
 const e=exercises[index];if(!e||e.skipped)return null;
 const next=exercises[index+1],prev=exercises[index-1];
 if(next&&!next.skipped&&e.supersetNext===next.key)return [index,index+1];
 if(prev&&!prev.skipped&&prev.supersetNext===e.key)return [index-1,index];
 return null;
}
export function cleanPairs(exercises){
 let used=false;
 return exercises.map((e,i)=>{const valid=!used&&!!exercises[i+1]&&e.supersetNext===exercises[i+1].key;used=valid;return valid?e:{...e,supersetNext:undefined}});
}
export function afterCompletion(exercises,index,setIndex){
 const e=exercises[index],s=e?.logs[setIndex];if(!s||s.kind!=='work')return null;
 const pair=pairAt(exercises,index);if(!pair)return null;
 const [a,b]=pair,A=exercises[a],B=exercises[b];
 const remaining=x=>x.logs.some(t=>t.kind==='work'&&!t.done);
 const count=x=>x.logs.filter(t=>t.kind==='work'&&t.done).length;
 // Complete the drop sequence before changing stations.
 if(e.logs.slice(setIndex+1).find(t=>t.kind==='work'&&!t.done)?.target?.role==='drop')return {next:index,rest:0};
 // If a partner has unfinished warmups, leave navigation manual and allow normal rest.
 if([A,B].some(x=>x.logs.some(t=>t.kind==='warmup'&&!t.done)))return null;
 if(index===a&&remaining(B)&&count(B)<count(A))return {next:b,rest:0};
 if(index===b&&remaining(A))return {next:a,rest:Math.max(A.rest,B.rest)};
 if(index===a&&remaining(A))return {next:a,rest:A.rest};
 if(index===b&&remaining(B))return {next:b,rest:B.rest};
 return {next:null,rest:Math.max(A.rest,B.rest)};
}
export function validHistory(w){
 if(!w.title.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(w.performed_on)||!Number.isFinite(Date.parse(w.performed_on)))return false;
 const completed=w.exercises.flatMap(e=>e.skipped?[]:e.logs.filter(s=>s.done&&s.kind==='work').map(s=>({e,s})));
 if(!completed.length||w.exercises.some(e=>e.effort.trim()&&!(Number(e.effort)>=5&&Number(e.effort)<=10)))return false;
 return w.exercises.every(e=>e.logs.every(s=>!s.done||(Number.isInteger(Number(s.reps))&&Number(s.reps)>0&&(s.weight.trim()===''?!['barbell','dumbbell'].includes(e.mode):Number.isFinite(Number(s.weight))&&Number(s.weight)>=0&&(!['barbell','dumbbell'].includes(e.mode)||Number(s.weight)>0))&&(!s.rpe.trim()||(Number(s.rpe)>=5&&Number(s.rpe)<=10)))));
}
export function quickPrescription(ex){
 const {logs,effort,sessionNotes,setup,templateKey,programmeVersion,blockName,reducedBlock,warmupBasis,skipped,...p}=ex;
 return {...p,progression:'manual',sets:p.setPlan?.length??p.sets};
}
