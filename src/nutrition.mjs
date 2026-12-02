export const categories=['Breakfast','Lunch','Dinner','Snack','Protein Shake','Other'];
export const muscleGroups=['Quads','Hamstrings','Glutes','Calves','Lower Back','Upper Back','Lats','Chest','Shoulders','Biceps','Triceps','Forearms','Abdominals','Other'];
export const sorenessLabels=['No soreness','Barely noticeable','Mild muscular soreness','Noticeable during everyday movement','Interferes with normal movement','Severely limits movement'];
export const sleepLabels=['Very poor','Poor','Fair','Good','Excellent'];
export const appetites=[['lower','Lower than usual'],['normal','Normal'],['higher','Hungrier than usual'],['persistent','Persistent hunger']];
export function shiftDay(day,n){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
export function daySummary(meals,day,record){
 const all=meals.filter(m=>m.journal_date===day),active=all.filter(m=>!m.deleted_at);
 const estimated=active.filter(m=>m.protein_g!=null&&Number.isFinite(Number(m.protein_g))&&Number(m.protein_g)>=0);
 // A subsequent meal edit or tombstone invalidates the completed-day attestation.
 const complete=!!record?.completed_at&&active.length>0&&all.every(m=>Date.parse(m.updated_at)<=Date.parse(record.completed_at));
 return {count:active.length,estimated:estimated.length,total:estimated.length?estimated.reduce((sum,m)=>sum+Number(m.protein_g),0):null,complete};
}
export function weeklySummary(meals,days,end){
 const entries=Array.from({length:7},(_,i)=>{const date=shiftDay(end,i-6);return {date,...daySummary(meals,date,days.find(d=>d.journal_date===date))}});
 const complete=entries.filter(d=>d.complete&&d.estimated===d.count&&d.total!=null);
 return {entries,loggedDays:entries.filter(d=>d.count>0).length,completeDays:complete.length,average:complete.length?complete.reduce((s,d)=>s+d.total,0)/complete.length:null};
}
export function mealSnapshot(f){return {category:f.category,description:f.description,portion:f.portion??'',protein_g:f.protein_g??null}}
export function recentWorkout(workouts,day,now,today,assessedAt){
 const cutoff=assessedAt?Date.parse(assessedAt):day===today?now:Date.parse(day+'T12:00:00');
 if(!Number.isFinite(cutoff))return null;
 const eligible=workouts.filter(w=>w.status==='completed'&&w.performed_on<=day).map(w=>({w,at:Date.parse(w.finished_at??w.started_at??'')})).filter(({at})=>Number.isFinite(at)&&cutoff>=at&&cutoff-at<=72*3600000).sort((a,b)=>b.at-a.at);
 if(!eligible.length)return null;
 const w=eligible[0].w,offset=Math.round((Date.parse(day+'T12:00:00Z')-Date.parse(w.performed_on+'T12:00:00Z'))/86400000);
 return {id:w.id,label:offset===0?'After '+w.title:offset===1?'Day After '+w.title:offset+' Days After '+w.title};
}
