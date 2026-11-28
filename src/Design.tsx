import type {Mode} from './programme';
const paths:Record<string,string>={
 rack:'M12 56h8m-4 0V17m44 39h8m-4 0V17M4 24h72M8 13v22m5-26v30m6-26v22m42-22v22m6-26v30m5-26v22M16 49h48',
 bench:'M4 23h72M8 13v20m6-24v28m52-28v28m6-24v20M20 56V22m40 34V22M14 56h12m28 0h12M26 38h31l9 5H35zM36 43v13m24-13v13',
 dumbbell:'M9 27h25m-25-8v16m5-20v24m15-24v24m5-20v16M46 39h25m-25-8v16m5-20v24m15-24v24m5-20v16',
 dbbench:'M8 38h49l13 5H19zM20 43v14m43-14v14M15 57h10m33 0h10M15 24h19m-19-6v12m5-15v18m9-18v18m5-15v12M43 24h19m-19-6v12m5-15v18m9-18v18m5-15v12',
 incline:'M11 39h20l23-24 6 5-25 28H11zM18 48v10m38-36v36M12 58h12m28 0h12',
 bar:'M4 32h72M9 23v18m6-24v30m7-24v18m36-18v18m7-24v30m6-24v18',
 pull:'M12 59V10h56v49M8 59h8m48 0h8M12 19h56M25 19v11m30-11v11M25 30l5 12m25-12-5 12',
 rings:'M14 8h52M27 8v25m26-25v25M27 33a9 9 0 1 0 .1 0M53 33a9 9 0 1 0 .1 0',
 dip:'M16 56V23l23-7m2 40V32l23-7M10 56h12m13 0h12M39 16v17m25-8v17',
 floor:'M8 50h64M18 44l14-12 19 3 11 9M32 32l-2 12m21-9 9-12m4-10a5 5 0 1 0 .1 0',
};
export function ExerciseArt({exerciseKey,mode,small=false}:{exerciseKey:string;mode:Mode;small?:boolean}){
 const kind=['squat','front-squat','press'].includes(exerciseKey)?'rack':exerciseKey==='bench'?'bench':exerciseKey==='db-bench'?'dbbench':exerciseKey==='db-incline'?'incline':exerciseKey.includes('pull-up')||exerciseKey==='chin-up'?'pull':exerciseKey==='ring-row'?'rings':exerciseKey==='dip'?'dip':exerciseKey==='push-up'?'floor':mode==='barbell'?'bar':mode==='dumbbell'?'dumbbell':mode==='assisted'?'pull':'floor';
 return <svg className={'exercise-art '+(small?'art-small':'')} viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]}/></svg>
}
const icons:Record<string,string>={calculator:'M5 3h14v18H5zM8 7h8M8 11h2m4 0h2M8 15h2m4 0h2M8 18h2m4 0h2',plates:'M20 7c0 2-3.6 4-8 4S4 9 4 7s3.6-4 8-4 8 2 8 4zM4 7v5c0 2 3.6 4 8 4s8-2 8-4V7M4 12v5c0 2 3.6 4 8 4s8-2 8-4v-5',notes:'M14 3H5v18h14v-9M8 8h5M8 12h3m-3 4h7M14 11l7-7-2-2-7 7v3z',tools:'M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-4 2-2-2z',effort:'M3 17h4l3-9 4 12 3-7h4',link:'M10 14l4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',clock:'M12 7v6l4 2M12 2a10 10 0 1 0 .1 0',volume:'M5 20v-6m7 6V9m7 11V4',voice:'M3 9h4l5-4v14l-5-4H3zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',weight:'M5 4h14l2 16H3zM9 8a3 3 0 0 1 6 0',target:'M12 2a10 10 0 1 0 .1 0M12 7a5 5 0 1 0 .1 0M12 11v2',layers:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',heart:'M12 21 3 12C-3 5 7 0 12 7c5-7 15-2 9 5z',motion:'M12 3a2 2 0 1 0 .1 0M12 7l-3 6-5 3m8-9 5 5h4M9 13l5 3-2 6'};
export function LineIcon({name}:{name:string}){return <svg className="line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]??icons.layers}/></svg>}
export function RestDock({remaining,total,voice,onExtend,onSkip}:{remaining:number;total:number;voice:boolean;onExtend:()=>void;onSkip:()=>void}){
 const fraction=Math.max(0,Math.min(1,remaining/Math.max(1,total))),time=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
 return <aside className={'timer rest-dock '+(remaining===0?'timer-ready':'')}><div className="rest-ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" fill="none" stroke="currentColor" opacity=".25" strokeWidth="6"/><circle cx="40" cy="40" r="33" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray={2*Math.PI*33} strokeDashoffset={2*Math.PI*33*(1-fraction)} transform="rotate(-90 40 40)"/></svg><span>{time}</span></div><div className="rest-copy"><strong role="status">{remaining===0?'Rest over':remaining<=10?'Ten seconds left':'Rest between sets'}</strong><small><LineIcon name="voice"/> Voice cues {voice?'on':'off'}</small></div><div className="rest-actions"><button onClick={onExtend} aria-label="Add thirty seconds">+30s</button><button onClick={onSkip}>{remaining>0?'Skip':'Done'}</button></div></aside>
}
