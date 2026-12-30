// 親子飯店研究室。資料來自 hotels-data.js，圖示與地區插畫來自 art.js。
// localStorage：hiyori-v1（收藏，以館名為鍵，與首頁共用）、hiyori-compare（比較清單，最多 3 個 id）。
const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const get=id=>hotels.find(h=>h.id===id)
const read=(key)=>{try{const val=JSON.parse(localStorage.getItem(key));return Array.isArray(val)?val:[]}catch{return []}}
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const dialog=$('dialog'), detail=$('#detail')
let useHome=false
let area='全部', need='all', chosen=read('hiyori-compare').filter(get).slice(0,3),saved=read('hiyori-v1')
const regions=['全部','宜蘭','台北','新北','桃園','新竹','苗栗','台中']
const filters={all:'所有需求',baby:'嬰幼兒專區',half:'雨天半日',early:'入房前可用設施',late:'退房後可用設施',saved:'我的收藏'}
const filterIcon={all:'check',baby:'baby',half:'rain',early:'enter',late:'exit',saved:'heart'}
const hints={all:'想留在飯店玩，先選「雨天半日」。部分住宿僅確認備品或房型。每間都有官方來源與訂房前要問的事。',baby:'只列官方明示適用 9 個月大的專區。請再問 5 歲孩子能否跟著進去。',half:'編輯選出能安排多段室內活動的候選，包含用餐和午休。請先確認場次及兩區之間的動線。',early:'官網明列比入住時間早的設施權益，兒童區另問，不代表客房可以提早入住。',late:'官網明列交還房卡後的設施使用權，適用區域與時間另問，不代表可以延遲退房。',saved:'此處只顯示飯店收藏。一般育兒內容請回首頁查看。'}
const pair=(k,v)=>[k,v]
function score(h){
 const known=h.points.flatMap((v,i)=>v===null?[]:[i])
 return known.length?'已評 '+known.length+'/8 項 · '+known.reduce((a,i)=>a+h.points[i],0)+' / '+known.reduce((a,i)=>a+criteria[i][1],0)+' 分':'資料不足，暫不計分'
}
const breakdown=h=>criteria.map(([name,max],i)=>name+' '+(h.points[i]===null?'待查':h.points[i]+'/'+max)).join('、')
const rows=h=>[pair('編輯評分',score(h)+'。'+breakdown(h)+'。未評項目不列入分母，請逐項比較。'),pair('9 個月',h.baby),pair('5 歲',h.kid),pair('一人帶兩寶',h.adult),pair('開放與清場',h.time),pair('退房後',h.late||(h.id==='fame'?'享饗食旅專案退房後不可用。':'尚未確認，別把營業時間當作退房後的使用權。')),pair('費用提醒',h.fee),pair('編輯行程',h.plan)]
// 快速判斷只由 flags 推導，不另外新增資料。「待詢」代表官網沒有寫明。
const quick=h=>[
 ['baby','嬰幼兒專區',h.flags.includes('baby')?'有':'未明列'],
 ['rain','雨天玩半天',h.flags.includes('half')?'編輯建議':'未列入'],
 ['enter','入房前可用設施',h.flags.includes('early')?(h.id==='fame'?'限專案':'有'):'未明列'],
 ['exit','退房後可用設施',h.flags.includes('late')?'有':h.id==='fame'?'專案不含':'未確認'],
 ['users','一人帶兩寶',h.id==='ambassador'?'沙坑限一對一':'待詢'],
 ...(h.flags.includes('outside')?[['pin','遊戲區位置','另棟需移動']]:[])
]
// 只顯示資料明列的狀態。沒有 outside 旗標不代表確認在館內，所以不顯示位置列。
const state=v=>['有','編輯建議'].includes(v)?'yes':['待詢','另棟需移動'].includes(v)?'ask':'no'
function matches(h,region,tag,q){
 return (region==='全部'||h.region===region)&&(tag==='all'||(tag==='saved'?saved.includes(h.name):h.flags.includes(tag)))&&[h.name,h.region,h.area,h.title,h.kid,h.baby].join('').replaceAll('臺','台').includes(q.trim().replaceAll('臺','台'))
}
const isSaved=h=>saved.includes(h.name)
const addBtn=h=>`<button class="outline" data-add="${h.id}" aria-pressed="${chosen.includes(h.id)}">${icon(chosen.includes(h.id)?'check':'compare',18)}${chosen.includes(h.id)?'已加入比較':'加入比較'}</button>`
const saveBtn=h=>`<button class="fav" data-save="${h.id}" aria-pressed="${isSaved(h)}" aria-label="${isSaved(h)?'取消收藏':'收藏'}：${h.name}">${icon('heart',22,isSaved(h))}</button>`
const quickList=(h,cls='qa')=>`<ul class="${cls}">`+quick(h).map(([g,k,v])=>`<li class="${state(v)}">${icon(g,18)}<span>${k}</span><b>${v}</b></li>`).join('')+'</ul>'
function card(h){
 return `<article class="hcard"><div class="hcard-art">${regionArt(h.region,h.region+'地區示意插畫')}<span class="hcard-place">${icon('pin',15)}${h.region} · ${h.area}</span>${saveBtn(h)}</div>
 <div class="hcard-body"><h3><button data-open="${h.id}">${h.name}</button></h3><p class="sub">${h.title}</p>
 <p class="scoreline">${score(h)}</p>
 ${quickList(h,'qa compact')}
 <dl class="ages-fit"><div><dt>${icon('baby',16)}9 個月</dt><dd>${h.baby}</dd></div><div><dt>${icon('child',16)}5 歲</dt><dd>${h.kid}</dd></div></dl>
 <div class="hcard-actions"><button class="primary" data-open="${h.id}">看詳情</button>${addBtn(h)}</div>
 <p class="checked"><a href="hotel-${h.id}.html">完整評分與訂房筆記 →</a>　來源查核 ${h.checked}</p></div></article>`
}
function render(){
 $('#areas').innerHTML=regions.map(x=>`<button data-area="${x}" aria-pressed="${area===x}" class="${area===x?'active':''}">${x}${x==='全部'?'':` <small>${hotels.filter(h=>h.region===x).length}</small>`}</button>`).join('')
 $('#needs').innerHTML=Object.entries(filters).map(([k,v])=>`<button data-filter="${k}" aria-pressed="${need===k}" class="${k===need?'active':''}">${icon(filterIcon[k],16)}${v}</button>`).join('')
 $('#budget').innerHTML=icon('calc',18)+'<span><span class="opt">住宿費</span>試算</span>'
 $('#cmpbar').hidden=!chosen.length
 $('#cmpcount').textContent='比較清單 '+chosen.length+'/3'
 $('#cmpnames').textContent=chosen.map(id=>get(id).name).join('、')
 $('#compare').textContent=chosen.length>1?'並排比較 '+chosen.length+' 間':'查看比較清單'
 $('#explain').textContent=hints[need]+'各館均未確認一位大人可同時帶兩寶入場。'
 const q=$('#search').value
 $('#familyArea').textContent=useHome?'依首頁所在地「'+Family.towns[Family.city]+'」篩選。可另選目的地，不會更改家庭設定。':''
 const list=hotels.filter(h=>(!useHome||Family.match(h))&&matches(h,area,need,q))
 $('#count').textContent=list.length?'符合條件的 '+list.length+' 間飯店':'沒有符合的飯店'
 $('#reset').hidden=area==='全部'&&need==='all'&&!q.trim()
 $('#list').innerHTML=list.map(card).join('')||`<div class="empty"><b>${q.trim()?'找不到「'+esc(q.trim())+'」':'這個組合還沒有飯店'}</b><p>可以換個地區或需求，或清除篩選看全部 ${hotels.length} 間。</p><button class="primary" data-reset="1">清除篩選</button></div>`
 const latest=hotels.map(h=>h.checked).sort().pop()
 $('#facts').innerHTML=`<div><dt>間飯店</dt><dd>${hotels.length}</dd></div><div><dt>個地區</dt><dd>${regions.length-1}</dd></div><div><dt>最近查核</dt><dd>${latest.slice(5).replace('-','/')}</dd></div>`
}
function show(title,body,wide=false,actions=''){
 dialog.classList.toggle('wide',wide)
 detail.innerHTML='<div class="dlg-body">'+(title?'<h2 id="title">'+title+'</h2>':'')+body+'</div>'+(actions?'<div class="dlg-actions">'+actions+'</div>':'')
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function showHotel(h){
 show('',`<div class="dlg-art">${regionArt(h.region,h.region+'地區示意插畫')}</div><p class="dlg-place">${icon('pin',16)}${h.region} · ${h.area}</p><h2 id="title">${h.name}</h2><p class="lead">${h.title}</p>
 <h3 class="qa-title">訂房前先看這幾件事</h3>${quickList(h)}
 <dl class="facts">`+rows(h).map(([a,b])=>`<div${a==='編輯行程'?' class="plan"':''}><dt>${a==='編輯行程'?'編輯建議行程':a}</dt><dd>${b}</dd></div>`).join('')+`</dl>
 <nav class="guides"><a href="hotel-${h.id}.html">完整評分與住宿筆記</a><a href="hotel-prices.html">平假日比價</a></nav><div class="sources"><h3>官方來源</h3><ul>`+h.sources.map(([label,url])=>`<li><a target="_blank" rel="noopener" href="${esc(url)}">${label}${icon('external',15)}</a></li>`).join('')+`</ul>
 <p>${icon('clock',16)}查核日期 ${h.checked}。查閱飯店或政府旅遊網站，未實地入住或電話確認。設施、時段與費用以入住日公告為準。</p></div>`,false,
 `<button class="outline" data-save="${h.id}" aria-pressed="${isSaved(h)}">${icon('heart',18,isSaved(h))}${isSaved(h)?'已收藏':'收藏'}</button>${addBtn(h)}<button class="outline" data-url="${h.id}">${icon('share',18)}分享</button>`)
}
function compare(){
 const list=chosen.map(get)
 if(!list.length)return show('比較清單','<p>在飯店卡片按「加入比較」，就能並排查看最多三間飯店。</p>')
 show('比較清單',`<p class="hint">最多三間${list.length>1?'，窄螢幕可左右滑動':''}。點館名看完整資料與官方來源。</p><div class="comparison"><table><thead><tr><th scope="col"><span class="visually-hidden">條件</span></th>${list.map(h=>`<th scope="col"><button class="cmp-name" data-open="${h.id}">${h.name}</button><small>${h.region} · ${h.area}</small><button class="clear" data-del="${h.id}">${icon('close',14)}移除</button></th>`).join('')}</tr></thead><tbody>`+
 `<tr><th scope="row">快速判斷</th>${list.map(h=>'<td>'+quickList(h,'qa mini')+'</td>').join('')}</tr>`+
 rows(list[0]).map(([label],i)=>`<tr><th scope="row">${label}</th>${list.map(h=>'<td>'+rows(h)[i][1]+'</td>').join('')}</tr>`).join('')+
 `<tr><th scope="row">查核日期</th>${list.map(h=>'<td>'+h.checked+'</td>').join('')}</tr></tbody></table></div>`,true,
 (list.length<3?`<button class="outline" data-close="1">${icon('compare',18)}再加 ${3-list.length} 間</button>`:'')+`<button class="primary" data-budget="1">${icon('calc',18)}試算住宿費</button>`)
}
const fields=['每晚房價（含稅）','住宿晚數','兒童加價合計','另付餐費合計','遊樂與停車合計','折扣合計','全家預算（選填）']
const fieldHint=['飯店報價，含服務費','','加床、兒童早餐等','未含在房價裡的餐','遊樂券、停車費','優惠券、住宿券','僅用於計算預算符合度']
let amounts=['',1,'','','','','']
const sum=([night,n,extra,food,play,discount])=>Math.round(night*n+extra+food+play-discount)
const money=n=>'NT$ '+Math.round(n).toLocaleString('zh-TW')
const budgetPoints=(total,limit)=>limit>0?(total<=limit*.8?15:total<=limit?10:0):null
function calculate(){
 const inputs=Array.from(detail.querySelectorAll('input'))
 amounts=inputs.map(x=>x.value)
 const v=amounts.map(Number), total=sum(v), ok=inputs.every(x=>x.checkValidity())&&total>=0&&v[0]>0
 $('.total').innerHTML=ok?`<span>全家總計</span><b>${money(total)}</b>${v[6]>0?`<span>預算符合度 ${budgetPoints(total,v[6])}/15</span>`:""}`:'<span>請檢查房價、晚數和折扣金額</span>'
 $('#breakdown').innerHTML=ok?`<li><span>房價 ${money(v[0])} × ${v[1]} 晚</span><b>${money(v[0]*v[1])}</b></li><li><span>兒童、餐費、遊樂與停車</span><b>${money(v[2]+v[3]+v[4])}</b></li><li><span>折扣</span><b>${v[5]?'− '+money(v[5]):'—'}</b></li><li><span>平均每晚</span><b>${money(total/v[1])}</b></li>`:''
}
function budget(){
 show('全家住宿費試算','<p class="hint">輸入飯店報價，已包含的費用請留空。房價乘以晚數，其他項目填整趟總額。這裡沒有即時房價，也不會送出任何資料。</p><div class="calc">'+fields.map((x,i)=>`<label><span>${x}${i<2?'<em>必填</em>':''}</span><input type="number" inputmode="numeric" min="${i===1?1:0}" max="100000000" step="1" placeholder="${i===1?'1':'0'}" value="${amounts[i]}" ${i<2?'required':''}>${fieldHint[i]?`<small>${fieldHint[i]}</small>`:''}</label>`).join('')+'</div><div class="sum-box"><p class="total" aria-live="polite"><span>請輸入每晚含稅房價</span></p><ul id="breakdown"></ul></div>')
 detail.querySelectorAll('input').forEach(x=>x.oninput=calculate)
 if(amounts[0])calculate()
}
$('#budget').onclick=budget
function change(id){
 if(!chosen.includes(id)&&chosen.length===3){alert('已選三間。請先從比較清單移除一間。');return}
 chosen=chosen.includes(id)?chosen.filter(x=>x!==id):chosen.concat(id)
 write('hiyori-compare',chosen);render()
}
function reset(){useHome=false;area='全部';need='all';$('#search').value='';render()}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('button'), d=btn?.dataset
 if(!d)return
 if(d.close)dialog.close()
 if(d.budget)budget()
 if(d.reset)reset()
 if(d.area){useHome=false;area=d.area;render()}
 if(d.filter){need=d.filter;render()}
 if(d.open)showHotel(get(d.open))
 if(d.add){change(d.add);if(dialog.open&&!dialog.classList.contains('wide'))showHotel(get(d.add))}
 if(d.del){change(d.del);compare()}
 if(d.save){
 const h=get(d.save), inDialog=dialog.open&&dialog.contains(btn)
 saved=isSaved(h)?saved.filter(n=>n!==h.name):saved.concat(h.name)
 write('hiyori-v1',saved);render();if(inDialog)showHotel(h)
 }
 if(d.url){
 const h=get(d.url), url=new URL('hotel-'+d.url+'.html',location.href).href
 if(navigator.share){try{await navigator.share({title:h.name+'｜小日和親子飯店研究室',url});return}catch(err){if(err.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(url);btn.innerHTML=icon('check',18)+'已複製連結'}catch{prompt('請複製飯店網址',url)}
 }
})
// 點對話框外的半透明背景即可關閉。
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
$('#compare').onclick=compare
$('#search').oninput=render
$('#reset').onclick=reset
window.onscroll=()=>$('.site-head').classList.toggle('scrolled',window.scrollY>4)
const params=new URLSearchParams(location.search)
if(typeof Family!=='undefined'&&Family.city>=0&&!params.has('area')&&!params.has('hotel')&&params.get('need')!=='saved'){useHome=true;area=Family.region}
if(regions.includes(params.get('area')))area=params.get('area')
if(Object.hasOwn(filters,params.get('need')))need=params.get('need')
render()
const initial=get(params.get('hotel'))
if(initial)showHotel(initial)

window.onpageshow=()=>{saved=read('hiyori-v1');chosen=read('hiyori-compare').filter(get).slice(0,3);render()}
