import {test} from 'node:test';import assert from 'node:assert/strict';import {parseBackup,previewRestore} from '../src/backup.mjs';
const uid='aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',row={id:'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',user_id:uid,updated_at:'2026-11-28T10:00:00Z',measured_on:'2026-11-28',weight_lb:225};
const file=(data)=>JSON.stringify({version:1,data});
test('valid older backup accepts omitted tables',()=>{const d=parseBackup(file({weigh_ins:[row]}),uid);assert.equal(d.weigh_ins.length,1);assert.equal(d.issues.length,0)});
test('rejects foreign ownership, invalid data and unsupported tables',()=>{assert.throws(()=>parseBackup(file({weigh_ins:[{...row,user_id:'other'}]}),uid));assert.throws(()=>parseBackup(file({weigh_ins:[{...row,weight_lb:-1}]}),uid));assert.throws(()=>parseBackup(file({secrets:[]}),uid));});
test('restore never replaces existing IDs even with newer backup',()=>{const d=parseBackup(file({weigh_ins:[row]}),uid);assert.equal(previewRestore(d,{weigh_ins:[{...row,weight_lb:200}]}).weigh_ins.skipped,1)});
test('unique settings conflict skipped even if IDs differ',()=>{const p=previewRestore({settings:[{id:'one'}]},{settings:[{id:'two'}]});assert.equal(p.settings.missing.length,0);assert.equal(p.settings.skipped,1)});

test('private reference metadata round-trips and rejects wrong attachment path',()=>{const r={...row,title:'Example',category:'Rehab',author:'',notes:'',link:'',archived:false,file_name:'example.pdf',file_path:uid+'/'+row.id+'.pdf'};assert.equal(parseBackup(file({reference_items:[r]}),uid).reference_items.length,1);assert.throws(()=>parseBackup(file({reference_items:[{...r,file_path:'other/file.pdf'}]}),uid));});
