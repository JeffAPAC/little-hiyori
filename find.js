function occurrence(x,stamp,when){
 const day=stamp.slice(0,10),now=new Date(day+'T00:00:00Z')
 if(when.length===10)return when>=x.start&&when<=x.end&&when+'T'+x.time>stamp?when:''
 const sat=new Date(+now+(((7-now.getUTCDay())%7)-1+(when==='next'?7:0))*86400000)
 const limit=when?new Date(+sat+86400000).toISOString().slice(0,10):x.end
 let date=[day,x.start,sat.toISOString().slice(0,10)].sort().at(-1)
 while(date<=limit&&date<=x.end){
  const t=new Date(date+'T00:00:00Z')
  if([0,6].includes(t.getUTCDay())&&date+'T'+x.time>stamp)return date
  date=new Date(+t+86400000).toISOString().slice(0,10)
 }
 return ''
}
if(typeof document!=='undefined'){
 const get=id=>document.getElementById(id),form=get('filters'),val=id=>get(id)?.value||''
 const kind=document.body.dataset.page,events=kind==='events',goods=kind==='goods',places=kind==='places'
 const cards=[...document.querySelectorAll('article')],list=document.querySelector('.list')
 const file={events:'weekend',goods:'baby-prices',places:'family-map'}[kind]+'.html'
 const clean=s=>s.replaceAll('臺','台').replace(/\s/g,'').toLowerCase()
 for(const c of cards){
  const title=c.querySelector('h2').textContent
  c.dataset.search=clean(c.textContent)
  c.querySelector('.share').innerHTML=PublicShare.buttons(file,c.id,title)
  if(places)c.querySelector('.locate').onclick=()=>{
   const box=get('map'),address=c.querySelector('.address').textContent
   box.hidden=false
   box.querySelector('h2').textContent=title
   box.querySelector('p').textContent=address
   box.querySelector('iframe').src='https://www.google.com/maps?output=embed&q='+encodeURIComponent(address)
   box.scrollIntoView({block:'start'})
  }
 }
 function run(deep=false){
  const stamp=new Date(Date.now()+28800000).toISOString().slice(0,16)
  if(events)for(const o of get('when').options)if(o.value.length===10)o.hidden=o.value<stamp.slice(0,10)
  const focus=deep&&cards.find(c=>'#'+c.id===location.hash)
  if(places){
   get('map').hidden=true
   for(const op of get('area').options)op.disabled=!!op.value&&!!val('city')&&!cards.some(c=>c.dataset.city===val('city')&&op.value===c.dataset.area)
   if(get('area').selectedOptions[0]?.disabled)get('area').value=''
  }
  let count=0
  for(const c of cards){
   const x=c.dataset
   const match=['city','type','area','size'].every(k=>!val(k)||val(k)===x[k])&&x.search.includes(clean(val('word')))
   const date=events&&occurrence(x,stamp,val('when'))
   const expired=events&&!occurrence(x,stamp,'')
   c.hidden=c!==focus&&(!match||(events&&(!date||(get('free').checked&&x.free!=='1')))||(goods&&x.out==='1'&&!get('sold').checked))
   if(c.hidden)continue
   count++
   if(events){
    x.order=(date||x.start)+x.at
    c.querySelector('.date').textContent=expired?'已結束 · '+x.end:date+'（'+('日一二三四五六'[new Date(date).getUTCDay()])+'）'+(x.start===x.end?'':' · 展至 '+x.end)
   }
   if(goods){
    const use=Number(val('usage'))
    c.querySelector('.month').textContent=get('usage').validity.valid&&use>0?'30 天用量約 $'+Math.round(use*30*Number(x.unit)).toLocaleString('zh-TW')+'（按比例）':'請輸入 1～999 的整數用量'
   }
  }
  if(events||goods)cards.filter(c=>!c.hidden).sort((a,b)=>events?a.dataset.order.localeCompare(b.dataset.order):a.dataset.type.localeCompare(b.dataset.type)||Number(a.dataset.out)-Number(b.dataset.out)||a.dataset.unit-b.dataset.unit).forEach(c=>list.append(c))
  get('total').textContent='找到 '+count+' '+(goods?'款 · 同類按單價排列，請核對尺寸':places?'個地點':'筆活動 · 依最近週末日期排列')
  get('empty').hidden=count!==0
  if(focus)focus.scrollIntoView()
 }
 form.oninput=()=>{if(location.hash)history.replaceState(null,'',location.pathname);run()}
 form.onreset=()=>setTimeout(form.oninput,0)
 form.onsubmit=e=>e.preventDefault()
 window.onhashchange=()=>run(true)
 run(true)
}