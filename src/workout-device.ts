import {useEffect,useRef,useState} from 'react';
import {configureUtterance} from './speech-voice';
import {restCue,type RestCue} from './workout-tools.mjs';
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
 const previous=useRef<RestCue|null>(null),audio=useRef<AudioContext|null>(null),speech=useRef<SpeechSynthesisUtterance|null>(null);
 const [status,setStatus]=useState('');
 async function unlockAudio(){
  try{if(!audio.current||audio.current.state==='closed')audio.current=new AudioContext();await audio.current.resume();return audio.current.state==='running'}catch{return false}
 }
 function fallback(){
  const ctx=audio.current;if(!ctx||ctx.state!=='running'){setStatus('Audio unavailable · check volume and Test voice');return}
  try{[0,.24].forEach(offset=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+offset;o.frequency.value=720;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.15,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.2)})}catch{setStatus('Audio unavailable')}
 }
 function say(message:string){
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){setStatus('Voice unavailable · using tones if supported');fallback();return}
  try{
   const u=configureUtterance(new SpeechSynthesisUtterance(message));
   if(speech.current)window.speechSynthesis.cancel();
   speech.current=u;
   u.onstart=()=>setStatus('');
   u.onend=()=>{if(speech.current===u)speech.current=null};
   u.onerror=e=>{if(speech.current!==u)return;speech.current=null;if(e.error!=='canceled'&&e.error!=='interrupted'){setStatus('Voice unavailable · trying tones');fallback()}};
   window.speechSynthesis.speak(u);
  }catch{setStatus('Voice unavailable · trying tones');fallback()}
 }
 useEffect(()=>{
  if(!enabled||!deadline){previous.current=null;return}
  const cue=restCue(deadline,now,previous.current);if(cue){previous.current=cue;say(cue.message)}
 },[enabled,deadline,now]);
 useEffect(()=>{if(!enabled||!deadline){if(speech.current){speech.current=null;window.speechSynthesis?.cancel()}}},[enabled,deadline]);
 useEffect(()=>()=>{if(speech.current)window.speechSynthesis?.cancel();if(audio.current)void audio.current.close().catch(()=>{})},[]);
 return {unlock:()=>{if(enabled){void unlockAudio();try{window.speechSynthesis?.resume()}catch{}}},test:()=>{void unlockAudio();say('Ten seconds left. Rest over.')},status};
}
