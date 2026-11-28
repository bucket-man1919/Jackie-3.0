export const MILE_M=1609.344;
export function paceSeconds(seconds,meters){return Number.isFinite(seconds)&&seconds>0&&Number.isFinite(meters)&&meters>0?seconds/(meters/MILE_M):null}
export function durationLabel(seconds){const n=Math.round(seconds);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
export function weekBounds(day){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return {start:d.toISOString().slice(0,10),end:day}}
export function activitySummary(rows,start,end){const selected=rows.filter(r=>r.performed_on>=start&&r.performed_on<=end);const runs=selected.filter(r=>r.activity==='run');return {sessions:selected.length,minutes:selected.reduce((n,r)=>n+(Number(r.duration_seconds)||0),0)/60,runMiles:runs.reduce((n,r)=>n+(Number(r.distance_m)||0),0)/MILE_M,runs:runs.length}}
export const mobilityTests=[
 {key:'squat',name:'Deep squat',unit:'s',min:0,max:600,help:'Sit in the bottom of a comfortable squat, heels flat. Record hold time.'},
 {key:'ankle_l',name:'Knee-to-wall · left',unit:'cm',min:0,max:50,help:'Heel stays down as knee touches wall; measure toe-to-wall distance.'},
 {key:'ankle_r',name:'Knee-to-wall · right',unit:'cm',min:0,max:50,help:'Same setup as left.'},
 {key:'balance_l',name:'Single-leg balance · left',unit:'s',min:0,max:600,help:'Eyes open, hands on hips; stop safely if balance is lost.'},
 {key:'balance_r',name:'Single-leg balance · right',unit:'s',min:0,max:600,help:'Same setup as left.'},
 {key:'sit_rise',name:'Sit & rise',unit:'/10',min:0,max:10,help:'From standing, sit to floor and rise if comfortable; start at 10, subtract 1 per hand, knee or support used.'},
 {key:'shoulder_l',name:'Shoulder clasp · left',unit:'',min:0,max:0,options:['Gap','Touch','Overlap'],help:'Left hand over shoulder, other up back; do not force the reach.'},
 {key:'shoulder_r',name:'Shoulder clasp · right',unit:'',min:0,max:0,options:['Gap','Touch','Overlap'],help:'Right hand over shoulder, other up back.'},
 {key:'toe_touch',name:'Standing toe touch',unit:'cm',min:-50,max:150,help:'Hinge with soft knees; fingertips above floor = positive, below = negative. Zero means touching.'}
];
export function validMobility(key,value){const t=mobilityTests.find(t=>t.key===key);if(!t||String(value).trim()==='')return false;if(t.options)return t.options.includes(value);const n=Number(value);return Number.isFinite(n)&&n>=t.min&&n<=t.max}
