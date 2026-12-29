const $=q=>document.querySelector(q)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const get=id=>hotels.find(h=>h.id===id)
const read=(key)=>{try{const val=JSON.parse(localStorage.getItem(key));return Array.isArray(val)?val:[]}catch{return []}}
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
const dialog=$('dialog'), detail=$('#detail')
let area='全部', need='all', chosen=read('hiyori-compare').filter(get).slice(0,3),saved=read('hiyori-v1')
const regions=['全部','宜蘭','台北','新北','桃園','新竹']
const filters={all:'所有需求',baby:'嬰幼兒專區',half:'雨天半日',early:'入房前能玩',late:'退房後能玩',saved:'我的收藏'}
const hints={all:'從宜蘭、雙北、桃園與新竹開始。每間都有官方來源與訂房前要問的事。',baby:'只列官方明示適用 9 個月大的專區。請再問 5 歲孩子能否跟著進去。',half:'編輯選出能安排多段室內活動的候選，包含用餐和午休。請先確認場次及兩區之間的動線。',early:'官網明列比入住時間早的遊戲權益，不代表客房可以提早入住。',late:'官網明列交還房卡後的使用時間，不代表可以延遲退房。',saved:'此處只顯示飯店收藏。一般育兒內容請回首頁查看。'}
const pair=(k,v)=>[k,v]
const rows=h=>[pair('9 個月',h.baby),pair('5 歲',h.kid),pair('一人帶兩寶',h.adult),pair('開放與清場',h.time),pair('退房後',h.late||'尚未確認，別把營業時間當作退房後的使用權。'),pair('費用提醒',h.fee),pair('編輯行程',h.plan)]
function matches(h,region,tag,q){
 return (region==='全部'||h.region===region)&&(tag==='all'||(tag==='saved'?saved.includes(h.name):h.flags.includes(tag)))&&[h.name,h.region,h.area,h.title,h.kid,h.baby].join('').replaceAll('臺','台').includes(q.trim().replaceAll('臺','台'))
}
const addBtn=h=>`<button class="outline" data-add="${h.id}" aria-pressed="${chosen.includes(h.id)}">${chosen.includes(h.id)?'移出比較':'＋ 比較'}</button>`
function render(){
 $('#areas').innerHTML=regions.map(x=>`<button data-area="${x}" aria-pressed="${area===x}" class="${area===x?'active':''}">${x}</button>`).join('')
 $('#needs').innerHTML=Object.entries(filters).map(([k,v])=>`<button data-filter="${k}" aria-pressed="${need===k}" class="${k===need?'active':''}">${v}</button>`).join('')
 $('#compare').textContent='比較清單（'+chosen.length+'）'
 $('#explain').textContent=hints[need]+' 各館均未確認一位大人可同時帶兩寶入場。'
 const list=hotels.filter(h=>matches(h,area,need,$('#search').value))
 $('#count').textContent='符合條件的 '+list.length+' 間飯店'
 $('#list').innerHTML=list.map(h=>{
 const badge=h.flags.includes('baby')?'嬰幼兒專區':h.flags.includes('late')?'退房後能玩':h.flags.includes('half')?'雨天半日建議':'先問入場條件'
 return `<article><div class="meta">${h.region} · ${h.area}<span class="${badge.startsWith('先')?'warn':''}">${badge}</span></div><h3>${h.name}</h3><p class="sub">${h.title}</p>
 <p class="note"><b>9 個月　</b>${h.baby}</p><p class="note"><b>5 歲　</b>${h.kid}</p>
 <div class="actions"><button class="primary" data-open="${h.id}">查看詳情</button>${addBtn(h)}</div></article>`
 }).join('')||'<p>目前沒有符合的資料。可以更換地區，或清除篩選再看全部。</p>'
}
function show(title,body,wide=false){
 dialog.classList.toggle('wide',wide)
 detail.innerHTML='<h2 id="title">'+title+'</h2>'+body
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function showHotel(h){
 show(h.name,`<div class="meta">${h.region} · ${h.area}　查核 ${h.checked}</div>`+rows(h).map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('')+
 '<h3>飯店官方資料</h3>'+h.sources.map(([label,url])=>`<a target="_blank" rel="noopener" href="${esc(url)}">${label}</a>`).join('')+
 `<div class="actions"><button class="primary" data-save="${h.id}">${saved.includes(h.name)?'取消收藏':'加入收藏'}</button>${addBtn(h)}<button data-url="${h.id}" class="outline">複製連結</button></div>`)
}
function compare(){
 const list=chosen.map(get)
 if(!list.length)return show('比較清單','<p>先關閉這個視窗，在飯店卡片按「＋ 比較」，就能並排查看最多三間飯店。</p>')
 show('比較清單',`<p>最多三間，窄螢幕可左右滑動。點房名看原始資料。</p><div class="comparison"><table><thead><tr><th>條件</th>${list.map(h=>`<th><button data-open="${h.id}">${h.name}</button><br><button class="clear" data-del="${h.id}">移除</button></th>`).join('')}</tr></thead><tbody>`+
 rows(list[0]).map(([label],i)=>`<tr><th>${label}</th>${list.map(h=>'<td>'+rows(h)[i][1]+'</td>').join('')}</tr>`).join('')+'</tbody></table></div>',true)
}
const fields=['每晚房價（含稅）','住宿晚數','兒童加價合計','另付餐費合計','遊樂與停車合計','折扣合計']
let amounts=['',1,'','','','']
const sum=([night,n,extra,food,play,discount])=>Math.round(night*n+extra+food+play-discount)
function calculate(){
 const inputs=Array.from(detail.querySelectorAll('input'))
 amounts=inputs.map(x=>x.value)
 const total=sum(amounts.map(Number))
 $('.total').textContent=inputs.every(x=>x.checkValidity())&&total>=0?'全家總計 NT$ '+total.toLocaleString('zh-TW'):'請檢查房價、晚數和折扣金額'
}
$('#budget').onclick=()=>{
 show('全家住宿費試算','<p>輸入飯店報價，已包含的費用請留空。房價乘以晚數，其他項目填整趟總額。這裡沒有即時房價。</p><div class="calc">'+fields.map((x,i)=>`<label>${x}<input type="number" inputmode="numeric" min="${i===1?1:0}" max="100000000" step="1" placeholder="0" value="${amounts[i]}" ${i<2?'required':''}></label>`).join('')+'</div><p class="notice total" aria-live="polite">請輸入每晚含稅房價</p>')
 detail.querySelectorAll('input').forEach(x=>x.oninput=calculate)
 if(amounts[0])calculate()
}
function change(id){
 if(!chosen.includes(id)&&chosen.length===3){alert('已選三間。請先從比較清單移除一間。');return}
 chosen=chosen.includes(id)?chosen.filter(x=>x!==id):chosen.concat(id)
 write('hiyori-compare',chosen);render()
}
document.addEventListener('click',async e=>{
 const d=e.target.closest('button')?.dataset
 if(!d)return
 if(d.area){area=d.area;render()}
 if(d.filter){need=d.filter;render()}
 if(d.open)showHotel(get(d.open))
 if(d.add){change(d.add);if(dialog.open)showHotel(get(d.add))}
 if(d.del){change(d.del);compare()}
 if(d.save){
 const h=get(d.save)
 saved=saved.includes(h.name)?saved.filter(n=>n!==h.name):saved.concat(h.name)
 write('hiyori-v1',saved);render();showHotel(h)
 }
 if(d.url){
 const url=location.href.split(/[?#]/)[0]+'?hotel='+d.url
 try{await navigator.clipboard.writeText(url);e.target.textContent='已複製'}catch{prompt('請複製飯店網址',url)}
 }
})
$('#compare').onclick=compare
$('#search').oninput=render
$('#reset').onclick=()=>{area='全部';need='all';$('#search').value='';render()}
const params=new URLSearchParams(location.search)
if(regions.includes(params.get('area')))area=params.get('area')
if(Object.hasOwn(filters,params.get('need')))need=params.get('need')
render()
const initial=get(params.get('hotel'))
if(initial)showHotel(initial)

window.onpageshow=()=>{saved=read('hiyori-v1');render()}
