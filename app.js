// 首頁與分類頁。保留舊收藏鍵 hiyori-v1（以標題為鍵），研究室資料是飯店卡片的唯一來源。
// 圖示與地區插畫來自 art.js。設計規範見 DESIGN.md。
if(typeof hotels!=='undefined'){
 for(const h of hotels){
 const old=entries.findIndex(e=>e[0]==='親子飯店'&&e[2]===h.name)
 const item=['親子飯店',h.region,h.name,h.title,[['5 歲',h.kid],['9 個月',h.baby],['編輯安排',h.plan]],h.sources[0][1],h.id]
 if(old<0)entries.push(item);else entries[old]=item
 }
}
const $=s=>document.querySelector(s)
const heart=on=>icon('heart',22,on)
// 週報入口。新增一期時加在陣列最前面，並同步 weekly.html。
const issues=[
 {no:'001',date:'2026.12.30',href:'weekly-2026-12-30.html',title:'兩個孩子，一本書怎麼玩？',summary:'一起讀一頁的方法、三本繪本的價格和人氣、礁溪住宿券怎麼算，以及托嬰交接的兩個問題。'}
]
const daily=typeof Daily!=='undefined'?Daily:null
const groups={
 "care": [
  "育兒日常",
  "play",
  [
   [
    "#guide",
    "孕期到入學",
    "按年齡找照顧重點"
   ],
   [
    "#health",
    "副食品與健康",
    "吃飯、睡眠與健康照顧"
   ],
   [
    "#compare",
    "用品與送托",
    "整理採買和送托需求"
   ],
   [
    "baby-prices.html",
    "尿布與濕巾查價",
    "換算單片價格，看看歷史紀錄"
   ],
   [
    "#play",
    "一起玩",
    "在家就能玩的親子遊戲"
   ],
   [
    "#feel",
    "懂情緒",
    "了解孩子的脾氣和回應方法"
   ],
   [
    "#grow",
    "成長提醒",
    "最近可以觀察哪些變化"
   ]
  ]
 ],
 "outings": [
  "親子出遊",
  "pin",
  [
   [
    "restaurants.html",
    "雙北親子餐廳嚴選",
    "看招牌菜、兒童椅與推車空間"
   ],
   [
    "weekend.html",
    "雙北週末活動",
    "找有日期的活動"
   ],
   [
    "family-map.html",
    "免費親子地圖",
    "找附近的親子館與室內景點"
   ],
   [
    "hotels.html",
    "親子飯店",
    "比較住宿、設施與雨天玩法"
   ],
   [
    "#weekend",
    "週末去哪玩",
    "從家庭行程靈感開始"
   ]
  ]
 ],
 "services": [
  "補助與入學",
  "book",
  [
   [
    "benefits.html",
    "育兒政策與補助",
    "看各地申請條件與期限"
   ],
   [
    "schools.html",
    "學區與入學預測",
    "查歷年額滿資料與預測"
   ]
  ]
 ]
}
function navItem(key,label,url,glyph,mobile,initial){
 const title=mobile?icon(glyph,22)+'<span>'+label+'</span>':label
 if(!Object.hasOwn(groups,key))return '<a href="'+url+'"'+(page===key?' aria-current="page"':'')+'>'+title+'</a>'
 const links=groups[key][2]
 const active=links.some(([href])=>href==='#'+page)
 const content=links.map(([href,text])=>'<a href="'+href+'"'+(href==='#'+page?' aria-current="page"':'')+'>'+text+'</a>').join('')
 return '<details class="nav-group" name="categories"'+(initial===key?' open':'')+'><summary'+(active?' class="selected"':'')+'>'+title+'</summary><div class="submenu">'+content+'</div></details>'
}
function closeMenus(except){
 for(const menu of document.querySelectorAll('.nav-group[open]'))if(menu!==except)menu.open=false
}
if(daily){
 document.addEventListener('click',e=>closeMenus(e.target.closest('summary')?.parentElement))
 document.addEventListener('focusin',e=>closeMenus(e.target.closest('.nav-group')))
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const menu=document.querySelector('.nav-group[open]')
  if(menu){menu.open=false;menu.querySelector('summary').focus()}
 })
 window.matchMedia('(max-width:760px)').addEventListener('change',()=>closeMenus())
}
const pages={...Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v[0]])),...daily?.pages,home:'首頁',hotel:'親子飯店',play:'一起玩',feel:'懂情緒',grow:'成長提醒',saved:'我的收藏',baby:'9 個月寶寶',kid:'5 歲中班',both:'兩寶一起'}
const ageOf={baby:'9 個月',kid:'5 歲',both:'兩寶一起'}
const tone={'一起玩':'sun','懂情緒':'clay','成長提醒':'sky','親子飯店':'green'}
const glyph={'一起玩':'play','懂情緒':'feel','成長提醒':'grow','親子飯店':'house'}
const tips={play:'選個孩子現在有精神玩的遊戲。跟著孩子的反應走，不必玩到最後一步。',feel:'每個孩子的氣質不同。從剛才發生的事開始看，試一句今天用得上的話。',grow:'發展指標是觀察線索。若有疑慮、尚未達到指標或原有能力退步，請及早和兒科醫師討論。',hotel:'各地住宿筆記。更多地區、退房後時段和費用試算，請到親子飯店研究室。',saved:'收藏保存在這個瀏覽器，清除網站資料後會移除。',baby:'寶寶的玩法、情緒和成長觀察。每個寶寶步調不同，看今天用得上的就好。',kid:'中班孩子的遊戲、情緒和成長觀察。先挑一件今晚能試的事。',both:'兩個孩子一起時的玩法和情緒情境，大人一次只顧得了一邊也沒關係。'}
for(const s of stageGuides){
 pages[s.code]=s.title
 tips[s.code]=s.intro
 ageOf[s.code]=s.age
}
function ageNav(){
 const chain=[['baby','m10','m11','m12'],['kid','pre6','school6']].find(a=>a.includes(page))
 if(!chain)return ''
 const i=chain.indexOf(page)
 const jump=(code,label)=>code?'<a href="#'+code+'">'+label+pages[code]+'</a>':''
 return '<nav class="shortcuts" aria-label="瀏覽成長階段" style="margin-top:16px;--leaf:#205945">'+jump(chain[i-1],'← ')+jump(chain[i+1],'下一階段 · ')+'<a href="#guide">所有階段</a><a href="#health">健康手冊</a></nav>'
}
const flagLabel={baby:'嬰幼兒專區',half:'雨天半日',early:'入房前可用設施',late:'退房後可用設施',outside:'設施在另棟'}
let saved=[],filter='全部',page,offset=0
const load=()=>{try{saved=JSON.parse(localStorage.getItem('hiyori-v1')||'[]')}catch{saved=[]};if(!Array.isArray(saved))saved=[]}
load()
const liked=i=>saved.includes(entries[i][2])
const dialog=$('dialog')
function toggle(i){
 saved=liked(i)?saved.filter(x=>x!==entries[i][2]):saved.concat(entries[i][2])
 try{localStorage.setItem('hiyori-v1',JSON.stringify(saved))}catch{}
 render()
 if(dialog.open)openCard(i)
}
const chips=i=>`<span class="chip ${tone[entries[i][0]]}">${icon(glyph[entries[i][0]],15)}${entries[i][0]}</span><span class="chip">${entries[i][1]}</span>`
const favBtn=i=>`<button class="fav" aria-label="${liked(i)?'取消收藏':'收藏'}：${entries[i][2]}" aria-pressed="${liked(i)}" onclick="toggle(${i})">${heart(liked(i))}</button>`
function card(i){
 const [group,,name,desc]=entries[i]
 return `<article class="card"><button class="open" onclick="openCard(${i})"><span class="meta">${chips(i)}</span><h3>${name}</h3><p>${desc}</p><span class="go">${group==='親子飯店'?'看重點':'閱讀'}${icon('arrow',16)}</span></button>${favBtn(i)}</article>`
}
function rowitem(i){
 const [,age,name,desc]=entries[i]
 return `<div class="rowitem"><button class="open" onclick="openCard(${i})"><span class="bubble">${icon('feel',22)}</span><span><small>${age}</small><b>${name}</b><span>${desc}</span></span></button>${favBtn(i)}</div>`
}
function growcard(i){
 const [,age,name,desc]=entries[i]
 return `<article class="growcard"><button class="open" onclick="openCard(${i})"><span class="meta"><span class="chip sky">${icon('grow',15)}${age}</span></span><h3>${name}</h3><p>${desc}</p><span class="ghost">看觀察重點${icon('arrow',16)}</span></button>${favBtn(i)}</article>`
}
// Stable public slugs. Keep old identifiers if editorial titles change.
const cardSlugs={
 "誰躲在手掌後面？": "card-101",
 "客廳裡的小樂團": "card-102",
 "故事說到一半，換你了": "card-103",
 "咿呀聲小對話": "card-104",
 "家裡開一間小餐廳": "card-105",
 "球滾到哪裡了？": "card-106",
 "輸了遊戲就生氣": "card-107",
 "一離開視線就哭": "card-108",
 "一抱寶寶，大寶也要抱": "card-109",
 "遊戲室要關了，還不肯走": "card-110",
 "中班孩子正在練習什麼？": "card-111",
 "托嬰回家，可以觀察哪些小事？": "card-112",
 "小熊躲在哪一邊？": "card-113",
 "咿呀回音室": "card-114",
 "送托時，才放手就哭了": "card-115",
 "伸手搶大人的食物，先看這三件事": "card-116",
 "喊名字時，寶寶怎麼回應？": "card-117",
 "襪子送回家": "card-118",
 "玩偶要下班了": "card-119",
 "想拿又拿不到，氣得尖叫": "card-120",
 "差一個月滿周歲，蜂蜜可以先嘗嗎？": "card-121",
 "滿一歲前，先整理溝通的小線索": "card-122",
 "拍手歌，換你接最後一下": "card-123",
 "翻書找小狗": "card-124",
 "拿走遙控器就大哭": "card-125",
 "還沒放手走，要擔心嗎？": "card-126",
 "周歲回診，把觀察變成問題": "card-127",
 "客廳裡的小學下課十分鐘": "card-128",
 "書包偵探，少了哪一樣？": "card-129",
 "嘴上說想上學，晚上又說不敢去": "card-130",
 "從起床時間倒推睡覺時間": "card-131",
 "入學前一週，試走一次早晨流程": "card-132",
 "「我可以一起玩嗎？」練兩個結局": "card-133",
 "今晚換你當小老師": "card-134",
 "一回家就爆氣，還要追問嗎？": "card-135",
 "上學前常喊肚子痛，週末卻好好的": "card-136",
 "白天常打瞌睡，先記一週作息": "card-137"
}
function cardLink(i){
 const e=entries[i]
 if(typeof PublicShare==='undefined')return ''
 const hotel=e[0]==='親子飯店'
 return '<div class="public-share">'+PublicShare.buttons(hotel?'hotel-'+e[6]+'.html':'index.html',hotel?'':cardSlugs[e[2]],e[2])+'</div>'
}
function openCard(i){
 const [group,,name,desc,notes,url,id]=entries[i]
 const isHotel=group==='親子飯店'
 $('#story').innerHTML=`<div class="dlg-body"><p class="meta">${chips(i)}</p><h2 id="dlg-title">${name}</h2><p class="lead">${desc}</p>${cardLink(i)}`+notes.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')+
 (isHotel?'<p class="medical">行程為編輯建議。設施、費用與年齡限制請以入住日飯店公告為準。</p>':'')+
 (stageGuides.some(s=>s.age===entries[i][1])?'<p class="medical">編輯查核 2026/12/30 · 玩法和對話為示例。若有發展疑慮或已學會的能力退步，請及早詢問兒科醫師。</p>':'')+
 (url?`<div class="links"><a target="_blank" rel="noopener" href="${url}">${isHotel?'查看飯店官方設施說明':'查看參考資料'}${icon('external',16)}</a></div>`:'')+
 `</div><div class="dlg-actions"><button class="outline" aria-pressed="${liked(i)}" onclick="toggle(${i})">${heart(liked(i))}${liked(i)?'取消收藏':'加入收藏'}</button>`+
 (group==='一起玩'?`<button class="primary" onclick="nextGame(${i})">${icon('refresh',18)}換個玩法</button>`:'')+
 (isHotel?`<a class="primary" href="hotels.html?hotel=${id}">時段、陪同與費用${icon('arrow',18)}</a>`:'')+'</div>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
// 點對話框外的半透明背景即可關閉。
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
function nextGame(i){
 const ids=entries.map((e,j)=>e[0]==='一起玩'&&(!Object.hasOwn(ageOf,page)||e[1]===ageOf[page])&&(!daily||!['home','play'].includes(page)||Family.accepts(e))&&(page!=='play'||filter==='全部'||e[1]===filter)?j:-1).filter(j=>j>=0)
 openCard(ids[(ids.indexOf(i)+1)%ids.length])
}
function selectAge(age){filter=age;render()}
function shuffle(){offset++;render();const t=$('#today');if(t&&t.scrollIntoView)t.scrollIntoView({block:'start',behavior:'smooth'})}
window.onpageshow=e=>{if(e.persisted)location.reload()}
window.onscroll=()=>$('.site-head').classList.toggle('scrolled',window.scrollY>4)
const hotelChips=h=>h.flags.filter(f=>flagLabel[f]).slice(0,2).map(f=>`<span class="chip ${f==='outside'?'clay':'green'}">${flagLabel[f]}</span>`).join('')||'<span class="chip clay">先問入場條件</span>'
function reports(){
 const issue=issues[0]
 return ` <section class="section wrap" aria-labelledby="weekly-title"><div class="sec-head"><div><p class="eyebrow">日報・週報・月報</p><h2 id="weekly-title">育兒報導</h2></div><a class="ghost" href="weekly.html">全部報導${icon('arrow',16)}</a></div>
 <div style="display:grid;gap:16px">
 <a class="issue-card" href="daily-2026-12-30.html"><span class="issue-no"><b>日報</b></span><span><time>2026.12.30</time><h3>新北補發兒童補助，存摺上怎麼看？</h3><p>查對補發金額、看懂輪狀病毒疫苗的月齡上限，再看高雄公托換手與桃園親子活動。</p></span><span class="btn outline">${icon('book',18)}閱讀日報</span></a>
 <a class="issue-card" href="${issue.href}"><span class="issue-no"><b>週報</b></span><span><time>${issue.date}</time><h3>${issue.title}</h3><p>${issue.summary}</p></span><span class="btn outline">${icon('book',18)}閱讀週報</span></a>
 <a class="issue-card" href="monthly-2026-11.html"><span class="issue-no"><b>月報</b></span><span><time>2026.11</time><h3>托嬰還是找保母？先算進接送和請假的時間</h3><p>11 月育兒回顧，從送托、奶瓶清洗機到兩寶出遊，整理幼兒疫苗與小一入學時程。</p></span><span class="btn outline">${icon('book',18)}閱讀月報</span></a>
 </div></section>`
}
function home(){
 const ids=entries.map((_,i)=>i)
 const of=g=>ids.filter(i=>entries[i][0]===g)
 const day=Math.floor((Date.now()+288e5)/864e5)
 const plays=of('一起玩'), at=(day+offset)%plays.length, pick=plays[at]
 const others=[1,2].map(k=>plays[(at+k)%plays.length]).filter(i=>i!==pick)
 const list=typeof hotels==='undefined'?[]:hotels
 const latest=list.map(h=>h.checked).sort().pop()||''
 const count=f=>list.filter(h=>h.flags.includes(f)).length
 const featured=list.length?[...new Set([0,1,2].map(k=>list[(day+k*Math.ceil(list.length/3))%list.length]))]:[]
 const stageTile=s=>`<a class="age ${s.idx<=13?'a1':'a2'}" href="#${s.code}"><span class="age-ico">${icon(s.idx<=13?'baby':'child',26)}</span><span><b>${s.title}</b><span>${s.summary} · ${ageCount(s.age)} 則</span></span>${icon('arrow')}</a>`
 const ageCount=a=>ids.filter(i=>entries[i][1]===a&&entries[i][0]!=='親子飯店').length
 const mine=saved.map(n=>entries.findIndex(e=>e[2]===n)).filter(i=>i>=0)
 return `<section class="hero wrap" aria-labelledby="hero-title"><div><p class="eyebrow">台灣家長的育兒研究室</p><h1 id="hero-title">陪孩子長大，<br>讓日常<em>輕鬆一點</em></h1><p class="lead">寶寶和中班孩子怎麼一起玩、情緒卡住時可以說什麼、成長該留意什麼，還有查過官方資料的親子飯店。免費閱讀，不用註冊。</p>
 <div class="actions"><a class="primary" href="hotels.html">${icon('house',18)}找親子飯店</a><a class="outline" href="#today">今天玩什麼</a></div>
 <ul class="trust">${list.length?`<li>${icon('check',18)}${list.length} 間飯店附官方來源</li><li>${icon('clock',18)}最近查核 ${latest}</li>`:''}<li>${icon('heart',18)}收藏只存在你的裝置</li></ul></div>
 <figure class="hero-art"><picture><source type="image/webp" srcset="picnic-760.webp 760w, picnic-1200.webp 1200w" sizes="(max-width:860px) 100vw, 50vw"><img src="picnic-1200.jpg" width="1200" height="800" alt="爸爸陪兩個孩子在草地上玩躲貓貓的插畫" fetchpriority="high"></picture><figcaption><button onclick="openCard(0)">${icon('sun',18)}兩寶一起玩躲貓貓</button></figcaption></figure></section>

 <section class="section wrap" aria-labelledby="ages-title"><div class="sec-head"><div><p class="eyebrow">依年齡看</p><h2 id="ages-title">孩子現在幾歲？</h2></div></div>
 <div class="ages"><a class="age a1" href="#baby"><span class="age-ico">${icon('baby',26)}</span><span><b>9 個月寶寶</b><span>咿呀對話、分離焦慮、托嬰觀察 · ${ageCount('9 個月')} 則</span></span>${icon('arrow')}</a>
 ${stageGuides.slice(0,3).map(stageTile).join('')}
 <a class="age a2" href="#kid"><span class="age-ico">${icon('child',26)}</span><span><b>5 歲中班</b><span>輸贏情緒、說故事、扮家家酒 · ${ageCount('5 歲')} 則</span></span>${icon('arrow')}</a>
 ${stageGuides.slice(3).map(stageTile).join('')}
 <a class="age a3" href="#both"><span class="age-ico">${icon('users',26)}</span><span><b>兩寶一起</b><span>一個大人顧兩個孩子的玩法 · ${ageCount('兩寶一起')} 則</span></span>${icon('arrow')}</a></div></section>

 <section class="section wrap" id="today" aria-labelledby="today-title"><div class="sec-head"><div><p class="eyebrow">今日親子互動</p><h2 id="today-title">今晚花 10 分鐘，一起玩這個</h2></div><button class="ghost" onclick="shuffle()">${icon('refresh',18)}換一個</button></div>
 <div class="today"><div class="today-main"><p class="meta">${chips(pick)}</p><h3>${entries[pick][2]}</h3><p>${entries[pick][3]}</p>
 <ol class="today-steps">${entries[pick][4].slice(0,3).map(([h,p])=>`<li><div><b>${h}</b><span>${p}</span></div></li>`).join('')}</ol>
 <div class="actions"><button class="primary" onclick="openCard(${pick})">看完整玩法</button><button class="outline" aria-pressed="${liked(pick)}" onclick="toggle(${pick})">${heart(liked(pick))}${liked(pick)?'已收藏':'收藏'}</button></div></div>
 <div class="today-side"><h4>也可以試試</h4>${others.map(i=>`<button class="mini" onclick="openCard(${i})">${icon('play',20)}<span><span class="tagline">${entries[i][1]}</span><b>${entries[i][2]}</b><span>${entries[i][3]}</span></span></button>`).join('')}<a class="ghost" href="#play">看全部玩法${icon('arrow',16)}</a></div></div></section>

 ${list.length?`<section class="section wrap" aria-labelledby="lab-title"><div class="lab"><div class="lab-top"><div><p class="eyebrow">親子飯店研究室</p><h2 id="lab-title">帶兩寶出門，先查清楚再訂</h2><p class="lead">適合幾歲、下雨能不能玩、退房後能待多久、費用怎麼算。每間都附官方來源和查核日期。</p></div>
 <dl class="stats"><div><dt>間飯店</dt><dd>${list.length}</dd></div><div><dt>個地區</dt><dd>${new Set(list.map(h=>h.region)).size}</dd></div><div><dt>間有嬰幼兒專區</dt><dd>${count('baby')}</dd></div><div><dt>間退房後可用設施</dt><dd>${count('late')}</dd></div></dl></div>
 <div class="quick"><a href="hotels.html?need=baby">${icon('baby',18)}嬰幼兒專區</a><a href="hotels.html?need=half">${icon('rain',18)}雨天半日</a><a href="hotels.html?need=early">${icon('enter',18)}入房前可用設施</a><a href="hotels.html?need=late">${icon('exit',18)}退房後可用設施</a></div>
 <div class="lab-cards">${featured.map(h=>`<a class="lab-card" href="hotels.html?hotel=${h.id}">${regionArt(h.region)}<div><small>${h.region} · ${h.area}</small><b>${h.name}</b><p>${h.title}</p><span class="chips">${hotelChips(h)}</span></div></a>`).join('')}</div>
 <div class="more"><a href="hotels.html">進入研究室，比較 ${list.length} 間飯店${icon('arrow',18)}</a></div></div></section>`:''}

 ${reports()}

 <section class="section wrap" aria-labelledby="feel-title"><div class="sec-head"><div><p class="eyebrow">孩子情緒與行為</p><h2 id="feel-title">卡住的時候，可以這樣說</h2></div><a class="ghost" href="#feel">全部情境${icon('arrow',16)}</a></div>
 <div class="rows">${of('懂情緒').slice(0,4).map(rowitem).join('')}</div></section>

 <section class="section wrap" aria-labelledby="grow-title"><div class="sec-head"><div><p class="eyebrow">成長注意事項</p><h2 id="grow-title">這個年紀，可以留意什麼？</h2></div><a class="ghost" href="#grow">全部提醒${icon("arrow",16)}</a></div>
 <div class="grow">${of('成長提醒').slice(0,3).map(growcard).join('')}</div>
 <p class="medical">${icon('alert',18)}<span>分齡資訊參考 CDC 發展指標，供日常觀察，不是診斷。若有疑慮或孩子失去原有能力，請及早與兒科醫師討論。</span></p></section>

 <section class="section wrap" aria-labelledby="mine-title"><div class="savedbox"><div><b id="mine-title">${mine.length?`我的收藏 · ${mine.length} 則`:'我的收藏'}</b>${mine.length?`<div class="savedlist">${mine.slice(0,4).map(i=>`<button onclick="openCard(${i})">${entries[i][2]}</button>`).join('')}</div>`:'<p>看到想留著的內容，按愛心就能收進這裡。不用註冊，只存在這個瀏覽器。</p>'}</div><a class="${mine.length?'primary':'outline'}" href="#saved">${heart(mine.length>0)}${mine.length?'查看全部收藏':'打開收藏'}</a></div></section>`
}
function inner(){
 const byAge=Object.hasOwn(ageOf,page)
 const ids=entries.map((_,i)=>i).filter(i=>page==='saved'?liked(i):byAge?entries[i][1]===ageOf[page]&&entries[i][0]!=='親子飯店':entries[i][0]===pages[page]&&(!daily||Family.accepts(entries[i])))
 const key=byAge?0:1
 const choices=['全部',...new Set(ids.map(i=>entries[i][key]))]
 if(!choices.includes(filter))filter='全部'
 const shown=ids.filter(i=>filter==='全部'||entries[i][key]===filter)
 return `<div class="wrap"><div class="page-head"><p class="crumb"><a href="#home">首頁</a> / ${byAge?'依年齡':'分類'}</p><h1>${pages[page]}</h1><p class="hint">${tips[page]}</p>${byAge?ageNav():""}</div>`+
 (['hotel','saved'].includes(page)?`<div class="toolbar"><a class="primary" href="hotels.html${page==='saved'?'?need=saved':''}">${icon('house',18)}${page==='saved'?'在研究室看收藏的飯店':'開啟親子飯店研究室'}</a></div>`:'')+
 (page==='saved'||choices.length<3?'':`<div class="filter scroll" role="group" aria-label="篩選">${choices.map(v=>`<button class="${v===filter?'active':''}" aria-pressed="${v===filter}" onclick="selectAge('${v}')">${v}</button>`).join('')}</div>`)+
 (ids.length?`<div class="grid">${shown.map(card).join('')}</div>`:page!=='saved'?`<p class="empty">還沒有符合設定的內容。可調整上方年齡或查看<a href="#guide">分齡指南</a>。</p>`:`<div class="empty"><b>還沒有收藏</b><p>點卡片上的愛心，就能把喜歡的內容留在這裡。</p><a class="primary" href="#home">看看今日靈感</a></div>`)+
 (page==='grow'?`<p class="medical">${icon('alert',18)}<span>若發展有疑慮或孩子失去原有能力，請及早與兒科醫師討論。</span></p>`:'')+
 (page==='hotel'?`<details class="notice"><summary>訂房前，打電話確認這 5 件事</summary>${['嬰兒床、澡盆是否已保留？','兩個年齡能一起進遊戲區嗎？需要幾位大人？','下雨時哪些室內設施照常開放？','入住前、退房後能使用設施嗎？有清場時段嗎？','中班孩子的早餐、備品和活動要加多少錢？'].map(q=>'<label><input type="checkbox"> '+q+'</label>').join('')}</details>`:'')+'</div>'
}
function render(){
 page=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'home'
 const initial=Object.hasOwn(groups,page)?page:null
 if(initial)page="home"
 const top=[['home','首頁','#home','house'],...Object.entries(groups).map(([key,[title,glyph]])=>[key,title,'#'+key,glyph]),['weekly','育兒報導','weekly.html','grow']]
 function nav(mobile){
  const expand=initial&&daily&&mobile===window.matchMedia('(max-width:760px)').matches
  return top.map(args=>navItem(...args,mobile,expand?initial:null)).join('')
 }
 $('#nav').innerHTML=nav(false)
 $('#tabbar').innerHTML=nav(true)
 const n=saved.filter(x=>entries.some(e=>e[2]===x)).length
 $('#savedCount').textContent=n?String(n):''
 $('.saved').classList.toggle('active',page==='saved')
 const body=daily&&Object.hasOwn(daily.pages,page)?daily.view(page):page==='home'?(daily&&Family.active?daily.home()+reports():home()):inner()
 $('main').innerHTML=(daily?Family.controls():'')+body
 if(daily){
 Family.bind(()=>{filter='全部';if(Object.hasOwn(ageOf,page))location.hash='home';else render()})
 daily.bind(page)
 if(!dialog.open&&location.hash.startsWith("#card-")){
  const i=entries.findIndex(e=>cardSlugs[e[2]]===location.hash.slice(1))
  if(i>=0)openCard(i)
 }
 }
}
dialog.onclose=()=>{if(!dialog.open&&location.hash.startsWith('#card-'))history.replaceState(null,'',location.pathname)}
window.onhashchange=()=>{dialog.close();filter='全部';render();if(!location.hash.startsWith('#today'))scrollTo(0,0)}
render()


