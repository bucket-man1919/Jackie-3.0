import {useEffect,useState} from 'react';
import {availableVoices,savedVoice,storeVoice} from './speech-voice';
export function VoiceSettings({onPreview}:{onPreview:()=>void}){
 const [voices,setVoices]=useState(availableVoices),[selected,setSelected]=useState(savedVoice);
 useEffect(()=>{const synth=window.speechSynthesis;if(!synth)return;const refresh=()=>setVoices(availableVoices());refresh();synth.addEventListener('voiceschanged',refresh);document.addEventListener('visibilitychange',refresh);return()=>{synth.removeEventListener('voiceschanged',refresh);document.removeEventListener('visibilitychange',refresh)}},[]);
 const sorted=[...voices].sort((a,b)=>Number(b.lang.toLowerCase()==='en-gb')-Number(a.lang.toLowerCase()==='en-gb')||a.lang.localeCompare(b.lang)||a.name.localeCompare(b.name));
 const british=voices.filter(v=>v.lang.toLowerCase()==='en-gb');
 const missing=!!selected&&!voices.some(v=>v.voiceURI===selected);
 return <div className="voice-settings"><label>Coaching voice<select value={missing?'':selected} onChange={e=>{setSelected(e.target.value);storeVoice(e.target.value)}}><option value="">Automatic · British English preferred</option>{sorted.map((v,i)=><option key={v.voiceURI+'-'+i} value={v.voiceURI}>{v.name} · {v.lang}</option>)}</select></label><button className="wide" onClick={onPreview}>Preview coaching voice</button><button className="wide" onClick={()=>setVoices(availableVoices())}>Refresh available voices</button><p className="muted">{voices.length?voices.length+' voices available, including '+british.length+' British English voices.':'No voices reported yet. Try refreshing after reopening Jackie.'} {missing?'Previously selected voice is unavailable; using automatic selection. ':''}Only voices exposed by your browser appear here. Downloading a Siri voice does not guarantee Safari exposes it. Selection applies to workouts and prehab on this device.</p></div>
}
