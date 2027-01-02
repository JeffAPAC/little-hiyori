const previews={
  "weekend": {
    "name": "雙北週末親子活動",
    "title": "台北、新北週末親子活動｜免費場次、展覽與故事時間｜小日和",
    "desc": "選擇本週末或下週末，依台北市、新北市和活動類型查場次。可篩選確認免費的活動，並查看日期、地點及主辦單位公告。",
    "alt": "雙北週末親子活動｜本週末去哪玩？ 雙北場次・免費活動篩選",
    "links": [
      [
        "family-map",
        "雙北親子館地圖"
      ],
      [
        "events",
        "全台大型活動"
      ]
    ]
  },
  "family-map": {
    "name": "雙北親子館地圖",
    "title": "雙北免費親子館與室內景點地圖｜雨天去哪玩｜小日和",
    "desc": "依台北、新北行政區找親子館和室內景點，查場館地址、入館規則、預約入口和交通路線。出發前請向場館確認適用年齡與名額。",
    "alt": "雙北親子館地圖｜下雨天也能玩 雙北室內景點・預約與路線",
    "links": [
      [
        "weekend",
        "雙北週末親子活動"
      ],
      [
        "restaurants",
        "雙北親子餐廳"
      ]
    ]
  },
  "baby-prices": {
    "name": "尿布與濕巾比價",
    "title": "尿布與濕巾比價｜每片單價、尺寸與每月花費試算｜小日和",
    "desc": "依品牌、種類與尺寸比較尿布每片、濕巾每抽單價，用每天用量試算 30 天花費。查價紀錄附通路連結與日期，實際售價以賣場為準。",
    "alt": "尿布與濕巾比價｜一片多少錢？ 比較單價・試算每月用量",
    "links": [
      [
        "benefits",
        "育兒補助試算"
      ],
      [
        "weekly",
        "育兒報導"
      ]
    ]
  }
}
function pageExtras(slug,canonical){
 const {name,title,desc,alt,links}=previews[slug]
 const og={type:'website',locale:'zh_TW',site_name:'小日和｜親子研究室',title,description:desc,url:canonical,image:'https://kidlabtw.com/og-'+slug+'.jpg','image:width':1200,'image:height':630,'image:alt':alt}
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'小日和',item:'https://kidlabtw.com/'},{'@type':'ListItem',position:2,name,item:canonical}]}
 const tags='<title>'+title+'</title><meta name="description" content="'+desc+'">'+Object.entries(og).map(([k,v])=>'<meta property="og:'+k+'" content="'+v+'">').join('')+'<meta name="twitter:card" content="summary_large_image"><meta name="robots" content="index,follow,max-image-preview:large"><script type="application/ld+json">'+JSON.stringify(crumbs)+'</script><link rel="stylesheet" href="related.css?v=1">'
 const share='<aside class="kidlab-related" aria-label="分享與延伸閱讀"><a class="kidlab-line" target="_blank" rel="noopener noreferrer" href="https://line.me/R/share?text='+encodeURIComponent(title+'\n'+canonical)+'">LINE 分享本頁</a><button type="button" data-copy="'+canonical+'">複製連結</button>'+links.map(([path,label])=>'<a href="'+path+'.html">'+label+' ↗</a>').join('')+'</aside>'
 return {tags,share}
}
function generate(db){
 const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const configs={
 events:['weekend','雙北週末親子活動',previews['weekend'].desc,'日期採台灣時間，已結束的場次自動收起。展覽只列週末可能參觀的日期，開館、名額與報名限制請先核對公告。'],
 places:['family-map','免費親子館與室內景點地圖',previews['family-map'].desc,'親子館以 0～6 歲親子自由探索為主，課程、材料或臨托可能另收費。新北原則上一名家長陪 1～2 名幼兒，實際場次及混齡限制請先問館方。'],
 goods:['baby-prices','尿布與濕巾價格簿',previews['baby-prices'].desc,'通路公開標價快照，未計運費、會員券或回饋。每款依相同通路與規格逐次記錄。售完保留歷史，不列入預設比較。請到原頁確認現價。']
 }
 const select=(name,label,values)=>'<label>'+label+'<select id="'+name+'">'+values.map(x=>'<option value="'+esc(x[0])+'">'+esc(x[1])+'</option>').join('')+'</select></label>'
 const ext=(url,title)=>'<a target="_blank" rel="noreferrer" href="'+esc(url)+'">'+title+' ↗</a>'
 const files={}
 for(const [kind,[slug,title,desc,note]] of Object.entries(configs)){
  const items=db[kind],goods=kind==='goods',places=kind==='places',events=kind==='events'
  const types=[...new Set(items.map(x=>x.type))]
  const inputs='<label>關鍵字<input type="search" id="word" placeholder="'+(goods?'品牌、品名':events?'板橋、文山、片名':'汐止、文山、場館名')+'"></label>'+
   (goods?select('size','尺寸',[['','所有尺寸'],['S','S'],['M','M'],['L','L']]):select('city','城市',[['','雙北'],['台北','台北市'],['新北','新北市']]))+
   select('type','分類',[['','全部'],...types.map(t=>[t,t])])+
   (events?select('when','週末',[['','接下來全部'],['this','本週末'],['next','下週末'],...Array.from(new Set(items.filter(x=>!x.end).map(x=>x.start))).sort().map(t=>[t,t.slice(5)+'（'+('日一二三四五六'[new Date(t).getUTCDay()])+'）'])])+'<label class="check"><input type="checkbox" id="free">只看確認免費</label>':'')+
   (places?select('area','行政區',[['','全部行政區'],...[...new Set(items.map(x=>x.area))].map(x=>[x,x])]):'')+
   (goods?'<label>每日片數或抽數<input id="usage" type="number" min="1" max="999" value="6" step="1"></label><label class="check"><input type="checkbox" id="sold">含已售完</label>':'')
  const cards=items.map(x=>{
   const h=x.history||[],[date,price,out]=h.at(-1)||[],unit=x.size?'片':'抽',n=x.count*x.packs
   const meta=goods?x.shop+' · '+x.type+' '+x.size:x.city+'市 '+x.area+' · '+x.type
   const address=x.city+'市'+x.address
   const detail=events?'<strong class="date">'+x.start+(x.end?' 至 '+x.end:'')+'</strong><p>'+x.at+'–'+x.until+' · '+esc(x.place)+'</p><p>'+esc(x.note)+'</p>':
    places?'<p class="address">'+esc(address)+'</p><p>'+(x.tel?'<a href="tel:'+x.tel+'">'+x.tel+'</a> · 先問場次及預約':esc(x.note))+'</p><div class="actions"><button class="locate">看地圖</button>'+ext('https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(address),'路線')+'</div>':
    '<strong>NT$ '+(price/n).toFixed(2)+'／'+unit+'</strong><p>'+x.count+unit+' × '+x.packs+' 組 · 共 '+n+unit+' ／ $'+price+'</p><p class="month"></p><details><summary>查價紀錄 · '+h.length+' 筆</summary>'+h.slice().reverse().map(([day,v,o])=>'<p>'+day+' · $'+v+' · '+(v/n).toFixed(2)+' 元／'+unit+(o?' · 已售完':'')+'</p>').join('')+(h.length===1?'首次記錄，尚無漲跌比較。':'')+'</details>'
   return '<article id="'+esc(x.id)+'" data-type="'+x.type+'" data-city="'+(x.city||'')+'" data-area="'+(x.area||'')+'" '+
    (goods?'data-size="'+x.size+'" data-unit="'+price/n+'" data-out="'+Number(out)+'"':events?'data-start="'+x.start+'" data-end="'+(x.end||x.start)+'" data-at="'+x.at+'" data-time="'+x.until+'" data-free="'+Number(!!x.free)+'"':'')+'>'+
    '<small>'+meta+'</small><h2>'+esc(x.title)+'</h2>'+detail+
    '<div class="source">'+ext(x.url,goods?'查看商品':places?'官方資料':'活動公告')+'<span>'+(goods?date+(out?' · 已售完':''):events?x.free?'免費':'費用待確認':x.tel?'免費共玩':'室內共讀')+'</span></div><div class="share"></div></article>'
  }).join('\n')
  const canonical='https://kidlabtw.com/'+slug+'.html'
  const {tags,share}=pageExtras(slug,canonical)
  files[slug+'.html']=`<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${tags}<link rel="canonical" href="${canonical}"><link rel="icon" href="favicon.svg"><link rel="stylesheet" href="find.css?v=2"></head>
<body data-page="${kind}"><div class="site-head" id="kidlab-header" style="position:sticky;top:0;z-index:40;background:#fbf8f1;border-bottom:1px solid #e3e6da"><a href="index.html">小日和｜親子研究室</a></div><script src="site-nav.js?v=5"></script>
<main><div class="hero"><small>親子研究室　／　${goods?'日常採買':'週末出門'}</small><h1>${title}</h1><p>${desc}</p></div>
${events?'<p><a href="events.html">全台大型活動｜依縣市、行政區和日期查詢 →</a></p>':''}<form id="filters">${inputs}<button type="reset">重設</button></form>
<p class="note">${note}</p>
${places?'<details><summary>查看入館規則與預約</summary>'+[...db.rules,'https://welfare.gov.taipei/Kids/ParentChild/ParentChildReservation_02','https://lovebaby.sw.ntpc.gov.tw/'].map((url,i)=>ext(url,['台北服務','新北共玩','新北規則','台北預約','新北育兒網'][i])).join('　')+'</details><section id="map" hidden><h2></h2><p></p><iframe title="場館位置圖" referrerpolicy="no-referrer-when-downgrade"></iframe></section><p class="note">點「看地圖」才連線至 Google 地圖。位置依地址查詢，請以官方樓層與入口為準。</p>':''}
${goods?'<p><a href="index.html#compare">有折扣或運費？自己比較兩筆實付價 →</a></p>':''}
<p id="total" role="status"></p><p id="empty" hidden>沒有符合的項目。試試重設條件。${events?'<a href="family-map.html">或找常設室內景點 →</a>':''}</p>
<div class="list">${cards}</div>
${share}<footer>編輯查核 ${db.checked} · 精選收錄，出發或購買前請確認原頁。<br><a href="index.html">回首頁</a>　<a href="weekly.html">育兒報導</a></footer></main>
<script src="share.js?v=1"></script><script src="find.js?v=1"></script></body></html>`
 }
 return files
}
module.exports=generate
if(require.main===module){
 for(const [name,body] of Object.entries(generate(require('./discovery.json'))))
  require('node:fs').writeFileSync(name,body)
}
