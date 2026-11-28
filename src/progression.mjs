// Suggestions only: the athlete can override every set.
export function suggestLoad(ex,previous){
 const start=ex.startWeight>0?String(ex.startWeight):'';
 if(!previous)return start;
 const work=previous.logs.filter(s=>s.kind==='work'&&s.done);
 const last=work.find(s=>s.weight.trim()&&Number.isFinite(Number(s.weight))&&Number(s.weight)>0);
 if(!last)return start;
 const weight=Number(last.weight), rule=ex.progression??'manual', increment=Number(ex.increment??5);
 if(ex.mode==='assisted'||ex.mode==='bodyweight'||rule==='manual'||!Number.isFinite(increment)||increment<=0)return String(weight);
 // Do not advance on partial sessions, mixed working weights, or a changed prescription.
 const uniform=work.length>=ex.sets&&work.every(s=>Number(s.weight)===weight);
 if(!uniform||previous.sets!==ex.sets||previous.min!==ex.min||previous.max!==ex.max)return String(weight);
 const target=rule==='double'?ex.max:ex.min;
 if(!work.every(s=>Number(s.reps)>=target))return String(weight);
 const effort=previous.effort.trim()?Number(previous.effort):null;
 if(effort!==null&&(!Number.isFinite(effort)||effort>=9.5))return String(weight);
 if(rule==='rpe'&&(effort===null||effort>Number(ex.targetRpe??8)))return String(weight);
 if(!['linear','double','rpe'].includes(rule))return String(weight);
 return String(Math.round((weight+increment)*1000)/1000);
}
export function chooseNext(templates,completed){
 if(!templates.length)return null;
 const last=completed[0];if(!last)return templates[0];
 const key=last.exercises?.[0]?.templateKey;
 const i=templates.findIndex(t=>key?t.key===key:t.title===last.title);
 return templates[(i+1)%templates.length];
}
