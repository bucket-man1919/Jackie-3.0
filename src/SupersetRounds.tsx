import {ExerciseArt} from './Design';
import type {Workout,SetLog} from './programme';
import {groupRounds,roundRows} from './workout-tools.mjs';
type Props={workout:Workout;indices:number[];active:number;onEdit:(i:number,j:number,p:Partial<SetLog>)=>void;onComplete:(i:number,j:number,done:boolean)=>void;onError:(message:string)=>void};
export function SupersetRounds({workout,indices,active,onEdit,onComplete,onError}:Props){
 const rows=roundRows(workout.exercises,indices),progress=groupRounds(workout.exercises,indices);
 const pendingWarmups=indices.some(i=>workout.exercises[i].logs.some(s=>s.kind==='warmup'&&!s.done));
 return <div className="round-log">{pendingWarmups&&<p className="muted">Finish both exercises' warm-ups in Exercise tools before starting rounds.</p>}{rows.map(row=>{
 const done=row.stations.every(st=>st.sets.every(j=>workout.exercises[st.exercise].logs[j].done));
 const current=row.round===progress.done+1;
 return <details className={'round-block '+(done?'round-done':current?'round-current':'')} key={row.round+'-'+current} open={current?true:undefined}>
 <summary className="round-title"><strong>Round {row.round}</strong><small>{done?'Complete':current?'Current round':'Upcoming'} </small></summary>
 <div className="round-grid round-labels"><span>EXERCISE</span><span>LB</span><span>REPS</span><span>DONE</span></div>
 {row.stations.map((st,k)=>{const ex=workout.exercises[st.exercise];return <div key={ex.key}>{st.sets.length===0?<div className="round-grid"><span><b>A{k+1}</b> {ex.name}</span><small className="no-set">No set this round</small></div>:st.sets.map((j,n)=>{const s=ex.logs[j];const mode=ex.mode==='dumbbell'?'per hand':ex.mode==='bodyweight'?'extra lb':ex.mode==='assisted'?'assistance lb':'total lb';return <div key={j} className={'round-grid round-set '+(s.done?'round-set-done':'')+(active===st.exercise&&row.round===progress.done+1&&!s.done?'round-station-active':'')}><span className="round-exercise"><span className="station-title"><b>A{k+1}</b><strong>{n===0?ex.name:'Drop set'}</strong></span>{n===0&&<ExerciseArt exerciseKey={ex.key} mode={ex.mode} small/>}<small>{mode}{s.target?' · '+s.target.role:''}</small></span><input aria-label={ex.name+' round '+row.round+' load'} inputMode="decimal" value={s.weight} onChange={e=>onEdit(st.exercise,j,{weight:e.target.value})}/><input aria-label={ex.name+' round '+row.round+' reps'} inputMode="numeric" value={s.reps} onChange={e=>onEdit(st.exercise,j,{reps:e.target.value})}/><input aria-label={'Complete '+ex.name+' round '+row.round+(n?' drop '+n:'')} type="checkbox" checked={s.done} onChange={e=>{const checked=e.target.checked;const w=Number(s.weight),r=Number(s.reps);if(checked&&(!Number.isInteger(r)||r<1||((ex.mode==='barbell'||ex.mode==='dumbbell')&&(!s.weight.trim()||!Number.isFinite(w)||w<=0))||(s.weight.trim()&&(!Number.isFinite(w)||w<0)))){onError('Enter valid weight and reps first.');return}if(checked&&pendingWarmups){onError('Complete both warm-ups first in Exercise tools.');return}onComplete(st.exercise,j,checked)}}/></div>})}</div>})}
 </details>})}</div>
}
