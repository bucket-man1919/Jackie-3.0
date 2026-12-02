import {categories,muscleGroups} from './nutrition.mjs';
export const tables=['workouts','weigh_ins','measurements','programmes','exercise_notes','conditioning','prehab_logs','settings','recovery_checkins','issues','reference_items','nutrition_meals','meal_favourites','nutrition_days'];
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const str=x=>typeof x==='string';
const num=x=>typeof x==='number'&&Number.isFinite(x);
const day=x=>str(x)&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x));
const stamp=x=>str(x)&&Number.isFinite(Date.parse(x));
const uuid=x=>str(x)&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
const nullable=(x,fn)=>x==null||fn(x);
const positive=x=>num(x)&&x>0;
const textFields=(r,ks)=>ks.every(k=>str(r[k]));
const prescription=e=>obj(e)&&textFields(e,['key','name','mode','notes'])&&['barbell','dumbbell','assisted','bodyweight'].includes(e.mode)&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=20&&Number.isInteger(e.min)&&e.min>0&&Number.isInteger(e.max)&&e.max>=e.min&&num(e.rest)&&e.rest>=0&&nullable(e.muscles,m=>Array.isArray(m)&&m.every(str))&&nullable(e.setPlan,p=>Array.isArray(p)&&p.length<=20&&p.every(s=>obj(s)&&str(s.role)&&num(s.min)&&num(s.max)&&nullable(s.percent,num)));
const logged=e=>prescription(e)&&textFields(e,['effort','sessionNotes','setup'])&&Array.isArray(e.logs)&&e.logs.length<=100&&e.logs.every(s=>obj(s)&&textFields(s,['weight','reps','rpe','kind'])&&typeof s.done==='boolean'&&['work','warmup'].includes(s.kind)&&nullable(s.target,t=>obj(t)&&str(t.role)&&num(t.min)&&num(t.max)));
const score=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const mealFields=r=>categories.includes(r.category)&&textFields(r,['description','portion'])&&r.description.trim().length>0&&r.description.length<=5000&&r.portion.length<=1000&&nullable(r.protein_g,x=>num(x)&&x>=0&&x<=1000)&&nullable(r.deleted_at,stamp);
const checks={
 nutrition_meals:r=>mealFields(r)&&day(r.journal_date)&&nullable(r.meal_time,x=>str(x)&&/^([01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?$/.test(x)),
 meal_favourites:r=>mealFields(r)&&str(r.name)&&r.name.trim().length>0&&r.name.length<=200,
 nutrition_days:r=>day(r.journal_date)&&str(r.observation)&&r.observation.length<=10000&&nullable(r.completed_at,stamp),
 workouts:r=>day(r.performed_on)&&stamp(r.started_at)&&nullable(r.finished_at,stamp)&&textFields(r,['title','notes'])&&['draft','completed','abandoned'].includes(r.status)&&Array.isArray(r.exercises)&&r.exercises.length>0&&r.exercises.every(logged),
 weigh_ins:r=>day(r.measured_on)&&positive(r.weight_lb),
 measurements:r=>day(r.measured_on)&&str(r.metric)&&positive(r.value)&&['in','cm'].includes(r.unit),
 programmes:r=>str(r.name)&&Number.isInteger(r.version)&&r.version>0&&typeof r.archived==='boolean'&&obj(r.definition)&&Array.isArray(r.definition.templates)&&r.definition.templates.length>0&&r.definition.templates.every(t=>obj(t)&&textFields(t,['key','title'])&&Array.isArray(t.exercises)&&t.exercises.length>0&&t.exercises.every(prescription))&&nullable(r.definition.schedule,s=>obj(s)&&day(s.start)&&Array.isArray(s.blocks)&&s.blocks.every(b=>obj(b)&&str(b.name)&&Number.isInteger(b.weeks)&&b.weeks>0&&num(b.setFactor)&&num(b.loadFactor)&&typeof b.deload==='boolean')),
 exercise_notes:r=>str(r.exercise_key)&&str(r.notes)&&obj(r.setup)&&nullable(r.setup.definition,prescription)&&nullable(r.setup.aliases,a=>Array.isArray(a)&&a.every(str))&&nullable(r.setup.equipment,str)&&nullable(r.setup.reference,str),
 conditioning:r=>day(r.performed_on)&&textFields(r,['activity','source'])&&nullable(r.duration_seconds,x=>Number.isInteger(x)&&x>=0)&&nullable(r.distance_m,x=>num(x)&&x>=0)&&obj(r.details)&&nullable(r.details.notes,str),
 prehab_logs:r=>day(r.performed_on)&&str(r.routine_key)&&obj(r.details)&&nullable(r.details.values,v=>obj(v)&&Object.values(v).every(str)),
 settings:r=>obj(r.data)&&nullable(r.data.inventory,a=>Array.isArray(a)&&a.every(p=>obj(p)&&positive(p.lb)&&Number.isInteger(p.pairs)&&p.pairs>=0))&&nullable(r.data.bar,positive)&&nullable(r.data.proteinTarget,x=>num(x)&&x>=1&&x<=1000)&&nullable(r.data.weightGoal,positive)&&nullable(r.data.goals,g=>obj(g)&&Object.values(g).every(positive)),
 recovery_checkins:r=>day(r.measured_on)&&nullable(r.sleep_hours,x=>num(x)&&x>=0&&x<=24)&&nullable(r.back_discomfort,x=>num(x)&&x>=0&&x<=10)&&nullable(r.energy,x=>['low','normal','high'].includes(x))&&str(r.notes)&&nullable(r.sleep_quality,x=>score(x,1,5))&&nullable(r.soreness_score,x=>score(x,0,5))&&nullable(r.sore_muscles,x=>Array.isArray(x)&&new Set(x).size===x.length&&x.every(m=>muscleGroups.includes(m))&&(!x.length||r.soreness_score>0))&&nullable(r.appetite,x=>['lower','normal','higher','persistent'].includes(x))&&nullable(r.assessed_at,stamp),
 reference_items:r=>textFields(r,['title','category','author','notes','link'])&&r.title.trim().length>0&&r.title.length<=300&&['Training','Rehab','Conditioning','Nutrition','Other'].includes(r.category)&&typeof r.archived==='boolean'&&((r.file_path==null&&r.file_name==null)||(str(r.file_name)&&r.file_path===r.user_id+'/'+r.id+'.pdf')),
 issues:r=>day(r.opened_on)&&textFields(r,['title','context','adjustment','follow_up'])&&['open','watching','resolved'].includes(r.status)&&nullable(r.severity,x=>num(x)&&x>=0&&x<=10)&&nullable(r.workout_id,uuid)&&nullable(r.exercise_key,str)
};
export function parseBackup(raw,uid){
 const b=JSON.parse(raw);
 if(!obj(b)||b.version!==1||!obj(b.data))throw Error('Not a supported Jackie backup (version 1).');
 if(Object.keys(b.data).some(t=>!tables.includes(t)))throw Error('Backup contains an unknown table; use a compatible Jackie version.');
 const data={};let count=0;
 for(const t of tables){const list=b.data[t]??[];if(!Array.isArray(list))throw Error('Invalid '+t+' list.');const ids=new Set();data[t]=list.map((r,i)=>{if(!obj(r)||r.user_id!==uid||!uuid(r.id)||!stamp(r.updated_at)||!checks[t](r))throw Error('Invalid or different-account record in '+t+' at row '+(i+1)+'.');if(ids.has(r.id))throw Error('Duplicate record ID in '+t+'.');ids.add(r.id);if(++count>50000)throw Error('Backup exceeds 50,000 records.');return r;});}
 return data;
}
const naturalKey=(t,r)=>t==='settings'?'settings':t==='recovery_checkins'?r.measured_on:t==='nutrition_days'?r.journal_date:t==='exercise_notes'?r.exercise_key:t==='conditioning'&&r.external_id?JSON.stringify([r.source,r.external_id]):null;
export function previewRestore(data,existing){
 const plan={};for(const t of tables){const rows=existing[t]??[],ids=new Set(rows.map(r=>r.id)),keys=new Set(rows.map(r=>naturalKey(t,r)).filter(k=>k!=null));const missing=[];let skipped=0;for(const r of data[t]??[]){const k=naturalKey(t,r);if(ids.has(r.id)||(k!=null&&keys.has(k))){skipped++;continue;}missing.push(r);ids.add(r.id);if(k!=null)keys.add(k);}plan[t]={missing,skipped};}return plan;
}
