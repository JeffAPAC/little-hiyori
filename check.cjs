// Run with node check.cjs from repository root.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const el={classList:{toggle(){}},showModal(){},close(){}}
const ctx={document:{querySelector:()=>el},location:{hash:''},window:{},scrollTo(){}}
vm.runInNewContext(read('hotels-data.js')+'\n'+read('content.js')+'\n'+read('art.js')+'\n'+read('site-nav.js')+'\n'+read('app.js')+'\nthis.data=entries;this.routes=Object.keys(pages)',ctx)
assert.equal(new Set(ctx.data.map(x=>x[2])).size,ctx.data.length)
for(const route of ctx.routes){ctx.location.hash='#'+route;ctx.window.onhashchange()}
ctx.data.forEach((_,i)=>{ctx.openCard(i);ctx.toggle(i);ctx.toggle(i)})
for(const p of fs.readdirSync('.').filter(p=>/\.(html|md)$/.test(p)||p==='app.js'||p==='site-nav.js')){
 for(const [,link] of read(p).matchAll(/(?:href="|src="|\]\()([a-zA-Z0-9_.-]+\.[a-z]+)(?=[?"#)])/g))assert(fs.existsSync(link),p+' missing '+link)
}
for(const name of fs.readdirSync('.').filter(x=>/^weekly-.*\.html$/.test(x)))assert(read('weekly.html').includes(name))
console.log('OK',ctx.data.length,'entries',ctx.routes.length,'routes and local links')

const nodes={}
const hc={location:{search:''},window:{},URLSearchParams,document:{addEventListener(){},querySelector(s){return nodes[s]??={value:'',classList:{toggle(){}},showModal(){}}}}}
vm.runInNewContext(read('hotels-data.js')+'\n'+read('art.js')+'\n'+read('hotels.js')+'\nthis.list=hotels;this.total=sum',hc)
assert.equal(new Set(hc.list.map(h=>h.id)).size,hc.list.length)
for(const h of hc.list){
 assert(h.sources.length && h.sources.every(s=>s[0] && new URL(s[1]).protocol==='https:'))
 assert.equal(h.flags.includes('late'),Boolean(h.late))
 assert(hc.matches(h,h.region,'all',h.area))
 assert(/^[-a-z0-9]+$/.test(h.id))
 hc.showHotel(h)
}
assert(hc.matches(hc.list.find(h=>h.id==='lakeshore'),'新竹','baby','煙波'))
assert(!hc.matches(hc.list.find(h=>h.id==='dance'),'宜蘭','baby',''))
assert.equal(hc.total([5000,2,100,200,300,500]),10100)
hc.list.slice(0,3).forEach(h=>hc.change(h.id))
hc.compare()
assert(nodes['#detail'].innerHTML.includes('退房後'))
console.log('OK',hc.list.length,'hotel detail views, sources, filters, comparison and costs')

const generated=require('./generate-hotels.cjs')
assert.equal(hc.list.length,50)
assert.equal(new Set(hc.list.map(h=>h.name)).size,50)
const criteria=vm.runInNewContext('criteria',hc)
assert.equal(criteria.reduce((s,c)=>s+c[1],0),100)
for(const h of hc.list){
 assert.equal(h.points.length,8)
 assert(h.points.every((x,i)=>x===null||Number.isInteger(x)&&x>=0&&x<=criteria[i][1]))
 assert.equal(h.points[4],null)
 assert.equal(h.points[3]===15,h.flags.includes('half'))
 assert.equal(h.points[1]===15,h.flags.includes('baby'))
 assert(!hc.score(h).includes('NaN'))
 assert(/^\d{4}-\d{2}-\d{2}$/.test(h.checked))
}
assert.deepEqual([800,1000,1001,1250].map(t=>vm.runInNewContext('budgetPoints('+t+',1000)',hc)),[15,10,0,0])
assert(read('hotels.html').includes(generated.method+generated.nav))
assert.equal(Object.keys(generated.pages).length,7)
let count=0
for(const [path,body] of Object.entries(generated.pages)){
 assert.equal(read(path).replaceAll('\r\n','\n'),body,'Regenerate '+path)
 const url='https://kidlabtw.com/'+path
 assert(read('sitemap.xml').includes('<loc>'+url+'</loc>')&&read('llms.txt').includes(url))
 assert(body.includes('rel="canonical" href="'+url+'"'))
 const schema=JSON.parse(body.split('application/ld+json">')[1].split('</script>')[0])
 count+=schema['@graph'][0].mainEntity.numberOfItems
}
assert.equal(count,50)
console.log('OK hotel scores, budgets, regional guides and discovery links')

const research=require('./hotel-research.json'),unit=require('./hotel-cost.js')
assert.equal(hc.list.filter(h=>h.proof).length,22)
assert.equal(hc.list.filter(h=>h.flags.includes('half')).length,21)
assert.equal(Object.keys(generated.details).length,hc.list.length+2)
for(const h of hc.list){
 const path='hotel-'+h.id+'.html'
 assert(generated.details[path].includes(h.name))
 assert(Object.values(generated.pages).some(p=>p.includes('href="'+path+'"')))
}
for(const [path,body] of Object.entries(generated.details)){
 assert.equal(read(path).replaceAll('\r\n','\n'),body,'Regenerate '+path)
 const u='https://kidlabtw.com/'+path
 assert(body.includes('rel="canonical" href="'+u+'"'))
 assert(read('sitemap.xml').includes('<loc>'+u+'</loc>')&&read('llms.txt').includes(u))
 assert(JSON.parse(body.split('application/ld+json">')[1].split('</script>')[0])['@graph'].length===2)
}
{
 const refresh=require('./hotel-sale.js')
 const label={textContent:'銷售中'}, archive={parentNode:{insertBefore(){moved++},querySelector(){return null}}}
 let moved=0
 const offer={dataset:{saleEnd:'2027-01-05'},querySelector:()=>label,compareDocumentPosition:()=>moved?2:4}
 const doc={querySelector:()=>archive,querySelectorAll:()=>[offer]}
 refresh(doc,new Date('2027-01-05T15:59:59Z'))
 assert.equal(moved,0)
 assert.equal(label.textContent,'銷售中')
 refresh(doc,new Date('2027-01-05T16:00:00Z'))
 refresh(doc,new Date('2027-01-06T02:00:00Z'))
 assert.equal(moved,1)
 assert.equal(label.textContent,'歷史價｜銷售已截止')
 refresh({querySelector:()=>null,querySelectorAll:()=>[offer]},new Date('2027-01-07T00:00:00Z'))
 assert.equal(moved,1)
}
for(const x of research.rates){
 assert(hc.list.some(h=>h.id===x.id)&&x.a>0&&x.b>=x.a&&x.note&&x.status)
 assert(x.links.length&&x.links.every(u=>new URL(u).protocol==='https:'))
}
for(const x of research.posts)assert(x.ids.every(id=>hc.list.some(h=>h.id===id))&&x.body&&new URL(x.url).protocol==='https:')
assert.equal(unit([5000,0,550,0,5]).unit,1110)
assert.equal(unit([5000,0,0,5000,2]),null)
assert.equal(unit([5000,0,0,0,0]),null)
const meals=research.rates.filter(x=>x.id==='rsl')
for(const key of ['a','b'])assert.equal(meals[1][key]-meals[0][key],4080)
console.log('OK',Object.keys(generated.details).length,'pages',research.rates.length,'rates',new Set(research.posts.map(x=>x.url)).size,'parent sources')
for(const h of hc.list.filter(h=>h.proof))assert(research.rates.some(x=>x.id===h.id),h.name)

require('./check-family.cjs')

const policyPage=read('benefits.html')
const welfareCards=policyPage.match(/<article[^>]*class="benefit"[^>]*>[\s\S]*?<\/article>/g)||[]
assert(welfareCards.length>=54)
for(const card of welfareCards){
 for(const tag of ['<h3>','<dt>資格</dt><dd>','<dt>期限</dt><dd>','href="https://'])assert(card.includes(tag),card)
}
for(const id of [2,5,6,7,9,10,11,12,13,14,16,17,18,19,20,21]){
 assert(policyPage.includes('data-place="'+id+'"'))
 assert(welfareCards.some(card=>card.includes('id="city'+id+'"')))
 assert(welfareCards.some(card=>card.includes('data-city="'+id+'"')))
}
assert(!read('app.js').includes('家庭福利指南'))
console.log('OK',welfareCards.length,'local welfare cards')

// 學區頁使用同一組設籍人口推算靜態表與互動結果。
{
 const page=read('schools.html')
 assert(page.indexOf('id="outlook"')<page.indexOf('<details'))
 assert(page.includes('<details id="method"><summary>怎麼預測？</summary>'))
 assert(!/<select\b|試算|id="(?:calculator|schoolPick|byear|period|schoolResult|tools)"/.test(page))
 assert(!/<details[^>]+ open\b/.test(page))
 for(const m of read('schools.js').matchAll(/\bel\('([\w-]+)'\)/g))assert(page.includes('id="'+m[1]+'"'),m[1])
 new vm.Script(read('schools.js'))
 for(const file of ['index.html','site-nav.js','sitemap.xml','llms.txt'])assert(read(file).includes('schools.html'),file)
 for(const file of ['schools.css','schools.js'])assert(page.includes(file+'?v=') && read(file).length)
 assert.equal((page.match(/rel="noreferrer" href="https:\/\//g)||[]).length,36)
 const table=id=>page.split('<table id="'+id+'"')[1].split('</table>')[0].split('<tr>').slice(2)
 assert.equal(table('schools').length,90)
 const outlook=table('outlook')
 assert.equal(outlook.length,90)
 assert.deepEqual(outlook.filter(r=>r.includes('松山｜')).map(r=>r.split('</small>')[1].split('</th>')[0]),['敦化國小','民生國小','松山國小','西松國小','民權國小','民族國小','三民國小','健康國小'])
 assert(page.includes('116 <span>預測</span>'))
 // Independent transcript of school columns in sources 01–06 and 27–29. Never use transfer destinations.
 const spring=[
  ['東新 潭美 敦化 白雲 青山 胡適 博嘉 積穗 碧華 集美 溪山 文昌','南港 內湖 明湖 民生 興德 志清 士東 雨農 天母'],
  ['東新 潭美 敦化 白雲 青山 博嘉 積穗 溪山 文昌','胡適 麗山 民生 景美 雨農 天母'],
  ['東新 潭美 敦化 白雲 青山 博嘉','內湖 麗湖 麗山 明湖 景美 溪山 文昌 天母']
 ]
 const audited=['東新 胡適 南港','潭美 明湖 西湖 麗山 麗湖 內湖','白雲 青山','敦化 民生 松山 西松 民權 民族 三民 健康','博嘉 景美 興德 志清 武功 溪口 興隆 景興 木柵 永建 實踐 指南 明道 萬芳 力行 萬興 萬福 興華 辛亥','積穗 中和 光復 復興 景新 錦和 秀山 興南 自強','永和 永平 秀朗 網溪 頂溪','碧華 集美 三重 二重 三光 五華 光興 光榮 厚德 修德 正義 永福 重陽 興穀','蘆洲 鷺江 仁愛 忠義 成功','溪山 文昌 天母 雨農 士東 士林 福林 陽明山 社子 雨聲 富安 劍潭 平等 百齡 雙溪 葫蘆 芝山 蘭雅 三玉']
 const names=audited.flatMap((group,i)=>group.split(' ').map(n=>['南港','內湖','汐止','松山','文山','中和','永和','三重','蘆洲','士林'][i]+'｜'+n+(n==='青山'?'國中小（國小部）':['博嘉','指南','溪山'].includes(n)?'實小':'國小')))
 const plain=r=>r.split('</td>')[0].replace(/<[^>]*>/g,'')
 assert.deepEqual(table('schools').map(plain),names)
 assert.deepEqual(table('cutoffs').map(r=>r.split('</td>').slice(0,4).map(plain)),[
  ['東新','2021/10/04','2019/04/02','2026/01/09'],['潭美','2021/08/24＊','2018/10/25','2020/01/20'],['敦化','2018/10/18','2020/11/11','2023/05/22'],['博嘉實小','2022/01/26','2024/05/07','2026/03/19'],
  ['溪山實小','2023/12/18','2024/09/24','免審查'],['文昌','2018/04/26','2025/02/17','免審查']
 ])
 assert(page.includes('114、115 學年國一額滿狀態待查')&&page.includes('可收 93 人'))
 table('schools').forEach((row,i)=>{
  const original=row.split('</td>')[0].split('｜</small>')[1]
  assert(outlook[i].includes('｜</small>'+original+'</th>'))
  const key=original.slice(0,2)
  const record=spring.map(([review,exempt])=>review.split(' ').includes(key)?'額滿':exempt.split(' ').includes(key)?'額滿免審':'未列')
  assert.deepEqual(Array.from(row.matchAll(/<span[^>]*>([^<]+)<\/span>/g),m=>m[1]),record,original)
  const changed={西湖:'2026/8/10 追加額滿',麗山:'2026/8/21 解除額滿',麗湖:'2026/8/10 解除額滿',內湖:'2026/10/15 解除額滿'}
  assert.equal(row.match(/2026\/\d+\/\d+ (?:追加|解除)額滿/)?.[0],changed[key],original)
  const cells=Array.from(outlook[i].matchAll(/<td>([^<]+)<\/td>/g),m=>m[1])
  const expected=Array.from(row.matchAll(/>(額滿|額滿免審|未列)<\/span>/g),m=>m[1]==='未列'?'未列':'額滿')
  if(row.includes('追加額滿'))expected[2]='額滿'
  if(row.includes('解除額滿'))expected[2]='解除'
  assert.deepEqual(cells,expected)
 })
 const numbers=id=>table(id).map(row=>Array.from(row.matchAll(/<t[dh][^>]*>(.*?)<\/t[dh]>/g),m=>Number(m[1].replace(/<[^>]+>/g,'').replaceAll(',',''))).slice(-3))
 const residents=numbers('residents'), index=numbers('population')
 assert.equal(residents.length,7)
 assert.equal(index.length,6)
 for(let j=0;j<3;j++){
  const weighted=i=>residents[i][j]+2*residents[i+1][j]
  index.forEach((r,i)=>assert.equal(r[j],Number((100*weighted(i)/weighted(0)).toFixed(1))))
 }
 const code=read('schools.js')
 const predict=vm.runInNewContext('('+code.slice(code.indexOf('function projection('),code.indexOf(' const trends=')).trim()+')')
 const birthData=table('birthTable').map(r=>Array.from(r.matchAll(/<td>([0-9,]+)<\/td>/g),m=>Number(m[1].replaceAll(',',''))).slice(1,4))
 const byArea=table('birthIndex').map(r=>Array.from(r.matchAll(/<td>([0-9.]+)<\/td>/g),m=>Number(m[1])))
 for(let j=0;j<3;j++){
  const size=i=>birthData[i+2][j]+2*birthData[i+3][j]
  assert.equal(byArea[j].length,6)
  byArea[j].forEach((v,i)=>assert.equal(v,Number((100*size(i)/size(0)).toFixed(1))))
 }
 assert(code.includes('[1488,1312,1181]'))
 assert(code.includes('[2136,1848,1692]')&&page.includes('data-area="5"'))
 assert(code.includes('[2755,2457,2218]')&&code.includes('[1260,1081,994]'))
 assert(page.includes('data-area="6"')&&page.includes('data-area="7"'))
 const extraBirths=[[1488,1312,1181],[2136,1848,1692],[2755,2457,2218],[1260,1081,994],[2645,2467,2251],[1529,1433,1308],[2287,2009,1813]]
 const birthIndices=extraBirths.map(([a,b,c])=>100*(b+2*c)/(a+2*b))
 assert.deepEqual(birthIndices.slice(-3).map(n=>n.toFixed(1)),['92.0','92.1','89.4'])
 for(const [i,id] of ['sanchong','luzhou','shilin'].entries()){
  assert(code.includes(JSON.stringify(extraBirths[i+4])))
  assert(page.includes('data-area="'+(i+8)+'"')&&code.includes("'"+id+"'"))
  for(const suffix of ['','Birth','Note'])assert(page.includes('id="'+id+suffix+'"'))
 }
 const region=['南港','內湖','汐止','松山','文山','中和','永和','三重','蘆洲','士林']
 table('schools').forEach((row,i)=>{
  const j=region.indexOf(names[i].split('｜')[0])
  const hist=Array.from(row.matchAll(/<span[^>]*>([^<]+)<\/span>/g),m=>m[1])
  const status=outlook[i].split('<td>')[3].split('</td>')[0]
  const birth=j>=3?birthIndices[j-3]:byArea[j][1]
  const result=predict(hist,status,birth,index[1][j])
  assert(outlook[i].includes('>'+result.answer+'</b>'),names[i])
  assert.equal(result.answer,['東新','潭美','青山','白雲','敦化','博嘉'].includes(names[i].split('｜')[1].slice(0,2))?'會滿':'不會滿')
 })
 const sample=['額滿','額滿','額滿']
 assert.equal(predict(sample,'額滿',84.4,90.2).alternate,'不會滿')
 assert.equal(predict(sample,'額滿',90.8,92.8,0,0,10).answer,'不會滿')
 assert.equal(predict(['未列','未列','未列'],'額滿',89.5,94.4,10).answer,'會滿')
 assert.equal(predict(['未列','未列','未列'],'解除',89.5,94.4,0,20).answer,'會滿')
 assert.equal(predict(['待查','未列','額滿'],'額滿',90,91),null)
 assert.equal(predict(sample,'額滿',NaN,91),null)
 console.log('OK schools: 90 schools, 36 sources, 18 cohort indices')
}

const discovery=require('./discovery.json')
for(const [name,html] of Object.entries(require('./generate-discovery.cjs')(discovery))){
 assert.equal(read(name),html,'Regenerate '+name)
 for(const file of ['index.html','sitemap.xml','llms.txt'])assert(read(file).includes(name))
}
for(const items of [discovery.events,discovery.places,discovery.goods]){
 assert.equal(new Set(items.map(x=>x.id)).size,items.length)
 items.forEach(x=>{assert(/^[a-z0-9-]+$/.test(x.id));assert.equal(new URL(x.url).protocol,'https:')})
}
for(const x of discovery.goods){
 assert(x.count>0&&x.packs>0&&x.history.length)
 x.history.forEach(([day,price,out],i)=>assert(price>0&&typeof out==='boolean'&&(!i||x.history[i-1][0]<day)))
}
const occurs=vm.runInNewContext(read('find.js')+'\noccurrence')
const first={start:'2027-01-02',end:'2027-01-02',time:'15:00'}
assert.equal(occurs(first,'2026-12-30T12:00','this'),first.start)
assert.equal(occurs(first,'2026-12-30T12:00','next'),'')
assert.equal(occurs(first,'2027-01-02T15:00',''),'')
assert.equal(occurs({...first,end:'2027-02-01'},'2027-01-02T16:00','this'),'2027-01-03')
const slugs=vm.runInNewContext('cardSlugs',ctx)
const guides=ctx.data.filter(e=>e[0]!=='親子飯店')
assert(guides.every(e=>slugs[e[2]]))
assert.equal(new Set(guides.map(e=>slugs[e[2]])).size,guides.length)
const sh=vm.runInNewContext(read('share.js')+'\nPublicShare',{document:{addEventListener(){}}})
assert(decodeURIComponent(sh.buttons('index.html','card-101','測試')).includes('https://kidlabtw.com/index.html#card-101'))
console.log('OK shared content, weekend cutoffs, places, price snapshots and public pages')

{
 const html=read('restaurants.html')
 for(const f of ['index.html','site-nav.js','sitemap.xml','llms.txt'])assert(read(f).includes('restaurants.html'))
 const items=JSON.parse(html.split('application/ld+json">')[1].split('</script>')[0]).itemListElement
 const approved=['moneyjump','cozy','zimu','elephant','study','soul','pasta','pino']
 const scores=[5,4.5,4,4,4,3.5,3.5,3.5]
 assert.deepEqual(items.map(x=>new URL(x.item.url).hash.slice(1)),approved)
 assert.deepEqual(items.map(x=>x.position),approved.map((_,i)=>i+1))
 const directory=html.split('<nav aria-label="選店">')[1].split('</nav>')[0]
 assert.deepEqual([...directory.matchAll(/<a href="#(\w+)">/g)].map(m=>m[1]),approved)
 assert.deepEqual([...html.matchAll(/<article id="(\w+)">/g)].map(m=>m[1]),approved)
 assert(html.includes('小日和編輯推薦') && html.includes('未親訪') && !/aggregateRating|reviewRating/.test(html))
 assert(html.includes(items.length+' 間附兒童遊戲區'))
 assert(!/時時香|貳樓 南港車站店|BELLINI/.test(html))
 assert.equal(new Set(items.map(x=>x.item.url)).size,items.length)
 assert.equal((html.match(/<article id=/g)||[]).length,items.length)
 const menus=vm.runInNewContext('groups',ctx)
 const urls=Object.values(menus).flatMap(v=>v[2].map(pair=>pair[0]))
 assert.equal(new Set(urls).size,urls.length)
 for(const href of urls)assert(href.startsWith('#')?read('daily.js').includes(href.slice(1))||ctx.routes.includes(href.slice(1)):fs.existsSync(href),href)
 assert(!read('family.js').includes('class="shortcuts"'))
 for(const {item} of items){
  const id=new URL(item.url).hash.slice(1)
  const card=html.split('<article id="'+id+'">')[1].split('</article>')[0]
  const pos=approved.indexOf(id)
  const entry=directory.split('<a href="#'+id+'">')[1].split('</a>')[0]
  for(const part of [entry,card]){
   assert(part.includes('第 '+(pos+1)+' 名，編輯推薦 '+scores[pos]+' 顆星'))
   assert(part.includes('--fill:'+scores[pos]*20+'%') && part.includes('class="score">'+scores[pos].toFixed(1)+'</span>'))
  }
  assert(card.includes('值得去的理由') && entry.includes(item.name))
  const play=card.match(/<small class="play">([^<]+)<\/small>/)?.[1]
  assert(play && /遊戲|玩具|球池|溜滑梯/.test(play),id+' missing play space')
  assert(card.includes('<h2>'+item.name+'</h2>') && card.includes('查看資料來源'))
  assert(html.includes('id="'+id+'"')&&html.includes('href="#'+id+'"'))
  assert(html.includes('<h2>'+item.name+'</h2>')&&html.includes('tel:'+item.telephone.replaceAll('-','')))
 }
 console.log('OK restaurant guide, contact links and navigation')
}

for(const key of ['care','outings','services']){
 const [title,glyph,links]=vm.runInNewContext('groups.'+key,ctx)
 for(const base of ["","index.html"]){
  const markup=ctx.navItem(key,title,'#home',key,base)
  assert(markup.includes(' open><summary')&&markup.includes(title))
  assert(!markup.includes('href="#'+key+'"'))
  for(const [href] of links)assert(markup.includes('href="'+(href.startsWith('#')?base:'')+href+'"'))
 }
 ctx.location.hash='#'+key
 ctx.window.onhashchange()
 assert.equal(vm.runInNewContext('page',ctx),'home')
}
console.log('OK category disclosures, legacy URLs and nested links')
for(const path of fs.readdirSync('.').filter(x=>x.endsWith('.html'))){
 const s=read(path)
 if(!/<body\b/i.test(s))continue // 排除純文字的網站驗證檔
 assert.equal((s.match(/id="kidlab-header"/g)||[]).length,1,path)
 assert.equal((s.match(/src="site-nav\.js\?v=5"/g)||[]).length,1,path)
 assert(!s.includes('<nav class="tabbar"'),path)
}

const policyWatch=policyPage.split('<section id="watch">')[1].split('</section>')[0]
assert(policyPage.includes('href="#watch"'))
const tracked=policyWatch.match(/<article[^>]*>[\s\S]*?<\/article>/g)
assert(tracked.length>=9)
for(const item of tracked)assert(/href="https:\/\/[^/]+\.gov\.tw\//.test(item),item)
assert.deepEqual([...policyWatch.matchAll(/<time datetime="([\d-]+)"/g)].map(m=>m[1]),['2027-02-02','2027-02-02','2027-02-09'])
console.log('OK policy watch',tracked.length)

{
 const page=read('events.html')
 for(const p of ['index.html','weekend.html','site-nav.js','sitemap.xml','llms.txt'])assert(read(p).includes('events.html'),p)
 const cities=[...page.matchAll(/<section data-city="([^"]+)">([\s\S]*?)<\/section>/g)]
 assert.equal(new Set(cities.map(m=>m[1])).size,22)
 const ids=new Set(), districts=new Set()
 for(const [,city,contents] of cities){
  const cards=[...contents.matchAll(/<article id="([^"]+)" data-start="([^"]+)" data-end="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
  assert(cards.length,city)
  for(const [,id,start,end,card] of cards){
   assert(!ids.has(id) && card.includes('href="#'+id+'"') && card.includes('href="https://'),id)
   ids.add(id)
   for(const date of [start,end])assert.equal(new Date(date).toISOString().slice(0,10),date)
   assert(start<=end && start<='2027-01-03' && end>='2026-12-31',id)
   for(const part of card.match(/<b>([^<]+)<\/b>/)[1].split('、'))districts.add(city+part)
  }
 }
 assert.equal(ids.size,70)
 assert.equal(districts.size,57)
 assert.equal((page.match(/<em class="family">/g)||[]).length,32)
 new vm.Script(page.split('<script>')[1].split('</script>')[0])
 console.log('OK national events',cities.length,'cities',districts.size,'districts',ids.size,'records')
}

{
 const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
 const titles=new Set()
 for(const url of urls){
  const path=new URL(url).pathname.slice(1)||'index.html'
  const html=read(path)
  assert(html.includes('rel="canonical" href="'+url+'"'),path)
  assert(html.includes('property="og:url" content="'+url+'"'),path)
  const title=html.match(/<title>([^<]+)<\/title>/)[1]
  assert(!titles.has(title),title)
  titles.add(title)
  for(const entry of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(entry[1])
  if(!html.includes('class="kidlab-related"'))continue
  const image=html.match(/property="og:image" content="https:\/\/kidlabtw.com\/([^"]+)"/)[1]
  assert(fs.existsSync(image),image)
  const link=html.match(/class="kidlab-line"[^>]+href="([^"]+)"/)[1]
  assert.equal(new URL(link).searchParams.get('text').split('\n').pop(),url,path)
  assert(html.includes('data-copy="'+url+'"') && html.includes('src="share.js?v=1"'),path)
 }
 console.log('OK sitemap, unique titles, public share targets and JSON-LD',urls.length)
}

{
 const home=read('index.html')
 const org=JSON.parse(home.split('application/ld+json">')[1].split('</script>')[0])['@graph'].find(entry=>entry['@type']==='Organization')
 assert.deepEqual(org.sameAs,["https://www.instagram.com/kidlabtw/","https://www.threads.com/@kidlabtw","https://www.facebook.com/kidlabtw/"])
 for(const url of org.sameAs)assert(home.includes('href="'+url+'"'),url)
 console.log('OK official profile links')
}

{
 const page=read('baby-food.html')
 assert(page.includes('id="sources"') && page.includes('資料怎麼查'))
 const cases=[...page.matchAll(/<article id="([a-z-]+)" data-group="([^"]+)" data-food="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
 assert(cases.length>=15 && new Set(cases.map(x=>x[1])).size===cases.length)
 const watch=page.split('<section class="watch"')[1].split('</section>')[0]
 const records=new Map(cases.map(x=>[x[1],x[4]]))
 assert(watch.includes('品牌注意清單') && watch.includes('href="#wheels"'))
 for(const [,id] of watch.matchAll(/href="#([^"]+)"/g))assert(id==='query'||records.has(id),id)
 assert(records.get('taipei').includes('複抽合格') && records.get('taipei').includes('回收改善計畫'))
 assert(records.get('debate').includes('未測成品的砷'))
 for(const html of [watch,records.get('wheels')])assert(html.includes('2027-08-26') && html.includes('請勿購買或餵食'))
 const log=read('SOURCES.md')
 const packLinks=[...page.matchAll(/<a class="pack" href="([^"]+)"[^>]*><img src="([^"]+)" alt="([^"]+)"[^>]*>/g)]
 const borderPhotos=[...records.get('border').matchAll(/<a class="pack" href="([^"]+)" aria-label="[^"]+"/g)]
 assert.equal(borderPhotos.length,5)
 assert(!records.get('border').includes('<img '))
 for(const [,url] of borderPhotos)assert(url.startsWith('https://www.fda.gov.tw/TC/includes/GetFile.ashx?id=p') && log.includes(url))
 assert(packLinks.length>=21 && page.includes('id="photos"') && page.includes('id="photo-view"'))
 for(const [markup,original,thumb,alt] of packLinks){
  for(const url of [original,thumb])assert(url.startsWith('https://') && log.includes(url),alt)
  assert(markup.includes('loading="lazy"') && markup.includes('referrerpolicy="no-referrer"'),alt)
 }
 for(const [id,n] of Object.entries({taipei:7,border:5,wheels:4,tubs:2,teether:3,pouch:3,infantrice:2})){
  const record=records.get(id)
  assert((record.match(/class="pack"/g)||[]).length>=n,id)
  for(const [,item] of record.matchAll(/<li class="illustrated">([\s\S]*?)<\/li>/g)){
   assert(item.includes('class="credit"') && item.includes('class="pack"'),id)
  }
 }
 for(const [,id,group,food,html] of cases){
  assert(html.includes('查核來源') && html.includes('datetime="'),id)
  const links=[...html.matchAll(/href="(https:\/\/[^"]+)"/g)].map(x=>x[1].replaceAll('&amp;','&'))
  assert(links.length && links.every(url=>log.includes(url)),id)
  if(group==='台灣抽驗'||group==='邊境攔截')assert(links.some(url=>new URL(url).hostname.endsWith('.gov.tw')),id)
  for(const tag of food.split(' '))assert(page.includes('data-tag="'+tag+'"'),tag)
 }
 for(const file of ['daily.js','sitemap.xml','llms.txt'])assert(read(file).includes('baby-food.html'))
 new vm.Script(page.split('<script>')[1].split('</script>')[0])
 console.log('OK baby food cases, sources and filters',cases.length)
}

require('./check-cny.cjs')
