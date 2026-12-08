'use strict';
const {DatabaseSync}=require('node:sqlite');
const {randomUUID,randomBytes,createHash}=require('node:crypto');
const hash=x=>createHash('sha256').update(x).digest('hex');
const fail=code=>{const e=new Error(code);e.code=code;throw e;};
const channels=new Set(['daily','yunqi','season','month','term','hou','festival','plan']);
function openContentLab(filename=':memory:',clock=Date.now){
 const db=new DatabaseSync(filename);db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000;');
 const get=(s,...p)=>db.prepare(s).get(...p),all=(s,...p)=>db.prepare(s).all(...p),run=(s,...p)=>db.prepare(s).run(...p);
 function tx(f){db.exec('BEGIN IMMEDIATE');try{const x=f();db.exec('COMMIT');return x;}catch(e){db.exec('ROLLBACK');throw e;}}
 try{tx(()=>{const v=get('PRAGMA user_version').user_version;if(v===0){db.exec(require('node:fs').readFileSync(require('node:path').join(__dirname,'../database/content/001-content.sql'),'utf8'));}else if(v!==1)fail('SCHEMA_VERSION');});}catch(e){db.close();throw e;}
 function fixtureSession(actor,role){if(typeof actor!=='string'||!/^[A-Za-z0-9_-]{1,80}$/.test(actor)||!['editor','reviewer','publisher'].includes(role))fail('BAD_INPUT');return tx(()=>{const existing=get('SELECT role FROM content_actors WHERE id=?',actor);if(existing&&existing.role!==role)fail('FORBIDDEN');if(!existing)run('INSERT INTO content_actors VALUES(?,?)',actor,role);const token=randomBytes(32).toString('hex');run('INSERT INTO content_sessions VALUES(?,?,?)',hash(token),actor,clock()+3600000);return token;});}
 function auth(token,roles){if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))fail('UNAUTHENTICATED');const a=get('SELECT a.id,a.role FROM content_sessions s JOIN content_actors a ON s.actor_id=a.id WHERE s.token_hash=? AND s.expires_at>?',hash(token),clock());if(!a)fail('UNAUTHENTICATED');if(!roles.includes(a.role))fail('FORBIDDEN');return a.id;}
 function exact(o,keys){if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).length!==keys.length||keys.some(k=>!Object.hasOwn(o,k)))fail('BAD_INPUT');}
 function str(x,max){return typeof x==='string'&&x.trim().length>0&&x.length<=max;}
 function log(id,actor,action){run('INSERT INTO content_audit(content_id,actor_id,action,at) VALUES(?,?,?,?)',id,actor,action,clock());}
 function row(id){if(!str(id,80))fail('BAD_INPUT');const r=get('SELECT * FROM content_items WHERE id=?',id);if(!r)fail('NOT_FOUND');return r;}
 function draft(token,input){exact(input,['channel','eventKey','title','body','source','kind']);if(!channels.has(input.channel)||!str(input.eventKey,100)||!str(input.title,120)||!str(input.body,8000)||!str(input.source,500)||!['traditional','modern'].includes(input.kind))fail('BAD_INPUT');return tx(()=>{const actor=auth(token,['editor']),id=randomUUID();run("INSERT INTO content_items(id,channel,event_key,title,body,source,kind,status,author_id,created_at) VALUES(?,?,?,?,?,?,?,'DRAFT',?,?)",id,input.channel,input.eventKey,input.title,input.body,input.source,input.kind,actor,clock());log(id,actor,'DRAFT');return row(id);});}
 function review(token,input){exact(input,['id','decision','note']);if(!['APPROVED','REJECTED'].includes(input.decision)||!str(input.note,1000))fail('BAD_INPUT');return tx(()=>{const actor=auth(token,['reviewer']),r=row(input.id);if(r.author_id===actor)fail('FORBIDDEN');if(r.status!=='DRAFT')fail('INVALID_STATE');run('UPDATE content_items SET status=?,reviewer_id=?,review_note=? WHERE id=?',input.decision,actor,input.note,r.id);log(r.id,actor,input.decision);return row(r.id);});}
 function publish(token,input){exact(input,['id']);return tx(()=>{const actor=auth(token,['publisher']),r=row(input.id);if(r.status!=='APPROVED'||!r.reviewer_id)fail('INVALID_STATE');if(actor===r.author_id||actor===r.reviewer_id)fail('FORBIDDEN');run("UPDATE content_items SET status='PUBLISHED_LOCAL',publisher_id=? WHERE id=?",actor,r.id);log(r.id,actor,'PUBLISHED_LOCAL');return row(r.id);});}
 function list(token){auth(token,['editor','reviewer','publisher']);return all('SELECT * FROM content_items ORDER BY created_at DESC,id LIMIT 100');}
 // Local publication is a workflow simulation, never a medical approval or public feed.
 return Object.freeze({fixtureSession,draft,review,publish,list,publicFeed:()=>[],close:()=>db.close()});
}
module.exports={openContentLab};