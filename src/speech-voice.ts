const KEY='jackie-speech-voice';
export function savedVoice(){try{return localStorage.getItem(KEY)??''}catch{return ''}}
export function storeVoice(value:string){try{localStorage.setItem(KEY,value)}catch{}}
export function availableVoices():SpeechSynthesisVoice[]{try{return window.speechSynthesis?.getVoices()??[]}catch{return []}}
export function configureUtterance(u:SpeechSynthesisUtterance){
 const voices=availableVoices(),key=savedVoice();
 const selected=voices.find(v=>v.voiceURI===key);
 const british=voices.filter(v=>v.lang.replace('_','-').toLowerCase()==='en-gb');
 const preferred=british.find(v=>/siri.*(?:voice\s*)?3\b/i.test(v.name))??british.find(v=>/premium|enhanced/i.test(v.name))??british.find(v=>v.localService)??british[0];
 const voice=selected??preferred;
 if(voice)u.voice=voice;
 u.lang=voice?.lang??'en-GB';u.rate=.95;u.pitch=1;u.volume=1;
 return u;
}
