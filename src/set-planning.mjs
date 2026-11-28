// Advanced prescriptions are opt-in; normal straight sets remain unchanged.
export function planSets(ex,previous,suggested){
 const old=previous?.logs?.filter(s=>s.kind==='work'&&s.done)??[];
 const plan=ex.setPlan?.length?ex.setPlan:Array.from({length:ex.sets},()=>({role:'straight',min:ex.min,max:ex.max}));
 return plan.map((p,i)=>{
  let weight=ex.setPlan?.length?(old[i]?.weight??suggested):(ex.progression&&ex.progression!=='manual'?suggested:old[i]?.weight??suggested);
  if(p.percent!=null&&ex.trainingMax>0)weight=String(Math.round(ex.trainingMax*p.percent/100*1000)/1000);
  return {weight,reps:String(p.min),done:false,rpe:'',kind:'work',...(ex.setPlan?.length?{target:p}: {})};
 });
}
export function validSetPlan(ex){
 if(!ex.setPlan?.length)return true;
 if(ex.setPlan.length>20||ex.setPlan.length!==ex.sets)return false;
 return ex.setPlan.every(p=>['straight','top','backoff','drop','amrap'].includes(p.role)&&Number.isInteger(p.min)&&Number.isInteger(p.max)&&p.min>=1&&p.max>=p.min&&p.max<=100&&(p.percent==null||(['barbell','dumbbell'].includes(ex.mode)&&Number.isFinite(ex.trainingMax)&&ex.trainingMax>0&&Number.isFinite(p.percent)&&p.percent>0&&p.percent<=150)));
}
