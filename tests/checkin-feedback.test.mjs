import {test} from 'node:test';import assert from 'node:assert/strict';import {sameCheckin} from '../src/checkin-feedback.mjs';
const row={measured_on:'2026-12-01',sleep_hours:7,back_discomfort:0,energy:'normal',notes:'OK'};
const fields={day:'2026-12-01',sleep:'7.0',back:'0',energy:'normal',notes:'OK'};
test('same saved observations disable duplicate submission',()=>assert.equal(sameCheckin(row,fields),true));
test('each field change enables an update',()=>{for(const [key,value] of Object.entries({day:'2026-12-02',sleep:'6.5',back:'1',energy:'low',notes:'changed'}))assert.equal(sameCheckin(row,{...fields,[key]:value}),false)});
test('unrecorded and zero are distinct',()=>{assert.equal(sameCheckin(row,{...fields,back:''}),false);assert.equal(sameCheckin({...row,back_discomfort:null},{...fields,back:''}),true)});
test('a new day or missing record never looks saved',()=>{assert.equal(sameCheckin(undefined,fields),false);assert.equal(sameCheckin(row,{...fields,day:'2026-12-02'}),false)});
