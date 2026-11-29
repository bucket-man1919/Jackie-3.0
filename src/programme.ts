export type Mode='barbell'|'dumbbell'|'bodyweight'|'assisted';
export type Progression='manual'|'linear'|'double'|'rpe';
export type SetTarget={role:'straight'|'top'|'backoff'|'drop'|'amrap';min:number;max:number;percent?:number};
export type Prescription={key:string;name:string;sets:number;min:number;max:number;mode:Mode;rest:number;notes:string;progression?:Progression;increment?:number;targetRpe?:number;startWeight?:number;muscles?:string[];searchAliases?:string[];loadCount?:1|2;setPlan?:SetTarget[];trainingMax?:number;supersetNext?:string};
export type Template={key:string;title:string;exercises:Prescription[]};
const e=(key:string,name:string,sets:number,min:number,max=min,mode:Mode='barbell',rest=180,notes=''):Prescription=>({key,name,sets,min,max,mode,rest,notes});
const squat=e('squat','Low-bar squat',3,5),pull=e('assisted-pull-up','Assisted pull-ups',3,5,8,'assisted',120,'Record assistance method; stay short of failure.');
export const templates:Template[]=[{key:'default-a',title:'Workout A',exercises:[squat,e('bench','Barbell bench press',3,5),e('deadlift','Conventional deadlift',1,5),pull]},{key:'default-b',title:'Workout B',exercises:[squat,e('press','Seated barbell shoulder press',3,5,5,'barbell',180,'Check overhead clearance; substitute seated dumbbell press if needed.'),e('row','Barbell row',3,8,8,'barbell',120),pull]}];
export type SetLog={weight:string;reps:string;done:boolean;rpe:string;kind:'work'|'warmup';target?:SetTarget;restSeconds?:number};
export type ExerciseLog=Prescription & {templateKey?:string;programmeVersion?:number;blockName?:string;reducedBlock?:boolean;warmupBasis?:number;skipped?:boolean;logs:SetLog[];effort:string;sessionNotes:string;setup:string};
export type Workout={id:string;user_id:string;title:string;performed_on:string;status:'draft'|'completed'|'abandoned';exercises:ExerciseLog[];notes:string;started_at:string;finished_at?:string;updated_at:string};
export function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
