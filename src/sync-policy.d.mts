import type {RecordRow,Table} from './storage';
export type SyncEntry={key:string;table:Table;row:RecordRow;pending:boolean;revision?:string;base?:string|null;issue?:string};
export function equal(a:unknown,b:unknown):boolean;
export function samePayload(local:RecordRow,remote:RecordRow|null):boolean;
export function localEdit(current:SyncEntry|undefined,entry:SyncEntry,revision:string):SyncEntry;
export function pushDecision(entry:SyncEntry,remote:RecordRow|null):'ack'|'insert'|'update'|'conflict';
export function acknowledge(current:SyncEntry|undefined,sent:SyncEntry,remote:RecordRow):SyncEntry|undefined;
export function acceptPull(local:SyncEntry|undefined,remote:RecordRow):boolean;