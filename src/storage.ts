import {createClient} from '@supabase/supabase-js';
export const supabase=createClient('https://qagfhgpbsjxikgjhxrdc.supabase.co','sb_publishable_ymximHZYZ6DsfCTl6b7DVA_TC5XNK2E');
export type Table='workouts'|'weigh_ins'|'measurements'|'programmes'|'exercise_notes'|'conditioning'|'prehab_logs'|'settings'|'recovery_checkins'|'issues'|'reference_items';
export type RecordRow={id:string;user_id:string;updated_at:string;[key:string]:unknown};
type Entry={key:string;table:Table;row:RecordRow;pending:boolean};
const db=new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open('jackie-v3',1);r.onupgradeneeded=()=>r.result.createObjectStore('records',{keyPath:'key'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
async function all():Promise<Entry[]>{const d=await db;return new Promise((resolve,reject)=>{const r=d.transaction('records').objectStore('records').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function put(e:Entry){const d=await db;await new Promise<void>((resolve,reject)=>{const tx=d.transaction('records','readwrite');tx.objectStore('records').put(e);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
export async function save(table:Table,row:RecordRow){await put({key:row.user_id+':'+table+':'+row.id,table,row,pending:true})}
export async function cached(user:string,table:Table){return (await all()).filter(e=>e.table===table&&e.row.user_id===user).map(e=>e.row)}
export async function pendingCount(user:string){return (await all()).filter(e=>e.pending&&e.row.user_id===user).length}
// Compare and write within one IndexedDB transaction so a new local edit
// cannot be lost when an earlier cloud request finishes.
async function conditionalPut(entry:Entry,accept:(current:Entry|undefined)=>boolean){
 const d=await db;await new Promise<void>((resolve,reject)=>{const tx=d.transaction('records','readwrite'),store=tx.objectStore('records'),get=store.get(entry.key);
 get.onsuccess=()=>{if(accept(get.result))store.put(entry)};
 tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
 });
}
let activeSync:Promise<void>|null=null;
export async function sync(user:string,tables:Table[]){while(activeSync)await activeSync;const job=performSync(user,tables);activeSync=job;try{await job}finally{if(activeSync===job)activeSync=null}}
async function performSync(user:string,tables:Table[]){const {data,error}=await supabase.auth.getSession();if(error||data.session?.user.id!==user)throw Error('Sign in to sync');
 for(const e of (await all()).filter(e=>e.pending&&e.row.user_id===user)){const {error}=await supabase.from(e.table).upsert(e.row);if(error)throw error;await conditionalPut({...e,pending:false},current=>!!current&&current.row.updated_at===e.row.updated_at&&JSON.stringify(current.row)===JSON.stringify(e.row))}
 for(const table of tables){let from=0;while(true){const {data,error}=await supabase.from(table).select('*').eq('user_id',user).order('id').range(from,from+499);if(error)throw error;for(const row of data as RecordRow[]){const key=user+':'+table+':'+row.id;await conditionalPut({key,table,row,pending:false},local=>!local?.pending&&(!local||local.row.updated_at<=row.updated_at))}if(data.length<500)break;from+=500}}
 }
