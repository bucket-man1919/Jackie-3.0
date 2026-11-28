// Pure timeline generator. All phases have positive durations; no auto-start between exercises.
export function phasesFor(id,ex,pyramid,lead='Left'){
 const out=[];const add=(label,seconds,tally='',voice=label)=>{if(seconds>0)out.push({label,seconds,tally,voice})};
 const sides=lead==='Right'?['Right','Left']:['Left','Right'];
 if(ex.type==='hold'){
  (ex.eachSide?sides:['']).forEach((side,i)=>{if(i)add('Switch sides',4);add('Hold',ex.seconds,side,side?side+' side. Hold':'Hold')});return out;
 }
 const sets=ex.sets?(pyramid??ex.sets):[ex.reps];
 const blocks=ex.eachSide?(ex.altSides?sets.flatMap((n,i)=>sides.map(side=>({n,i,side}))):sides.flatMap(side=>sets.map((n,i)=>({n,i,side})))):sets.map((n,i)=>({n,i,side:''}));
 blocks.forEach((block,b)=>{
  if(b){const swap=ex.eachSide&&blocks[b-1].side!==block.side;add(swap?'Rest · switch sides':'Rest · next set',ex.altSides?(ex.rest??12):swap?4:(ex.rest??20),'',swap?'End of set. Switch sides.':'End of set.')}
  for(let rep=1;rep<=block.n;rep++){
   const side=block.side||(id==='birddog'?(rep%2?sides[0]:sides[1]):id==='curlup'?sides[block.i%2]+' knee bent':'');
   const tally=[side,sets.length>1?'Set '+(block.i+1)+'/'+sets.length:'',rep+' / '+block.n].filter(Boolean).join(' · ');
   const first=ex.descend?'Down':'Up',last=ex.descend?'Up':'Down';
   add(first,ex.descend?(ex.down??2):(ex.up??2),tally,((rep===1&&side)||id==='birddog')?side+'. '+first:first);
   add('Hold',ex.hold??0,tally);add(last,ex.descend?(ex.up??2):(ex.down??2),tally);
   if(rep<block.n)add('Rest',ex.repRest??0,tally);
  }
 });return out;
}
export function completedStreak(days,today){
 const dates=new Set(days);let day=new Date(today+'T12:00:00Z'),count=0;
 const key=()=>day.toISOString().slice(0,10);if(!dates.has(key()))day.setUTCDate(day.getUTCDate()-1);
 while(dates.has(key())){count++;day.setUTCDate(day.getUTCDate()-1)}return count;
}
