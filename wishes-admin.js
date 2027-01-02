const $=s=>document.querySelector(s)
const api='https://kidlab-wishes.kernelvu.workers.dev'
async function call(path,data,auth){
 const headers=data?{'Content-Type':'application/json'}:{}
 if(auth)headers.Authorization='Bearer '+auth
 const r=await fetch(api+path,{method:data?'POST':'GET',headers,body:JSON.stringify(data),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
 const result=await r.json()
 if(!r.ok)throw Error(result.error||'連線失敗')
 return result
}
function element(tag,text,cls){
 const node=document.createElement(tag)
 if(cls)node.className=cls
 if(text!==undefined)node.textContent=text
 return node
}
function button(text,fn,cls){
 const b=element('button',text,cls)
 b.type='button'
 b.onclick=fn
 return b
}
let auth='',items=[],epoch=0
const login=$('#login'),queue=$('#queue'),notice=$('#notice'),scope=$('#scope'),feed=$('#feed')
const states=['待審核','已收到','規劃中','製作中','已完成','已隱藏']
const visible=s=>states.slice(1,5).includes(s)
const dirty=()=>!!feed.querySelector('[data-dirty]')
function logout(){
 epoch++
 auth=''
 items=[]
 feed.replaceChildren()
 login.reset()
 login.hidden=false
 queue.hidden=true
 $('#search').value=''
 scope.selectedIndex=0
 notice.textContent=''
}
function review(item){
 const a=element('article')
 const date=new Date(item.created*1000).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'})
 a.append(element('b','#'+item.id+'　'+item.topic+' · '+item.status+' · '+item.votes+' 票'),
  element('div',date,'muted'),element('p',item.body,'body'))
 const f=element('form'),select=element('select'),reply=element('textarea')
 for(const s of states)select.add(new Option(s+(visible(s)?'（公開）':'（不公開）'),s))
 select.value=item.status
 reply.rows=3
 reply.maxLength=600
 reply.value=item.reply
 reply.placeholder='例如，這個地區已經加入查詢，謝謝你的建議！'
 const label=element('label','處理狀態'),label2=element('label','小日和回覆（最多 600 字）')
 label.htmlFor=select.id='stage'+item.id
 label2.htmlFor=reply.id='reply'+item.id
 const save=element('button','','primary'),error=element('p','','error')
 error.setAttribute('role','alert')
 const update=()=>{save.textContent=visible(select.value)?'公開留言與回覆':'儲存為'+select.value+'（不公開）'}
 update()
 f.oninput=()=>{a.dataset.dirty='1';update()}
 select.onchange=update
 f.append(label,select,label2,reply,error,save)
 a.append(f)
 f.onsubmit=async e=>{
  e.preventDefault()
  const current=epoch,status=select.value,body=reply.value.trim()
  if(visible(status)&&!visible(item.status)&&!confirm('已確認這則留言和回覆都不含個資，可以公開？'))return
  save.disabled=reply.disabled=select.disabled=true
  try{
   await call('/admin',{action:'save',id:item.id,revision:item.revision,status,reply:body},auth)
   if(current!==epoch)return
   Object.assign(item,{status,reply:body,revision:item.revision+1})
   notice.textContent='已儲存 #'+item.id+' · '+status+(visible(status)?'，已公開。':'，未公開。')
   if(matches(item))a.replaceWith(review(item));else a.remove()
   count()
  }catch(err){error.textContent=err.name==='Error'?err.message:'請確認網路後重試。'}
  finally{save.disabled=reply.disabled=select.disabled=false}
 }
 return a
}
function matches(i){
 const q=$('#search').value.trim().toLowerCase()
 return (scope.value==='全部'||scope.value===i.status||(scope.value==='已公開'&&visible(i.status)))&&
  [i.body,i.reply,i.topic,'#'+i.id].join(' ').toLowerCase().includes(q)
}
function count(){
 $('#total').textContent='待審核 '+items.filter(i=>i.status==='待審核').length+' 則'
 if(!feed.children.length)feed.append(element('p','這裡目前沒有留言。','empty'))
}
function render(){
 feed.replaceChildren(...items.filter(matches).map(review))
 count()
}
async function load(){
 const current=++epoch
 const rows=[]
 notice.textContent='讀取中…'
 try{
  let before
  do{
   const result=await call('/admin',{action:'list',before},auth)
   if(current!==epoch)return
   rows.push(...result.items)
   before=result.more?result.items.at(-1).id:null
  }while(before)
  items=rows
  login.hidden=true
  queue.hidden=false
  notice.textContent=''
  render()
 }catch(err){
  if(current!==epoch)return
  logout()
  notice.textContent=err.name==='Error'?err.message:'連線失敗，請重新登入。'
 }
}
login.onsubmit=e=>{e.preventDefault();auth=$('#code').value.trim();login.reset();load()}
const proceed=()=>!dirty()||confirm('還有未儲存的回覆，確定捨棄？')
$('#logout').onclick=()=>{if(proceed())logout()}
$('#reload').onclick=()=>{if(proceed())load()}
let lastScope=0,lastSearch=''
scope.onchange=$('#search').onchange=()=>{
 if(!proceed()){scope.selectedIndex=lastScope;$('#search').value=lastSearch;return}
 lastScope=scope.selectedIndex;lastSearch=$('#search').value;render()
}
window.addEventListener('pagehide',logout)
window.addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=true}})
