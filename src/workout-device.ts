import {useEffect,useRef,useState} from 'react';
export function useWorkoutWake(enabled:boolean){
 const [status,setStatus]=useState('Off');
 useEffect(()=>{
  if(!enabled){setStatus('Off');return}
  if(!('wakeLock' in navigator)){setStatus('Unsupported on this device');return}
  let live=true,requesting=false,lock:WakeLockSentinel|null=null;
  async function request(){
   if(!live||requesting||lock||document.visibilityState!=='visible')return;
   requesting=true;
   try{const acquired=await navigator.wakeLock.request('screen');if(!live||document.visibilityState!=='visible'){await acquired.release();return}lock=acquired;setStatus('Screen awake');acquired.addEventListener('release',()=>{if(lock===acquired){lock=null;if(live)setStatus('Screen lock released')}})}catch{if(live)setStatus('Unavailable · check device settings')}finally{requesting=false}
  }
  const visible=()=>{if(document.visibilityState==='visible')void request();else if(lock)void lock.release().catch(()=>{})};
  void request();document.addEventListener('visibilitychange',visible);
  return()=>{live=false;document.removeEventListener('visibilitychange',visible);if(lock)void lock.release().catch(()=>{})};
 },[enabled]);return status;
}
export function useRestSound(enabled:boolean,deadline:number,now:number){
 const audio=useRef<AudioContext|null>(null),last=useRef(0);
 const [status,setStatus]=useState('');
 async function unlock(){
  try{if(!audio.current||audio.current.state==='closed')audio.current=new AudioContext();await audio.current.resume();return audio.current.state==='running'}catch{return false}
 }
 function beep(){
  const ctx=audio.current;if(!ctx||ctx.state!=='running'){setStatus('Sound unavailable · tap Test sound');return}
  try{[0,.24].forEach(offset=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+offset;o.frequency.value=720;o.type='sine';g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.2)});setStatus('')}catch{setStatus('Sound unavailable')}
 }
 useEffect(()=>{if(enabled&&deadline>0&&now>=deadline&&last.current!==deadline){last.current=deadline;beep()}},[enabled,deadline,now]);
 useEffect(()=>()=>{if(audio.current)void audio.current.close().catch(()=>{})},[]);
 return {unlock:()=>{if(enabled)void unlock()},test:async()=>{if(await unlock())beep();else setStatus('Sound unavailable on this device')},status};
}
