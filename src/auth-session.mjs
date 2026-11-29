// Only the auth SDK can establish an authenticated session. A failed network
// request is not proof that a saved session has been revoked.
export function restoreOutcome(session,error){
 if(error){
  const status=Number(error.status);
  if(error.name==='AuthRetryableFetchError'||error.name==='AbortError'||error.name==='TypeError'||status===0||status===429||status>=500||error.code==='request_timeout')return {kind:'retry'};
  return {kind:'login',reason:'Your saved session could not be restored. Sign in again.'};
 }
 if(session?.user?.id)return {kind:'session',uid:session.user.id};
 return {kind:'login',reason:''};
}
