const $=s=>document.querySelector(s)
const topics=['親子出遊','補助與入學','育兒用品','功能建議','資料更正','其他']
for(const t of topics)for(const id of ['#topic','#category'])$(id).add(new Option(t,t))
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
let items=[],pendingToken
const feed=$('#feed'),query=$('#search'),topic=$('#topic'),sort=$('#sort')
const compose=$('#compose'),write=$('#write'),message=$('#message'),notice=$('#notice')
function openForm(category='',example=''){
 if(category&&!message.value){
  $('#category').value=category
  message.value=example
  message.oninput()
 }
 $('#formError').textContent=''
 compose.showModal()
 if(category)message.focus()
}
$('#new').onclick=()=>openForm()
$('#close').onclick=()=>compose.close()
message.oninput=()=>{$('#length').textContent=message.value.length+' / 240';pendingToken=null}
$('#category').onchange=()=>{pendingToken=null}
write.onsubmit=async e=>{
 e.preventDefault()
 const b=write.querySelector('[type=submit]')
 if(b.disabled)return
 b.disabled=true
 $('#formError').textContent='送出中…'
 const body=message.value.trim(),category=$('#category').value
 try{
  if(body.length<4)throw Error('請再多寫一點，至少 4 個字。')
  pendingToken??=crypto.randomUUID()
  const result=await call('/wish',{topic:category,body,website:$('#website').value,token:pendingToken})
  notice.textContent='已收到願望 #'+result.id+'，目前只有編輯看得到。請記下編號，審核通過後再回來搜尋。'
  if(body===message.value.trim()&&category===$('#category').value){write.reset();message.oninput()}
  compose.close()
  notice.scrollIntoView({block:'center'})
 }catch(err){$('#formError').textContent=err.name==='Error'?err.message:'尚未確認送達，請保留文字並重試。'}
 finally{b.disabled=false}
}
const saved=new Map()
function voteInfo(id){
 const key='kidlab.wishes.'+id
 if(!saved.has(id)){
  let v
  try{v=JSON.parse(localStorage.getItem(key))}catch{}
  saved.set(id,v?.token?v:{token:crypto.randomUUID(),on:false})
 }
 return saved.get(id)
}
function voteButton(item){
 const v=voteInfo(item.id)
 const b=button('',async()=>{
  b.disabled=true
  error.textContent=''
  const on=!v.on
  try{
   const result=await call('/vote',{id:item.id,token:v.token,on})
   v.on=on
   item.votes=result.votes
   try{localStorage.setItem('kidlab.wishes.'+item.id,JSON.stringify(v))}catch{}
   refresh()
  }catch(err){error.textContent=err.name==='Error'?err.message:'無法更新支持，請再試一次。'}
  finally{b.disabled=false}
 })
 const error=element('span','','error')
 error.setAttribute('role','alert')
 function refresh(){
  b.textContent=(v.on?'♥ 已支持':'♡ 我也需要')+'　'+item.votes
  b.setAttribute('aria-pressed',String(v.on))
  b.title=v.on?'再按一次取消支持':'支持這個願望'
 }
 refresh()
 return [b,error]
}
// Only an exact, approved final line of the editor reply may become a link.
const resultLinks=new Map([
 ['schools.html#sanchong','查三重 14 校額滿紀錄與預測'],
 ['family-map.html','找附近的免費親子館'],
 ['baby-prices.html','試算每片單價和每月花費'],
 ['hotels.html','比較 50 間親子飯店'],
 ['benefits.html','查各縣市育兒補助']
].map(([path,label])=>['https://kidlabtw.com/'+path,label]))
function appendReply(box,text){
 const lines=text.trimEnd().split('\n')
 const url=lines.at(-1).trim()
 const label=resultLinks.get(url)
 if(!label){box.append(element('p',text));return}
 lines.pop()
 if(lines.length)box.append(element('p',lines.join('\n')))
 const link=element('a',label+' →','result-link')
 link.href=url
 box.append(link)
}
function card(item){
 const a=element('article')
 a.id='wish-'+item.id
 const m=element('div',undefined,'meta')
 const date=new Date(item.created*1000).toLocaleDateString('zh-TW',{timeZone:'Asia/Taipei'})
 const badge=item.status==='已完成'?'done':item.status==='已收到'?'':'plan'
 m.append(element('span',item.status,'badge '+badge),element('b',item.topic),element('span','#'+item.id+' · '+date))
 const editorial=[2,3,4,5,6].includes(item.id)&&item.body.startsWith('【編輯整理】')
 if(editorial)m.insertBefore(element('span','編輯整理','badge'),m.lastChild)
 a.append(m,element('p',editorial?item.body.slice('【編輯整理】'.length):item.body,'body'))
 if(item.reply){
  const r=element('div',undefined,'reply')
  r.append(element('b',editorial?'使用方式':'小日和回覆'))
  appendReply(r,item.reply)
  a.append(r)
 }
 const actions=element('div',undefined,'actions')
 const copy=element('button','複製連結')
 copy.dataset.copy='https://kidlabtw.com/wishes.html#'+a.id
 actions.append(...voteButton(item),copy)
 a.append(actions)
 return a
}
function clearFilters(){query.value='';topic.value='';sort.selectedIndex=0;render()}
function render(){
 const q=query.value.trim().toLowerCase()
 const mode=sort.selectedIndex
 const list=items.filter(i=>(!topic.value||topic.value===i.topic)&&
  (mode!==2||i.reply)&&(mode!==3||i.status==='已完成')&&
  (/^#?\d+$/.test(q)?String(i.id)===q.replace('#',''):[i.body,i.topic,i.reply,i.status].join(' ').toLowerCase().includes(q)))
 if(mode===1)list.sort((a,b)=>b.votes-a.votes||b.id-a.id)
 $('#count').textContent=items.length?'顯示 '+list.length+' 則，共 '+items.length+' 則公開願望':''
 feed.replaceChildren(...list.map(card))
 if(!list.length){
  const box=element('div',undefined,'empty')
  if(items.length)box.append(element('h2','沒有符合條件的願望'),button('清除篩選',clearFilters))
  else{
   box.append(element('h2','來寫第一個願望吧'),element('p','點一個例子，改成你想問的內容。','muted'))
   for(const [label,t,example] of [
    ['雨天去哪玩','親子出遊','想找下雨天也能推嬰兒車去的室內景點。'],
    ['學區查詢','補助與入學','希望能查到更多行政區的國小額滿預測。'],
    ['用品比價','育兒用品','想比較不同平台含運費的尿布單片價格。']
   ])box.append(button(label,()=>openForm(t,example)))
  }
  feed.append(box)
 }
}
function locate(){
 if(/^#wish-\d+$/.test(location.hash))$(location.hash)?.scrollIntoView({block:'center'})
}
async function load(){
 const controls=[$('#refresh'),query,topic,sort]
 controls.forEach(el=>el.disabled=true)
 $('#count').textContent='正在讀取願望…'
 feed.replaceChildren()
 try{
  let path='/',list=[]
  do{
   const page=await call(path)
   list.push(...page.items)
   path=page.more?'/?before='+page.items.at(-1).id:null
  }while(path)
  items=list
  render()
  locate()
 }catch{
  $('#count').textContent='暫時讀不到留言，請按「更新留言」重試。'
  feed.replaceChildren()
 }finally{controls.forEach(el=>el.disabled=false)}
}
query.oninput=topic.onchange=sort.onchange=render
$('#refresh').onclick=load
window.addEventListener('hashchange',locate)
load()
