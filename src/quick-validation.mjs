// Quick workouts can be started with no prescribed load; working weights can be entered later.
export function quickErrors(title,items){
 const errors=[];
 if(!title.trim())errors.push('Enter a workout name.');
 if(!items.length)errors.push('Add at least one exercise.');
 for(const e of items){
  const label=e.name||'Exercise';
  if(!Number.isInteger(e.sets)||e.sets<1||e.sets>20)errors.push(label+': sets must be 1–20.');
  if(!Number.isInteger(e.min)||e.min<1||e.min>100)errors.push(label+': reps must be 1–100.');
  if(!Number.isInteger(e.rest)||e.rest<0||e.rest>1800)errors.push(label+': rest must be 0–1800 seconds.');
  if(e.startWeight!=null&&(!Number.isFinite(e.startWeight)||e.startWeight<0))errors.push(label+': load must be zero or positive, or left blank.');
 }
 return errors;
}
export function quickLoad(e){return e.startWeight==null||e.startWeight===0&&['barbell','dumbbell'].includes(e.mode)?undefined:String(e.startWeight)}
