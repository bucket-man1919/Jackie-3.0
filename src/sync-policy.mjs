// A pending local edit is based on the last cloud revision observed on this device.
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().filter(k=>x[k]!==undefined).map(k=>[k,canonical(x[k])])):x;
export const equal=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const instant=(a,b)=>typeof a==='string'&&typeof b==='string'&&Number.isFinite(Date.parse(a))&&Date.parse(a)===Date.parse(b);
export function samePayload(local,remote){
 if(!remote)return false;
 return Object.keys(local).filter(k=>local[k]!==undefined).every(k=>['updated_at','created_at','started_at','finished_at','deleted_at','completed_at','assessed_at'].includes(k)&&instant(local[k],remote[k])||equal(local[k],remote[k]));
}
export function localEdit(current,entry,revision){
 return {...entry,pending:true,revision,base:current?.pending?current.base:current?.row.updated_at??null};
}
export function pushDecision(entry,remote){
 if(remote&&samePayload(entry.row,remote))return 'ack';
 if(!remote)return entry.base==null?'insert':'conflict';
 if(typeof entry.base==='string'&&instant(entry.base,remote.updated_at))return 'update';
 return 'conflict';
}
export function acknowledge(current,sent,remote){
 if(!current||!current.pending)return current;
 if(current.revision===sent.revision&&equal(current.row,sent.row))return {...sent,row:remote,pending:false,base:remote.updated_at,issue:undefined};
 // A newer local edit made while this upload was in flight is still pending.
 if(current.base===sent.base)return {...current,base:remote.updated_at,issue:undefined};
 return current;
}
export function acceptPull(local,remote){
 return !local?.pending&&(!local||Date.parse(local.row.updated_at)<=Date.parse(remote.updated_at));
}
