import worker from './worker.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
const DB={
 prepare(q){
  const s=db.prepare(q)
  let args=[]
  return {bind(...a){args=a;return this},all(){return {results:s.all(...args)}},first(){return s.get(...args)},run(){return s.run(...args)}}
 },
 batch(stmts){return stmts.map(s=>s.all())}
}
async function call(path,data,expected=200,origin='https://kidlabtw.com',auth){
 const body=JSON.stringify(data),headers={Origin:origin,'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(body||''))}
 if(auth)headers.Authorization='Bearer '+auth
 const req=new Request('https://example.org'+path,{method:data?'POST':'GET',headers,body})
 const res=await worker.fetch(req,{DB})
 const json=await res.json()
 assert.equal(res.status,expected,JSON.stringify(json))
 return json
}
const token=crypto.randomUUID(), form={token,topic:'親子出遊',body:'希望增加室內活動'}
await call('/wish',form,403,'https://example.org')
for(const body of ['短文','☎ 0900-000-000','test@example.org','https://example.org','０９００００００００','a'.repeat(241)])await call('/wish',{...form,body},400)
const {id}=await call('/wish',{...form,status:'已完成',reply:'不能冒用'},201)
assert.equal((await call('/wish',form,201)).id,id)
assert.equal((await call('/')).items.length,0)
await call('/vote',{id,on:true,token},404)
db.prepare('UPDATE wishes SET reply=?,status=? WHERE id=?').run('謝謝，已排入','規劃中',id)
const post=(await call('/')).items[0]
assert.equal(post.reply,'謝謝，已排入')
assert.equal(post.request_id,undefined)
for(const [on,count] of [[true,1],[true,1],[false,0],[false,0]])assert.equal((await call('/vote',{id,on,token})).votes,count)
db.prepare('UPDATE wishes SET status=? WHERE id=?').run('已隱藏',id)
assert.equal((await call('/')).items.length,0)
for(let i=0;i<3;i++)await call('/wish',{...form,token:crypto.randomUUID()},201)
await call('/wish',form,429)
console.log('OK origin, validation, privacy, moderation, retry, reply, vote, hide and quota')
const key=db.prepare('SELECT admin_code FROM admin_access').get().admin_code
const admin=(json,code=200,auth=key)=>call('/admin',json,code,'https://kidlabtw.com',auth)
await admin({action:'list'},401,'0'.repeat(64))
const first=(await admin({action:'list'})).items[0]
assert.equal(first.status,'待審核')
const edit={action:'save',id:first.id,revision:0,status:'製作中',reply:'已經在整理了'}
await admin(edit)
await admin(edit,409)
assert.equal((await call('/')).items[0].reply,edit.reply)
await admin({...edit,revision:1,status:'已隱藏'})
assert.equal((await call('/')).items.length,0)
console.log('OK admin access, publish, stale edit conflict and unpublish')
