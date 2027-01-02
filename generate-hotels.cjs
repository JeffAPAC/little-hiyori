// Run node generate-hotels.cjs from the repository root.
const fs=require('node:fs'),vm=require('node:vm')
function build(hotels,criteria){
 const base='https://kidlabtw.com/'
 const areas=[
 ['宜蘭','yilan','雨天球池、清場與午睡','想排兩輪遊戲，可先看松風的三場時段和礁溪福朋的午間清潔時間。孩子還在中班，先排除蘭陽烏石港為 6–12 歲設計的球池。'],
 ['台北','taipei','遊戲室或房內積木牆','想少走動，可先看美麗信指定房型。想玩喜來登手拉手樂園，先問房型優先權。若只需要嬰兒床，訂房時也要確認四人是否能同住。'],
 ['新北','new-taipei','退房後行程與親子房','想把活動排到第二天，可比較野柳與三峽的退房權益。板橋凱撒的停車時間與遊戲設施無關。想讓中班孩子扮店長，先看淡水蘊泉庄。'],
 ['桃園','taoyuan','室內放電和短場遊戲','多段活動可從名人堂與南方莊園開始。只想玩一小時，可看中壢福容徠旅。往龍潭看石門水庫時，別把季節性泳池列入冬天備案。'],
 ['新竹','hsinchu','嬰兒專區、沙坑與桌遊','煙波湖濱有明列年齡的嬰幼兒區，清場時間要再確認。國賓沙坑採一大一小，若只有一位大人，可優先詢問老爺可借回房的桌遊。'],
 ['苗栗','miaoli','空橋樂園與生態教室','頭份尚順先量身高、核對票種。想讓行程安靜一點，可比較苑裡的閱讀區和觀景台。三義西湖的教室要看維護公告。'],
 ['台中','taichung','房內遊具與樂園加價','同樣想玩球池，芭蕾要先選對房型，清新要避開週一清潔。鳳凰的星際樂園另計成人票，拿到住宿報價記得把陪同者算進去。']
 ]
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const nav='<nav class="guides" aria-label="地區住宿指南">'+areas.map(([r,k])=>`<a href="hotels-${k}.html">${r}親子飯店</a>`).join('')+'</nav>'
 const method=`<details class="notice" id="rating"><summary>100 分怎麼算？為什麼各館分母不同？</summary><p>這是兩寶家庭的編輯評估。只加總有證據的項目，例如 18 / 35 代表目前能評的項目滿分為 35。分母不同時請比較單項，勿換算排名。未評不扣分，備品不等於嬰兒專區。</p>${criteria.map(([n,m,d])=>`<p><b>${n}（${m}）</b> ${d}</p>`).join('')}<p>預算分只在試算器顯示，不寫入飯店分數。未實住或電話確認。</p></details>`
 const pages={}
 for(const [r,k,topic,intro] of areas){
 const list=hotels.filter(h=>h.region===r),file=`hotels-${k}.html`,url=base+file
 const title=`${r}親子飯店 ${list.length} 間｜${topic}｜小日和`
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'CollectionPage',url,name:title,inLanguage:'zh-Hant-TW',mainEntity:{'@type':'ItemList',numberOfItems:list.length,itemListElement:list.map((h,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Hotel',name:h.name,url:base+'hotel-'+h.id+'.html'}}))}},
 {'@type':'BreadcrumbList',itemListElement:[['首頁',''],['親子飯店研究室','hotels.html'],[r+'親子飯店',file]].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:base+u}))}]}
 pages[file]=`<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${intro}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${intro}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${base}og-cover.jpg">
<link rel="icon" href="favicon.svg"><link rel="stylesheet" href="style.css?v=006"><link rel="stylesheet" href="hotels.css?v=11">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body><div class="site-head" id="kidlab-header" style="position:sticky;top:0;z-index:40;background:#fbf8f1;border-bottom:1px solid #e3e6da"><a href="index.html">小日和｜親子研究室</a></div><script src="site-nav.js?v=6"></script><main class="guide"><nav><a href="index.html">小日和</a> ／ <a href="hotels.html">親子飯店研究室</a> ／ ${r}</nav>
<h1>${r}親子飯店 ${list.length} 間<br>${topic}</h1><p>${intro}</p>
<a class="primary" href="hotels.html?area=${encodeURIComponent(r)}">篩選及比較${r}住宿</a>
<nav class="guides" aria-label="跳至飯店">${list.map(h=>`<a href="#${h.id}">${esc(h.name)}</a>`).join('')}</nav>
${method}
${list.map(h=>`<article id="${h.id}"><small>${r}・${esc(h.area)} ／ 來源查核 ${h.checked}</small><h2>${esc(h.name)}</h2><strong>${esc(h.title)}</strong>
${[['9 個月',h.baby],['5 歲',h.kid],['陪同限制',h.adult],['時段',h.time],['退房後',h.late||'待確認'],['費用',h.fee],['建議玩法',h.plan]].map(([n,v])=>`<p><b>${n}</b>　${esc(v)}</p>`).join('\n')}
<p class="scoreline">編輯評估 · ${criteria.flatMap(([n,m],i)=>h.points[i]===null?[]:[n+' '+h.points[i]+'/'+m]).join(' · ')||'暫無足夠資料'}</p>
<small>${h.sources.map(([label,u])=>`<a href="${esc(u)}">${esc(label)}</a>`).join(' ／ ')} · 入住前請確認最新公告</small>
<a href="hotel-${h.id}.html">查看${esc(h.name)}評分與來源 →</a></article>`).join('\n')}
<h2>其他地區指南</h2>${nav}</main></body></html>\n`
 }
 return {pages,nav,method}
}
const {hotels,criteria}=vm.runInNewContext(fs.readFileSync('hotels-data.js','utf8')+'\n;({hotels,criteria})')
function render(hotels,criteria,regional,data){
 const {rates,posts,checked}=data,base='https://kidlabtw.com/',out={}
 const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 const hotel=id=>hotels.find(h=>h.id===id),file=id=>'hotel-'+id+'.html'
 const link=(u,t)=>`<a href="${e(u)}">${e(t)}</a>`
 const local=id=>link(file(id),hotel(id).name)
 const cost=n=>'NT$'+n.toLocaleString('en-US')
 function page(path,title,desc,content,crumb,entity,script=''){
 const url=base+path
 const json={'@context':'https://schema.org','@graph':[
 {'@type':'WebPage',name:title,url,description:desc,inLanguage:'zh-Hant-TW',mainEntity:entity},
 {'@type':'BreadcrumbList',itemListElement:crumb.map(([n,p],i)=>({'@type':'ListItem',position:i+1,name:n,item:base+p}))}]}
 out[path]=`<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}｜小日和</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}og-cover.jpg">
<link rel="icon" href="favicon.svg"><link rel="stylesheet" href="style.css?v=006"><link rel="stylesheet" href="hotels.css?v=11">
<script type="application/ld+json">${JSON.stringify(json).replaceAll('<','\\u003c')}</script></head>
<body><div class="site-head" id="kidlab-header" style="position:sticky;top:0;z-index:40;background:#fbf8f1;border-bottom:1px solid #e3e6da"><a href="index.html">小日和｜親子研究室</a></div><script src="site-nav.js?v=6"></script><main class="guide research"><nav>${crumb.slice(0,-1).map(([n,u])=>link(u,n)).join(' ／ ')}</nav>
${content}
<footer><p>小日和親子研究室 · ${link('hotels.html','50 間親子飯店')} ／ ${link('hotel-prices.html','平假日比價')} ／ ${link('hotel-parents.html','家長經驗')}</p><small>公開資料查核 ${checked}。未電話確認或實地入住，請以入住日書面報價與館方規定為準。</small></footer></main>${script}${content.includes('data-sale-end=')?'<script src="hotel-sale.js?v=1"></script>':''}</body></html>\n`
 }
 const home=[['小日和','index.html'],['親子飯店研究室','hotels.html']]
 const rate=x=>`<article${rates.find(t=>t.id===x.id)===x?` id="price-${x.id}"`:""}${x.saleEnd?` data-sale-end="${e(x.saleEnd)}"`:''}><small>${x.saleEnd?`<strong>${x.status==='歷史價'?'歷史價｜銷售已截止':'銷售至 '+e(x.saleEnd)}</strong>`:x.status} · ${local(x.id)}</small><h3>${e(x.label)}</h3><div class="duo"><span>平日<b>${cost(x.a)}</b></span><span>假日<b>${cost(x.b)}</b></span></div>
 <p class="scoreline">${x.b===x.a?"平假日同價":`假日多 ${cost(x.b-x.a)}（+${((x.b/x.a-1)*100).toFixed(1)}%）`}</p><p>${e(x.note)}</p>${x.links.map((u,i)=>link(u,'價格依據 '+(i+1))).join(' ／ ')}</article>`
 const quote=x=>`<p>${e(x.body)} ${link(x.url,x.platform+' 原文 · '+x.date)}</p>`
 const voices='公開貼文為作者自述，未核驗身分或訂房。較早的體驗只用來提醒訂房問題，不計入分數。Dcard 未顯示可核刊日，Threads 本次未取得可核原文。'
 for(const h of hotels){
 const path=file(h.id),area=Object.keys(regional.pages).find(k=>regional.pages[k].includes('id="'+h.id+'"'))
 const relevant=rates.filter(x=>x.id===h.id),reviews=posts.filter(x=>x.ids.includes(h.id))
 const facts=[h.kid,h.baby,h.kid,h.proof||h.plan,'請用同一天的全家含稅報價試算。',h.fee,h.time+' '+h.late,h.fee]
 const why=criteria.map(([n,m],i)=>`<div><dt>${n} <b>${h.points[i]===null?(i===4?'自填':'待確認'):h.points[i]+' / '+m}</b></dt><dd>${e(h.evidence?.[i]||(i===4||h.points[i]!==null?facts[i]:'未找到足夠的適用資料，不計分。'))}</dd></div>`).join('')
 const title=h.name+'親子住宿｜'+h.title,desc=h.region+h.area+'・'+h.name+'。'+h.kid+h.baby
 const other=hotels.filter(x=>x.region===h.region&&x.id!==h.id).slice(0,3)
 page(path,title,desc,`<small>${h.region} · ${h.area}　查核 ${h.checked}</small>
 <h1>${e(h.name)}</h1><p class="lead">${e(h.title)}</p>
 <nav class="guides">${link('hotels.html?hotel='+h.id,'加入比較或收藏')}${link('#scores','評分依據')}${link('#cost','房價與費用')}${reviews.length?link('#parents','家長心得'):''}</nav>
 <section class="focus"><h2>兩個年齡，怎麼安排？</h2><p><b>9 個月</b>　${e(h.baby)}</p><p><b>5 歲</b>　${e(h.kid)}</p><p><b>一人帶兩寶</b>　${e(h.adult)}</p></section>
 <h2>${h.flags.includes('half')?'雨天半日提案':'入住安排'}</h2>
 <p>${e(h.plan)}</p><p>時段與限制　${e(h.time)}</p><p>退房後　${e(h.late||(h.id==='fame'?'享饗食旅專案不可使用。':'未確認，請先詢問可用區域與截止時間。'))}</p>
 <h2 id="cost">房價與費用</h2><p>${e(h.fee)}</p>${relevant.map(rate).join('')||'<p>尚無可核對的平假日價差，請索取相同房型、餐別和入住人數的報價。</p>'}
 ${link('hotel-prices.html#calc','用自己的報價比較每小時成本 →')}
 <h2 id="scores">各項分數怎麼來？</h2><p>僅計有資料的條件。專案或房型不同時，請逐項比對。雨天與喘息為編輯判斷。</p>
 <dl class="grounds">${why}</dl>${regional.method}
 <h2>官方查核來源</h2><ul>${h.sources.map(([l,u])=>`<li>${link(u,l)}</li>`).join('')}</ul>
 <h2 id="parents">家長經驗</h2>${reviews.map(quote).join('')||'<p>尚未收錄能核對分館的家長原文。</p>'}
 ${reviews.length?'<small>'+voices+'</small>':''}
 <h2>同區再比較</h2><nav class="guides">${other.map(x=>local(x.id)).join('')}</nav>`,[...home,[h.region+'指南',area],[h.name,path]],{'@type':'Hotel',name:h.name,url:base+path,description:desc})
 }
 const form=`<section class="focus" id="calc"><h2>用實際報價算 CP 值</h2><p>兩份報價請用同一天、同人數、同餐別與取消條件。請填一晚全家費用，含稅及服務費，已含項目填 0。可玩時數要扣掉清場、午睡及不適齡設施。</p>
 <div class="duo">${['甲','乙'].map(n=>`<fieldset><legend>方案${n}</legend><label>飯店<select>${hotels.map(h=>`<option>${e(h.name)}</option>`).join('')}</select></label>${['含稅房價','兒童及餐食','遊樂及停車','折扣','全家可玩時數'].map((s,i)=>`<label>${s}<input type="number" required min="${i===4?0.5:0}" max="${i===4?48:10000000}" step="${i===4?0.5:1}" value="${i===0||i===4?'':0}"></label>`).join('')}<output></output></fieldset>`).join('')}</div><p aria-live="polite" id="decision">請填入兩筆報價和時數。</p><small>全家總額除以有效玩樂小時，數值越低，每小時花費越少。試算僅留在本頁。</small></section>`
 page('hotel-prices.html','親子飯店平假日房價與 CP 值試算','比較親子住宿平日、週六價差，核對服務費、兒童早餐與遊戲門票，試算兩份全家報價。',`<h1>住週六，會多花多少？</h1><p>查核 ${checked} · 每房一晚，金額為新台幣。以下為公告或試算快照，未查即時空房。相同方案才算平假日差額，勿跨房型按價格排名。</p><nav class="guides">${link('#calc','輸入我的報價')}${link('#list','查看價格')}${link('#archive','舊券紀錄')}</nav>
 <section class="focus"><h2>兩大兩小，晚餐值多少？</h2><p>以 2027/3/10（三）或 3/13（六）入住瓏山林，5 歲加床、9 個月免費，假設相同房型能套用直訂條件。兩天的一泊二食都比含早餐多 4,080 元。若全家外食加交通低於這筆錢，選含早餐較省。嬰兒餐與可訂房型仍須確認。</p><p>台中鳳凰同樣加購星際樂園，有窗房多 500 元。若白天都在遊戲室，省下的房差只比一家四口入場費少 50 元。</p></section>
 <h2 id="list">公告價與條件試算</h2><p>通路快照請先確認可售日及稅費。選飯店可跳至該館的價格或舊券紀錄。</p><nav class="guides">${[...new Set(rates.map(x=>x.id))].map(id=>link("#price-"+id,hotel(id).name)).join("")}</nav>${rates.filter(x=>!['歷史價','持券限定'].includes(x.status)).map(rate).join('')}
 ${form}<h2 id="archive">歷史價、資格限制與持券紀錄</h2><p>不適用一般新訂房。含歷史團購、員工限定與既有票券。</p>${rates.filter(x=>['歷史價','持券限定'].includes(x.status)).map(rate).join('')}`,[...home,['房價比較','hotel-prices.html']],{'@type':'Article',headline:'親子飯店平假日房價比較'},'<script src="hotel-cost.js?v=1"></script>')
 page('hotel-parents.html','親子飯店家長實住心得整理','從公開家長原文看兩寶同行、停車距離、遊戲區分齡與雨天動線。',`<h1>家長住過後，會多問哪件事？</h1><p>${new Set(posts.map(x=>x.url)).size} 篇公開原文，同一篇提及多館只計一次。${voices}</p>`+hotels.filter(h=>posts.some(x=>x.ids.includes(h.id))).map(h=>`<article><h2>${local(h.id)}</h2>${posts.filter(x=>x.ids.includes(h.id)).map(quote).join('')}<p class="scoreline">訂房前確認　${e(h.adult)}</p></article>`).join(''),[...home,['家長經驗','hotel-parents.html']],{'@type':'Article',headline:'親子飯店家長經驗'})
 return out
}
const output=build(hotels,criteria)
output.details=render(hotels,criteria,output,JSON.parse(fs.readFileSync('hotel-research.json','utf8')))
if(require.main===module){
 for(const [path,body] of Object.entries(output.details))fs.writeFileSync(path,body)
 for(const [path,body] of Object.entries(output.pages))fs.writeFileSync(path,body)
 const path='hotels.html',src=fs.readFileSync(path,'utf8')
 fs.writeFileSync(path,src.replace(/<!-- guides -->[\s\S]*?<!-- end guides -->/,()=>'<'+ '!-- guides -->'+output.method+output.nav+'<!-- end guides -->'))
}
module.exports=output
