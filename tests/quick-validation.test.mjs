import {test} from 'node:test';import assert from 'node:assert/strict';import {quickErrors,quickLoad} from '../src/quick-validation.mjs';
const ex={name:'Squat',mode:'barbell',sets:3,min:5,rest:180};
test('blank load and zero placeholder permit starting a workout',()=>{assert.equal(quickErrors('TEST',[ex]).length,0);assert.equal(quickErrors('TEST',[{...ex,startWeight:0}]).length,0);assert.equal(quickLoad({...ex,startWeight:0}),undefined)});
test('bodyweight and assistance accept explicit zero',()=>{assert.equal(quickLoad({...ex,mode:'bodyweight',startWeight:0}),'0');assert.equal(quickLoad({...ex,mode:'assisted',startWeight:0}),'0')});
test('invalid fields have explicit exercise-specific messages',()=>{assert.equal(quickErrors('TEST',[{...ex,sets:0,min:0,rest:-1,startWeight:-1}]).length,4);assert.equal(quickErrors('',[]).length,2)});
test('positive fractional loads remain supported',()=>{assert.equal(quickLoad({...ex,startWeight:62.5}),'62.5');assert.equal(quickErrors('TEST',[{...ex,startWeight:62.5}]).length,0)});
