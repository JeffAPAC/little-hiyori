const SITE = 'https://kidlabtw.com'
const topics = ['親子出遊','補助與入學','育兒用品','功能建議','資料更正','其他']
const stages = ['已收到','規劃中','製作中','已完成']
const visible = "status IN ('已收到','規劃中','製作中','已完成')"
const uuid = s => typeof s==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s)
const valid = (s,min,max) => typeof s==='string' && s.trim().length>=min && s.length<=max && !/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u202a-\u202e\u2066-\u2069]/.test(s)
const sensitive = s => /@|https?:|www\.|(?:\d[\s().-]*){8}|[a-z][12]\d{8}/i.test(s.normalize('NFKC'))

async function hash(value) {
  const result = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
  return Array.from(new Uint8Array(result), b=>b.toString(16).padStart(2,'0')).join('')
}

export default {
 async fetch(request,env) {
  const url = new URL(request.url), path = url.pathname
  const origin = request.headers.get('Origin')
  const headers = {
   'Access-Control-Allow-Origin':SITE, 'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
   'Access-Control-Allow-Headers':'Content-Type, Authorization', 'Cache-Control':'no-store',
   'X-Content-Type-Options':'nosniff', 'X-Robots-Tag':'noindex', 'Vary':'Origin'
  }
  const send=(data,status=200)=>Response.json(data,{status,headers})
  const fail=(error,status=400)=>send({error},status)
  if(origin && origin!==SITE)return fail('來源不符',403)
  if(request.method==='OPTIONS')return new Response(null,{headers,status:204})
  const sql=(s,...args)=>args.length?env.DB.prepare(s).bind(...args):env.DB.prepare(s)
  try {
   const admin=path==='/admin'
   const list='SELECT id,topic,body,status,reply,created,revision,(SELECT count(*) FROM votes WHERE wish=wishes.id) AS votes FROM wishes'
   if(path==='/' && request.method==='GET'){
    const before=Number(url.searchParams.get('before')||Number.MAX_SAFE_INTEGER)
    if(!Number.isSafeInteger(before)||before<1)return fail('頁碼不符')
    const {results}=await sql(list+' WHERE '+visible+' AND id<? ORDER BY id DESC LIMIT 51',before).all()
    return send({items:results.slice(0,50),more:results.length>50})
   }
   if(request.method!=='POST'||origin!==SITE||!/^application\/json\b/i.test(request.headers.get('content-type')||''))return fail('請從小日和送出',403)
   if(!request.headers.get('content-length')||Number(request.headers.get('content-length'))>6500)return fail('請縮短內容',413)
   const data=await request.json().catch(()=>null)
   if(!data||typeof data!=='object')return fail('格式不符')
   const {id,topic,body,token,status,reply,revision}=data
   const config=await sql('SELECT * FROM config WHERE id=1').first()
   const ip=request.headers.get('CF-Connecting-IP')||'unknown'
   async function limit(action,max,seconds) {
    const now=Math.floor(Date.now()/1000),bucket=Math.floor(now/seconds)
    const key=await hash([config.salt,action,bucket,ip].join(':'))
    const [,r]=await env.DB.batch([
      sql('DELETE FROM quota WHERE key IN (SELECT key FROM quota WHERE expires<=? LIMIT 50)',now),
      sql('INSERT INTO quota VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET n=n+1 WHERE n<? RETURNING n',key,(bucket+1)*seconds,max)
    ])
    return !!r.results.length
   }
   const busy=()=>fail('操作較頻繁，請稍後再試。',429)
   if(admin){
    const auth=request.headers.get('Authorization')||''
    if(!/^Bearer [a-f0-9]{64}$/i.test(auth))return fail('請輸入管理碼',401)
    const record=await sql('SELECT admin_code FROM admin_access WHERE id=1').first()
    if(!record || await hash(auth.slice(7).toUpperCase())!==await hash(record.admin_code)){
     if(!await limit('login',10,600))return busy()
     return fail('管理碼不正確',401)
    }
    if(data.action==='list'){
     const before=data.before??Number.MAX_SAFE_INTEGER
     if(!Number.isSafeInteger(before)||before<1)return fail('頁碼不符')
     const {results}=await sql(list+' WHERE id<? ORDER BY id DESC LIMIT 51',before).all()
     return send({items:results.slice(0,50),more:results.length>50})
    }
    if(data.action!=='save'||!Number.isSafeInteger(id)||!Number.isSafeInteger(revision)||
     ![...stages,'已隱藏','待審核'].includes(status)||!valid(reply,0,600))return fail('請確認狀態及回覆字數。')
    const updated=await sql('UPDATE wishes SET reply=?,status=?,revision=revision+1 WHERE id=? AND revision=? RETURNING id',
     reply.trim(),status,id,revision).first()
    return updated?send({id}):fail('這則願望已更新，請先複製文字，再重新載入。',409)
   }
   if(!uuid(token))return fail('請重新整理後再試')
   if(path==='/wish'){
    if(!topics.includes(topic)||!valid(body,4,240)||data.website||sensitive(body))return fail('請寫 4～240 字，不含聯絡方式、長串數字或網址。')
    if(!await limit('wish',5,3600))return busy()
    const key=await hash(token)
    await sql('INSERT OR IGNORE INTO wishes(topic,body,request_id) VALUES(?,?,?)',topic,body.trim(),key).run()
    const row=await sql('SELECT id FROM wishes WHERE request_id=?',key).first()
    return send({id:row.id},201)
   }
   if(path==='/vote' && Number.isSafeInteger(id) && typeof data.on==='boolean'){
    if(!await limit('vote',40,600))return busy()
    const key=await hash(config.salt+':'+id+':'+token)
    const [,r]=await env.DB.batch([
     data.on?sql('INSERT OR IGNORE INTO votes(wish,voter) SELECT id,? FROM wishes WHERE id=? AND '+visible,key,id):
      sql('DELETE FROM votes WHERE wish=? AND voter=?',id,key),
     sql('SELECT (SELECT count(*) FROM votes WHERE wish=?) AS votes FROM wishes WHERE id=? AND '+visible,id,id)
    ])
    return r.results.length?send(r.results[0]):fail('這則願望目前未公開',404)
   }
   return fail('找不到這個功能',404)
  }catch{return fail('暫時無法連線，請稍後重試。',503)}
 }
}
