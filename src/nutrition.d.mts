import type {RecordRow} from './storage';import type {Workout} from './programme';
export const categories:string[];export const muscleGroups:string[];export const sorenessLabels:string[];export const sleepLabels:string[];export const appetites:string[][];
export function shiftDay(day:string,n:number):string;
export type DaySummary={count:number;estimated:number;total:number|null;complete:boolean};
export function daySummary(meals:RecordRow[],day:string,record?:RecordRow):DaySummary;
export function weeklySummary(meals:RecordRow[],days:RecordRow[],end:string):{entries:(DaySummary&{date:string})[];loggedDays:number;completeDays:number;average:number|null};
export function mealSnapshot(f:RecordRow):{category:unknown;description:unknown;portion:unknown;protein_g:unknown};
export function recentWorkout(workouts:Workout[],day:string,now:number,today:string,assessedAt?:string|null):{id:string;label:string}|null;
