import {createClient} from '@supabase/supabase-js';
export const supabase=createClient('https://qagfhgpbsjxikgjhxrdc.supabase.co','sb_publishable_ymximHZYZ6DsfCTl6b7DVA_TC5XNK2E',{auth:{persistSession:true,autoRefreshToken:true}});
export type Table='workouts'|'weigh_ins'|'measurements'|'programmes'|'exercise_notes'|'conditioning'|'prehab_logs'|'settings'|'recovery_checkins'|'issues'|'reference_items'|'nutrition_meals'|'meal_favourites'|'nutrition_days';
export type RecordRow={id:string;user_id:string;updated_at:string;[key:string]:unknown};
import {localEdit,pushDecision,acknowledge,acceptPull,equal,type SyncEntry as Entry} from './sync-policy.mjs';
const db=new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open('jackie-v3',1);r.onupgradeneeded=()=>r.result.createObjectStore('records',{keyPath:'key'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function all():Promise<Entry[]>{const d=await db;return new Promise((resolve,reject)=>{const r=d.transaction('records').objectStore('records').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function mutate(key:string,fn:(current:Entry|undefined)=>Entry|undefined){const d=await db;await new Promise<void>((resolve,reject)=>{const tx=d.transaction('records','readwrite'),store=tx.objectStore('records'),get=store.get(key);get.onsuccess=()=>{try{const next=fn(get.result);if(next)store.put(next)}catch(e){tx.abort();reject(e)}};tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error??Error('Local transaction aborted'))})}
// Only remove a previously synced cache entry after a complete successful cloud pull.
async function removeMissing(previous:Entry,user:string){
 const result=await supabase.from(previous.table).select('id').eq('id',previous.row.id).eq('user_id',user).maybeSingle();
 if(result.error)throw result.error;if(result.data)return;
 const d=await db;await new Promise<void>((resolve,reject)=>{const tx=d.transaction('records','readwrite'),store=tx.objectStore('records'),get=store.get(previous.key);get.onsuccess=()=>{const current=get.result as Entry|undefined;if(current&&!current.pending&&equal(current.row,previous.row))store.delete(previous.key)};tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error??Error('Local reconciliation aborted'))});
}
export async function save(table:Table,row:RecordRow){const key=row.user_id+':'+table+':'+row.id;const revision=crypto.randomUUID();await mutate(key,current=>localEdit(current,{key,table,row,pending:true},revision))}
export async function cached(user:string,table:Table){return (await all()).filter(e=>e.table===table&&e.row.user_id===user).map(e=>e.row)}
export async function pendingCount(user:string){return (await all()).filter(e=>e.pending&&e.row.user_id===user).length}
export async function syncIssues(user:string){return (await all()).filter(e=>e.pending&&e.issue&&e.row.user_id===user).map(e=>({table:e.table,id:e.row.id,message:e.issue??''}))}
export async function snapshot(user:string,tables:Table[]){const entries=(await all()).filter(e=>e.row.user_id===user);return {data:Object.fromEntries(tables.map(t=>[t,entries.filter(e=>e.table===t).map(e=>e.row)])) as Record<Table,RecordRow[]>,pending:entries.filter(e=>e.pending).length,issues:entries.filter(e=>e.issue).map(e=>({table:e.table,id:e.row.id,message:e.issue}))}}
let activeSync:Promise<void>|null=null;
export async function sync(user:string,tables:Table[]){while(activeSync){try{await activeSync}catch{}}const job=performSync(user,tables);activeSync=job;try{await job}finally{if(activeSync===job)activeSync=null}}
async function performSync(user:string,tables:Table[]){
 if(!navigator.onLine)throw Error('Offline — changes remain on this device');
 const {data,error}=await supabase.auth.getSession();if(error||data.session?.user.id!==user)throw Error('Sign in to sync');
 const errors:string[]=[];
 for(const e of (await all()).filter(e=>e.pending&&e.row.user_id===user)){
  try{
   const remoteQuery=await supabase.from(e.table).select('*').eq('id',e.row.id).eq('user_id',user).maybeSingle();
   if(remoteQuery.error)throw remoteQuery.error;
   const remote=remoteQuery.data as RecordRow|null,decision=pushDecision(e,remote);let confirmed=remote;
   if(decision==='conflict')throw Error('Cloud record changed or was removed. Local copy retained; export a backup before resolving.');
   if(decision==='insert'){
    const result=await supabase.from(e.table).insert(e.row).select('*').single();if(result.error)throw result.error;confirmed=result.data as RecordRow;
   }else if(decision==='update'){
    const result=await supabase.from(e.table).update(e.row).eq('id',e.row.id).eq('user_id',user).eq('updated_at',remote!.updated_at).select('*').maybeSingle();
    if(result.error)throw result.error;if(!result.data)throw Error('Cloud record changed during sync. Local copy retained.');confirmed=result.data as RecordRow;
   }
   if(!confirmed)throw Error('Cloud write not confirmed');
   await mutate(e.key,current=>acknowledge(current,e,confirmed!));
  }catch(err){
   const message=typeof err==='object'&&err&&'message' in err?String(err.message):String(err);errors.push(e.table+': '+message);
   await mutate(e.key,current=>current?.pending&&current.revision===e.revision&&equal(current.row,e.row)?{...current,issue:message}:current);
  }
 }
 for(const table of tables){const before=(await all()).filter(e=>e.table===table&&e.row.user_id===user&&!e.pending);const seen=new Set<string>();let from=0;while(true){const {data,error}=await supabase.from(table).select('*').eq('user_id',user).order('id').range(from,from+499);if(error)throw error;for(const row of data as RecordRow[]){const key=user+':'+table+':'+row.id;seen.add(key);await mutate(key,local=>acceptPull(local,row)?{key,table,row,pending:false,base:row.updated_at}:local)}if(data.length<500)break;from+=500}for(const entry of before){if(!seen.has(entry.key))await removeMissing(entry,user)}}
 if(errors.length)throw Error(errors.length+' record(s) need sync attention. Other records were processed. '+errors[0]);
}
