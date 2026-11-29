import {titleCase} from './exercise-search.mjs';
import type {Prescription,Mode} from './programme';
import type {RecordRow} from './storage';
export const muscleGroups=['Chest','Back','Shoulders','Biceps','Triceps','Quads','Glutes','Hamstrings','Posterior chain','Core','Calves','Forearms'];
const ex=(key:string,name:string,mode:Mode,muscles:string[],min=8,max=12):Prescription=>({key,name,mode,muscles,sets:3,min,max,rest:120,notes:'',progression:'manual',increment:5});
const originalCatalog:Prescription[]=[
 ex('squat','Low-bar squat','barbell',['Quads','Glutes','Core'],5,5),ex('bench','Barbell bench press','barbell',['Chest','Triceps','Shoulders'],5,5),ex('deadlift','Conventional deadlift','barbell',['Posterior chain','Glutes','Back'],5,5),ex('press','Seated barbell shoulder press','barbell',['Shoulders','Triceps','Core'],5,5),ex('row','Barbell row','barbell',['Back','Biceps','Core']),ex('assisted-pull-up','Assisted pull-ups','assisted',['Back','Biceps'],5,8),ex('strict-pull-up','Strict pull-up','bodyweight',['Back','Biceps'],3,8),ex('chin-up','Chin-up','bodyweight',['Back','Biceps']),ex('db-bench','Dumbbell bench press','dumbbell',['Chest','Triceps','Shoulders']),ex('db-incline','Incline dumbbell press','dumbbell',['Chest','Shoulders','Triceps']),ex('db-press','Seated dumbbell press','dumbbell',['Shoulders','Triceps']),ex('db-row','One-arm dumbbell row','dumbbell',['Back','Biceps']),ex('rdl','Romanian deadlift','barbell',['Hamstrings','Glutes','Back']),ex('front-squat','Front squat','barbell',['Quads','Glutes','Core']),ex('split-squat','Dumbbell split squat','dumbbell',['Quads','Glutes']),ex('db-lateral','Dumbbell lateral raise','dumbbell',['Shoulders']),ex('db-curl','Dumbbell curl','dumbbell',['Biceps','Forearms']),ex('db-triceps','Dumbbell triceps extension','dumbbell',['Triceps']),ex('push-up','Push-up','bodyweight',['Chest','Triceps','Shoulders']),ex('ring-row','Ring row','bodyweight',['Back','Biceps']),ex('dip','Dip','bodyweight',['Triceps','Chest','Shoulders']),ex('calf-raise','Dumbbell calf raise','dumbbell',['Calves']),ex('db-fly','Dumbbell fly','dumbbell',['Chest']),ex('db-rear-delt','Dumbbell rear-delt raise','dumbbell',['Shoulders','Back'])
];
const aliases:Record<string,string[]>={"squat":["low bar back squat","back squat","squat"],"bench":["bench","flat bench","bb bench","bench press"],"deadlift":["deadlift","conventional dl"],"press":["seated ohp","seated military press"],"row":["bent over row","bent-over barbell row","bb row","barbell bent over rows"],"rdl":["rdl","romanian deadlifts"],"db-row":["dumbbell row","one arm row","single arm row","db bent over row"],"db-triceps":["tricep extension","triceps extensions","overhead dumbbell extension","db overhead triceps extension"],"db-curl":["db curl","dumbbell bicep curl","biceps curls"],"strict-pull-up":["pullup","pull ups","pull-up","pronated pullup"],"assisted-pull-up":["band assisted pull up","foot assisted pull up"],"chin-up":["chinup","chin ups"],"db-bench":["db bench","flat dumbbell press"],"db-incline":["incline db press","incline dumbbell bench"],"db-lateral":["lateral raises","side raises"],"db-rear-delt":["rear delt fly","reverse fly"],"split-squat":["split squats"],"push-up":["pushups","press ups"],"dip":["dips","parallel bar dip"]};
const added:Prescription[]=[
 {...ex("high-bar-squat","High-bar squat","barbell",["Quads","Glutes","Core"],5,8),searchAliases:["high bar back squat"]},
 {...ex("pause-squat","Paused squat","barbell",["Quads","Glutes","Core"],3,5),searchAliases:["pause squat"]},
 {...ex("goblet-squat","Goblet squat","dumbbell",["Quads","Glutes","Core"],8,12),searchAliases:["db goblet squat"],loadCount:1},
 {...ex("db-squat","Dumbbell squat","dumbbell",["Quads","Glutes"],8,12),searchAliases:["db squat"]},
 {...ex("bulgarian-split-squat","Bulgarian split squat","dumbbell",["Quads","Glutes"],8,12),searchAliases:["rear foot elevated split squat","rfess"]},
 {...ex("db-reverse-lunge","Dumbbell reverse lunge","dumbbell",["Quads","Glutes"],8,12),searchAliases:["reverse lunges"]},
 {...ex("db-step-up","Dumbbell step-up","dumbbell",["Quads","Glutes"],8,12),searchAliases:["step ups"]},
 {...ex("sumo-deadlift","Sumo deadlift","barbell",["Glutes","Posterior chain","Back"],3,5),searchAliases:["sumo dl"]},
 {...ex("db-rdl","Dumbbell Romanian deadlift","dumbbell",["Hamstrings","Glutes","Back"],8,12),searchAliases:["db rdl","dumbbell stiff leg deadlift"]},
 {...ex("single-leg-rdl","Single-leg dumbbell RDL","dumbbell",["Hamstrings","Glutes","Core"],8,12),searchAliases:["single leg romanian deadlift"]},
 {...ex("stiff-leg-deadlift","Stiff-leg barbell deadlift","barbell",["Hamstrings","Glutes","Back"],8,12),searchAliases:["sldl","straight leg deadlift"]},
 {...ex("good-morning","Barbell good morning","barbell",["Hamstrings","Glutes","Back"],8,12),searchAliases:["good mornings"]},
 {...ex("hip-thrust","Barbell hip thrust","barbell",["Glutes","Hamstrings"],8,12),searchAliases:["hip thrusts"]},
 {...ex("glute-bridge","Glute bridge","bodyweight",["Glutes","Hamstrings"],8,12),searchAliases:["bodyweight bridge"]},
 {...ex("barbell-calf-raise","Barbell standing calf raise","barbell",["Calves"],8,12),searchAliases:["standing calf raises"]},
 {...ex("incline-bench","Incline barbell bench press","barbell",["Chest","Shoulders","Triceps"],5,8),searchAliases:["incline bench","incline press"]},
 {...ex("close-grip-bench","Close-grip bench press","barbell",["Triceps","Chest","Shoulders"],6,10),searchAliases:["cgbp","close grip bench"]},
 {...ex("paused-bench","Paused bench press","barbell",["Chest","Triceps","Shoulders"],3,5),searchAliases:["pause bench"]},
 {...ex("floor-press","Barbell floor press","barbell",["Chest","Triceps"],6,10),searchAliases:["floor press"]},
 {...ex("db-floor-press","Dumbbell floor press","dumbbell",["Chest","Triceps"],8,12),searchAliases:["db floor press"]},
 {...ex("standing-press","Standing barbell overhead press","barbell",["Shoulders","Triceps","Core"],5,8),searchAliases:["ohp","military press","standing shoulder press"]},
 {...ex("db-arnold-press","Dumbbell Arnold press","dumbbell",["Shoulders","Triceps"],8,12),searchAliases:["arnold press"]},
 {...ex("db-incline-fly","Incline dumbbell fly","dumbbell",["Chest","Shoulders"],8,12),searchAliases:["incline fly"]},
 {...ex("db-pullover","Dumbbell pullover","dumbbell",["Back","Chest","Triceps"],10,15),searchAliases:["chest pullover","lat pullover","dumbbell pull over"],loadCount:1},
 {...ex("pendlay-row","Pendlay row","barbell",["Back","Biceps","Core"],8,12),searchAliases:["pendlay barbell row"]},
 {...ex("underhand-row","Underhand barbell row","barbell",["Back","Biceps"],8,12),searchAliases:["reverse grip row","yates row"]},
 {...ex("chest-supported-row","Chest-supported dumbbell row","dumbbell",["Back","Biceps"],8,12),searchAliases:["incline bench row","chest supported row"]},
 {...ex("inverted-row","Barbell inverted row","bodyweight",["Back","Biceps"],8,12),searchAliases:["australian pull up","bodyweight row"]},
 {...ex("neutral-pull-up","Neutral-grip pull-up","bodyweight",["Back","Biceps"],3,8),searchAliases:["parallel grip pull up"]},
 {...ex("db-shrug","Dumbbell shrug","dumbbell",["Back","Forearms"],8,12),searchAliases:["db shrugs"]},
 {...ex("barbell-shrug","Barbell shrug","barbell",["Back","Forearms"],8,12),searchAliases:["barbell shrugs"]},
 {...ex("db-hammer-curl","Dumbbell hammer curl","dumbbell",["Biceps","Forearms"],8,12),searchAliases:["hammer curls","neutral grip curl"]},
 {...ex("db-incline-curl","Incline dumbbell curl","dumbbell",["Biceps","Forearms"],8,12),searchAliases:["incline curls"]},
 {...ex("db-concentration-curl","Dumbbell concentration curl","dumbbell",["Biceps"],8,12),searchAliases:["concentration curls"]},
 {...ex("barbell-curl","Barbell curl","barbell",["Biceps","Forearms"],8,12),searchAliases:["straight bar curl","bicep curl"]},
 {...ex("reverse-curl","Barbell reverse curl","barbell",["Forearms","Biceps"],8,12),searchAliases:["reverse curls"]},
 {...ex("db-lying-triceps","Lying dumbbell triceps extension","dumbbell",["Triceps"],8,12),searchAliases:["dumbbell skull crusher","db skullcrusher","lying tricep extensions"]},
 {...ex("barbell-skullcrusher","Barbell skull crusher","barbell",["Triceps"],8,12),searchAliases:["skull crushers","lying barbell triceps extension","french press"]},
 {...ex("db-pjr-pullover","Dumbbell PJR pullover","dumbbell",["Triceps","Back"],10,15),searchAliases:["pjr pullover","tricep pullover","triceps pullover","tricep pullovers"],loadCount:1},
 {...ex("db-single-overhead-triceps","Two-hand overhead dumbbell triceps extension","dumbbell",["Triceps"],10,15),searchAliases:["single dumbbell overhead extension","two handed tricep extension"],loadCount:1},
 {...ex("db-kickback","Dumbbell triceps kickback","dumbbell",["Triceps"],8,12),searchAliases:["tricep kickbacks"]},
 {...ex("close-grip-push-up","Close-grip push-up","bodyweight",["Triceps","Chest"],8,12),searchAliases:["diamond push up"]},
 {...ex("hanging-knee-raise","Hanging knee raise","bodyweight",["Core"],8,15),searchAliases:["hanging knee raises"]},
 {...ex("hanging-leg-raise","Hanging leg raise","bodyweight",["Core"],5,12),searchAliases:["leg raises"]},
 {...ex("reverse-crunch","Reverse crunch","bodyweight",["Core"],10,15),searchAliases:["reverse crunches"]},
 {...ex("dead-bug","Dead bug","bodyweight",["Core"],6,10),searchAliases:["dead bugs"]},
];
export const catalog:Prescription[]=[...originalCatalog.map(e=>({...e,searchAliases:aliases[e.key]??[]})),...added].map(e=>({...e,name:titleCase(e.name)}));
export type ExerciseProfile={definition?:Prescription;aliases?:string[];equipment?:string;reference?:string};
export function libraryFrom(rows:RecordRow[],prescriptions:Prescription[]){const m=new Map(catalog.map(e=>[e.key,e]));for(const e of prescriptions)m.set(e.key,{...m.get(e.key),...e});for(const r of rows){const d=(r.setup as ExerciseProfile|undefined)?.definition;if(d&&d.key===r.exercise_key)m.set(d.key,{...m.get(d.key),...d});const existing=m.get(String(r.exercise_key)),p=r.setup as ExerciseProfile|undefined;if(existing&&p?.aliases?.length)m.set(existing.key,{...existing,searchAliases:[...new Set([...(existing.searchAliases??[]),...p.aliases])]})}return [...m.values()].map(e=>({...e,name:titleCase(e.name)})).sort((a,b)=>a.name.localeCompare(b.name))}
