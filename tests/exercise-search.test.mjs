import {test} from 'node:test';import assert from 'node:assert/strict';import {titleCase,matchesExercise,duplicateExercise} from '../src/exercise-search.mjs';
const row={key:'row',name:'Barbell Row',searchAliases:['bent over row'],muscles:['Back'],mode:'barbell'};
const rdl={key:'rdl',name:'Romanian Deadlift',searchAliases:['RDL']};
test('search uses aliases, case, punctuation and multiple words',()=>{assert.ok(matchesExercise(row,'BENT-OVER ROW'));assert.ok(matchesExercise(row,'barbell back'));assert.ok(matchesExercise(rdl,'rdl'));assert.equal(matchesExercise(row,'hammer curl'),false)});
test('duplicates match existing names and aliases without rejecting same ID',()=>{assert.equal(duplicateExercise({key:'new',name:'Bent-Over Rows'},[row])?.key,'row');assert.equal(duplicateExercise(row,[row]),undefined)});
test('exercise titles capitalize each word and preserve acronyms',()=>{assert.equal(titleCase('seated dumbbell curls'),'Seated Dumbbell Curls');assert.equal(titleCase('single-leg rdl'),'Single-Leg RDL')});
