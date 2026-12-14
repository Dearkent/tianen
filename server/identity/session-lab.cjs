'use strict';
// 实验身份授权：内存存储，不是正式登录服务。
// issue 仅允许可信、已完成认证的服务端调用，不接收客户端自报身份。
const {randomBytes,createHash}=require('node:crypto');
const validId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(v);
const fail=code=>{throw Object.assign(new Error(code),{code});};
const digest=token=>createHash('sha256').update(token).digest('hex');
function createSessionAuthority({platformId,now=Date.now,ttlMs=3600000}={}){
 if(!validId(platformId)||typeof now!=='function'||!Number.isSafeInteger(ttlMs)||ttlMs<1||ttlMs>86400000)fail('BAD_AUTHORITY');
 const sessions=new Map(), accounts=new Map(), memberships=new Map();
 const clock=()=>{const t=now();if(!Number.isSafeInteger(t)||t<0)fail('BAD_CLOCK');return t;};
 function setAccount(userId,active){
  if(!validId(userId)||typeof active!=='boolean')fail('BAD_ACCOUNT');
  accounts.set(userId,active);
  if(!active){for(const [key,s] of sessions)if(s.userId===userId)sessions.delete(key);}
 }
 function setMembership({userId,tenantId,permissions,active}={}){
  if(!validId(userId)||!validId(tenantId)||!Array.isArray(permissions)||permissions.length>100||!permissions.every(validId)||typeof active!=='boolean')fail('BAD_MEMBERSHIP');
  if(!accounts.has(userId))fail('UNKNOWN_ACCOUNT');
  memberships.set(userId+':'+tenantId,{active,permissions:[...new Set(permissions)]});
 }
 function issue(userId){
  if(!validId(userId)||accounts.get(userId)!==true)fail('ACCESS_DENIED');
  const expiresAt=clock()+ttlMs;
  if(!Number.isSafeInteger(expiresAt))fail('BAD_CLOCK');
  const token=randomBytes(32).toString('hex');
  sessions.set(digest(token),{userId,expiresAt});
  return Object.freeze({sessionId:token,expiresAt});
 }
 const tokenKey=t=>typeof t==='string'&&/^[a-f0-9]{64}$/.test(t)?digest(t):null;
 function revoke(sessionId){const key=tokenKey(sessionId);return key!==null&&sessions.delete(key);}
 function readGrant({sessionId,tenantId}={}){
  const key=tokenKey(sessionId);
  if(!key||!validId(tenantId))return null;
  const s=sessions.get(key);
  if(!s)return null;
  if(clock()>=s.expiresAt||accounts.get(s.userId)!==true){sessions.delete(key);return null;}
  const m=memberships.get(s.userId+':'+tenantId);
  if(!m||!m.active)return null;
  return Object.freeze({platformId,userId:s.userId,tenantId,active:true,permissions:Object.freeze([...m.permissions])});
 }
 function purgeExpired(){const t=clock();let count=0;for(const [k,s] of sessions)if(t>=s.expiresAt){sessions.delete(k);count++;}return count;}
 return Object.freeze({setAccount,setMembership,issue,revoke,readGrant,purgeExpired});
}
module.exports={createSessionAuthority};
