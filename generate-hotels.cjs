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
 {'@type':'CollectionPage',url,name:title,inLanguage:'zh-Hant-TW',mainEntity:{'@type':'ItemList',numberOfItems:list.length,itemListElement:list.map((h,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Hotel',name:h.name,url:url+'#'+h.id}}))}},
 {'@type':'BreadcrumbList',itemListElement:[['首頁',''],['親子飯店研究室','hotels.html'],[r+'親子飯店',file]].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:base+u}))}]}
 pages[file]=`<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${intro}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${intro}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${base}og-cover.jpg">
<link rel="icon" href="favicon.svg"><link rel="stylesheet" href="style.css?v=006"><link rel="stylesheet" href="hotels.css?v=10">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body><main class="guide"><nav><a href="index.html">小日和</a> ／ <a href="hotels.html">親子飯店研究室</a> ／ ${r}</nav>
<h1>${r}親子飯店 ${list.length} 間<br>${topic}</h1><p>${intro}</p>
<a class="primary" href="hotels.html?area=${encodeURIComponent(r)}">篩選及比較${r}住宿</a>
<nav class="guides" aria-label="跳至飯店">${list.map(h=>`<a href="#${h.id}">${esc(h.name)}</a>`).join('')}</nav>
${method}
${list.map(h=>`<article id="${h.id}"><small>${r}・${esc(h.area)} ／ 來源查核 ${h.checked}</small><h2>${esc(h.name)}</h2><strong>${esc(h.title)}</strong>
${[['9 個月',h.baby],['5 歲',h.kid],['陪同限制',h.adult],['時段',h.time],['退房後',h.late||'待確認'],['費用',h.fee],['建議玩法',h.plan]].map(([n,v])=>`<p><b>${n}</b>　${esc(v)}</p>`).join('\n')}
<p class="scoreline">編輯評估 · ${criteria.flatMap(([n,m],i)=>h.points[i]===null?[]:[n+' '+h.points[i]+'/'+m]).join(' · ')||'暫無足夠資料'}</p>
<small>${h.sources.map(([label,u])=>`<a href="${esc(u)}">${esc(label)}</a>`).join(' ／ ')} · 入住前請確認最新公告</small>
<a href="hotels.html?hotel=${h.id}">查看${esc(h.name)}詳情與收藏 →</a></article>`).join('\n')}
<h2>其他地區指南</h2>${nav}</main></body></html>\n`
 }
 return {pages,nav,method}
}
const {hotels,criteria}=vm.runInNewContext(fs.readFileSync('hotels-data.js','utf8')+'\n;({hotels,criteria})')
const output=build(hotels,criteria)
if(require.main===module){
 for(const [path,body] of Object.entries(output.pages))fs.writeFileSync(path,body)
 const path='hotels.html',src=fs.readFileSync(path,'utf8')
 fs.writeFileSync(path,src.replace(/<!-- guides -->[\s\S]*?<!-- end guides -->/,()=>'<'+ '!-- guides -->'+output.method+output.nav+'<!-- end guides -->'))
}
module.exports=output
