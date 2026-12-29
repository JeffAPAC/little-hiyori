// Keep old bookmark keys. The lab is the single live source for hotel cards.
if(typeof hotels!=='undefined'){
 for(const h of hotels){
 const old=entries.findIndex(e=>e[0]==='親子飯店'&&e[2]===h.name)
 const item=['親子飯店',h.region,h.name,h.title,[['5 歲',h.kid],['9 個月',h.baby],['編輯安排',h.plan]],h.sources[0][1],h.id]
 if(old<0)entries.push(item);else entries[old]=item
 }
}
const $=s=>document.querySelector(s)
const heart=on=>`<svg width="21" height="21" viewBox="0 0 24 24" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9"><path d="M12 21S2 14.5 2 8a5.4 5.4 0 0 1 10-2.5A5.4 5.4 0 0 1 22 8c0 6.5-10 13-10 13Z"/></svg>`
$('.heart').innerHTML=heart(false)
const pages={home:'首頁',hotel:'親子飯店',play:'一起玩',feel:'懂情緒',grow:'成長提醒',saved:'我的收藏'}
const art=[
'<path d="M9 55V20H62V55Z" fill="#ffcf75"/><path d="M3 22L35 4L69 22Z" fill="#da7448"/><path d="M29 55V40q7-9 14 0v15" fill="#fff9e7"/><path d="M18 29h5m10 0h5m10 0h5" stroke="#568898" stroke-width="7"/><path d="M69 54V39" stroke="#705737"/><ellipse cx="69" cy="32" rx="10" ry="14" fill="#649368"/>',
'<g transform="rotate(-10 27 38)"><rect x="6" y="29" width="29" height="27" rx="3" fill="#69a495"/><path d="M3 29L20 7L38 29Z" fill="#f28d62"/><circle cx="20" cy="42" r="6" fill="#fff2cf"/></g><circle cx="53" cy="41" r="17" fill="#ffbd46"/><path d="M39 31Q60 28 63 54M46 56Q48 39 64 29" stroke="white" fill="none" stroke-width="3"/>',
'<path d="M38 56Q-6 31 10 13Q23 1 38 19Q54 0 68 14Q83 33 38 56" fill="#f39374"/><path d="M28 27v4m19-4v4m-15 5q6 7 12 0" stroke="#60392a" stroke-width="3.4" stroke-linecap="round" fill="none"/>']
let saved=[],filter='全部',page,offset=0
try{saved=JSON.parse(localStorage.getItem('hiyori-v1')||'[]')}catch{}
const liked=i=>saved.includes(entries[i][2])
const dialog=$('dialog')
function toggle(i){
 saved=liked(i)?saved.filter(x=>x!==entries[i][2]):saved.concat(entries[i][2])
 try{localStorage.setItem('hiyori-v1',JSON.stringify(saved))}catch{}
 render()
 if(dialog.open)openCard(i)
}
function card(i,icon=-1){
 const [group,age,name,desc]=entries[i]
 return `<article class="card"><button onclick="openCard(${i})">${icon<0?'':'<svg class="art" viewBox="0 0 82 64">'+art[icon]+'</svg>'}<span class="tag">${group}　·　${age}</span><h3>${name}</h3><p>${desc}</p></button><button class="fav" aria-label="收藏${name}" aria-pressed="${liked(i)}" onclick="toggle(${i})">${heart(liked(i))}</button></article>`
}
function openCard(i){
 const [group,age,name,desc,notes,url]=entries[i]
 $('#story').innerHTML=`<span class="tag">${group}　·　${age}</span><h2>${name}</h2><p>${desc}</p>`+notes.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')+
 (group==='親子飯店'?`<a href="hotels.html?hotel=${entries[i][6]}">看這間的時段、陪同與費用</a><p class="notice">行程為編輯建議。設施、費用與年齡限制請以入住日公告為準。</p>`:'')+
 (url?`<a target="_blank" rel="noopener" href="${url}">${group==='親子飯店'?'查看飯店官方設施說明':'查看 CDC 發展指標'}</a>`:'')+
 `<div class="actions"><button class="outline" onclick="toggle(${i})">${heart(liked(i))} ${liked(i)?'取消收藏':'加入收藏'}</button>${group==='一起玩'?'<button class="primary" onclick="nextGame('+i+')">換個玩法</button>':''}</div>`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
function nextGame(i){
 const ids=entries.map((e,j)=>e[0]==='一起玩'&&(page!=='play'||filter==='全部'||e[1]===filter)?j:-1).filter(j=>j>=0)
 openCard(ids[(ids.indexOf(i)+1)%ids.length])
}
function selectAge(age){filter=age;render()}
const tips={play:'選個現在有精神玩的遊戲。跟著孩子的反應走，不必玩到最後一步。',feel:'每個孩子的氣質不同。從剛才發生的事開始看，試一句今天用得上的話。',grow:'發展指標是觀察線索。若有疑慮、尚未達到指標或原有能力退步，請及早和兒科醫師討論。',hotel:'各地住宿筆記。更多地區、退房後時段和費用試算，請到親子飯店研究室。',saved:'收藏保存在這個瀏覽器，清除網站資料後會移除。'}
window.onpageshow=()=>{try{saved=JSON.parse(localStorage.getItem('hiyori-v1')||'[]')}catch{};render()}
function render(){
 page=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'home'
 $('nav').innerHTML=Object.entries(pages).slice(0,-1).map(([k,v])=>`<a class="${page===k?'active':''}" href="${k==='hotel'?'hotels.html':'#'+k}">${v}</a>`).join('')
 $('.saved').classList.toggle('active',page==='saved')
 let ids=entries.map((_,i)=>i)
 const main=$('main')
 if(page==='home'){
 const day=Math.floor((Date.now()+28800000)/86400000)
 const pick=g=>{const list=ids.filter(i=>entries[i][0]===g);return list[(day+offset)%list.length]}
 main.innerHTML=`<section class="hero"><div class="intro"><div class="meta">✦　5 歲中班　＋　9 個月寶寶</div><h1>今天，陪孩子<br><em>玩點什麼？</em></h1><p>從放學後的十分鐘，到週末的親子小旅行，<br>一起找到適合兩個孩子的玩法。</p><div class="actions"><button class="primary" onclick="openCard(0)">一起玩躲貓貓</button><button class="outline" onclick="location.href='hotels.html'">找親子飯店</button></div></div><img src="picnic.png" alt="爸爸陪兩個孩子在草地上玩躲貓貓"></section>
 <a class="weekly" href="weekly-2026-12-30.html"><span>小日和週報　·　001</span><b>兩個孩子，一本書怎麼玩？</b><u>閱讀本期</u></a><div class="row"><h2>今天的親子靈感</h2><button onclick="offset++;render()">↻　換一組</button></div><div class="grid feature">${['親子飯店','一起玩','懂情緒'].map((g,i)=>card(pick(g),i)).join('')}</div><div class="row"><h2>這個年紀，留意什麼？</h2></div><div class="grid">${ids.filter(i=>entries[i][0]==='成長提醒').map(i=>card(i)).join('')}</div>`
 return
 }
 ids=ids.filter(i=>page==='saved'?liked(i):entries[i][0]===pages[page])
 const choices=['全部',...new Set(ids.map(i=>entries[i][1]))]
 main.innerHTML=`<h1 class="page">${pages[page]}</h1><p class="hint">${tips[page]}</p>`+
 (['hotel','saved'].includes(page)?'<a class="primary" href="hotels.html">開啟親子飯店研究室</a>':'')+
 (page==='saved'?'':`<div class="row"><div class="filter">${choices.map(age=>`<button class="${age===filter?'active':''}" onclick="selectAge('${age}')">${age}</button>`).join('')}</div></div>`)+
 (ids.length?`<div class="grid">${ids.filter(i=>filter==='全部'||entries[i][1]===filter).map(i=>card(i)).join('')}</div>`:'<div class="notice">還沒有收藏。點選卡片的愛心，就能把喜歡的內容留在這裡。　<a href="#home">看看今日靈感</a></div>')+
 (page==='hotel'?`<details class="notice"><summary>訂房前，打電話確認這 5 件事</summary>${['嬰兒床、澡盆是否已保留？','兩個年齡能一起進遊戲區嗎？需要幾位大人？','下雨時哪些室內設施照常開放？','入住前、退房後能使用設施嗎？有清場時段嗎？','中班孩子的早餐、備品和活動要加多少錢？'].map(q=>'<label><input type="checkbox"> '+q+'</label>').join('')}</details>`:'' )
}
window.onhashchange=()=>{dialog.close();filter='全部';render();scrollTo(0,0)}
render()
