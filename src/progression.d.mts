import type {Prescription,ExerciseLog,Template,Workout} from './programme';
export function suggestLoad(ex:Prescription,previous?:ExerciseLog):string;
export function chooseNext(templates:Template[],completed:Workout[]):Template|null;
