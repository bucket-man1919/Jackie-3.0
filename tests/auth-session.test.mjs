import {test} from 'node:test';import assert from 'node:assert/strict';import {restoreOutcome} from '../src/auth-session.mjs';
test('existing authenticated session restores without a password',()=>{assert.equal(restoreOutcome({user:{id:'owner'}},null).uid,'owner')});
test('network failures and server errors are retryable',()=>{for(const error of [{name:'AuthRetryableFetchError'},{status:503},{name:'TypeError'},{status:429},{name:'AbortError'}])assert.equal(restoreOutcome(null,error).kind,'retry')});
test('no saved session requires authentication',()=>{assert.equal(restoreOutcome(null,null).kind,'login')});
test('revoked or invalid refresh token does not bypass authentication',()=>{assert.equal(restoreOutcome(null,{status:400,code:'refresh_token_not_found'}).kind,'login')});
