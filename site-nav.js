// 全站共用：只從下方固定清單組成連結，網址與收藏不寫入 HTML。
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
   ["baby-cry.html", "寶寶哭聲小幫手", "聽哭聲、看照護清單和記錄安撫方法"],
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
   ["cny-traffic.html", "春節國道塞車戰情室", "查返鄉時段和請假建議"],
   [
    "events.html",
    "全台大型活動",
    "依縣市、行政區和日期找親子活動"
   ],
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

function navItem(key,label,current,initial,base){
 const links=groups[key][2]
 const active=links.some(([href])=>href===current)||(key==='outings'&&/^hotels?-/.test(current))
 const content=links.map(([href,text])=>'<a href="'+(href.startsWith('#')?base:'')+href+'"'+(href===current?' aria-current="page"':'')+'>'+text+'</a>').join('')
 return '<details name="categories"'+(initial===key?' open':'')+'><summary'+(active?' class="selected"':'')+'>'+label+'</summary><div>'+content+'</div></details>'
}
const kidNav=(()=>{
 const host=document.currentScript?.previousElementSibling
 if(!host)return ()=>{}
 document.documentElement.style.setProperty('--tab-h','0px')
 document.documentElement.style.scrollPaddingTop='114px'
 const root=host.attachShadow({mode:'open'})
 const file=location.pathname.split('/').pop()
 const home=!file||file==='index.html'
 const base=home?'':'index.html'
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 header{margin:auto;width:min(1160px,100% - 2*clamp(18px,4vw,40px));display:flex;align-items:center;justify-content:space-between;min-height:72px;gap:6px;font:700 15px/1.5 "PingFang TC","Noto Sans TC","Microsoft JhengHei",system-ui,-apple-system,sans-serif;color:#1E362D}
 a:focus-visible,summary:focus-visible{outline:3px solid #F2B544;outline-offset:2px}
 a,summary{cursor:pointer;text-decoration:none;color:inherit;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:7px;border-radius:24px;padding:9px 12px}
 .brand{padding:0;gap:9px}.brand svg{width:38px;height:38px}.brand-name{display:grid;line-height:1.15;letter-spacing:2px}.brand b{font-size:21px;font-weight:800}.brand small{font-size:11px}
 .saved{background:white;border:1px solid #d6dfd6;color:#1d5745}.count:empty{display:none}
 nav{display:flex;gap:3px;align-items:center}details{position:relative}summary{list-style:none}summary::-webkit-details-marker{display:none}
 summary:after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 1.6px 1.6px 0;transform:translateY(-2px) rotate(45deg)}
 details[open] summary:after{transform:translateY(2px) rotate(225deg)}
 nav a:hover,summary:hover,.selected,[aria-current],.active{color:#15412f;background:#e7f0e9}
 details[open] summary{background:#1f5c47;color:white}
 details div{position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);width:220px;background:#fffdf8;border:1px solid #dfe7dd;box-shadow:0 10px 30px #18372a24;border-radius:18px;padding:8px;max-height:calc(100dvh - 90px);overflow:auto;overscroll-behavior:contain}
 details a{justify-content:space-between;font-size:15px;min-height:44px;border-radius:11px;font-weight:600}
 details a:after{content:'›';color:#658077;font-size:18px}
 @media(max-width:980px){header{font-size:14px}a,summary{padding:8px 7px}.saved span:not(.count){display:none}}
 @media(max-width:760px){
 header{display:grid;grid-template-columns:1fr auto;gap:0;padding-top:7px;width:100%}.brand{justify-self:start;margin-left:8px}.brand svg{width:34px;height:34px}.saved{grid-column:2;grid-row:1;justify-self:end;margin-right:8px;padding:9px}
 nav{grid-column:1/-1;grid-row:2;display:grid;grid-template-columns:.68fr 1.13fr 1.13fr 1.3fr .95fr;gap:0;margin:6px 0 4px;position:relative}
 details{position:static}nav>a,summary{font-size:clamp(11px,3.55vw,14px);min-height:44px;padding:0;gap:3px}summary:after{width:4px;height:4px}
 details div{inset:calc(100% + 4px) 3px auto;width:auto;transform:none;max-height:calc(100dvh - 120px)}
 }
 </style><header><a class="brand" href="${base}#home" aria-label="小日和 首頁"><svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#1F5C47"/><circle cx="20" cy="18" r="7" fill="#F2B544"/><path d="M4 31c5-6 11-8 16-8s11 2 16 8v1a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8Z" fill="#FBF8F1"/></svg><span class="brand-name"><b>小日和</b><small>親子研究室</small></span></a><nav aria-label="主要分類"></nav><a class="saved" href="${base}#saved" aria-label="我的收藏"><svg class="ico" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S3 14.7 3 8.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 9 2.2c0 6.1-9 11.9-9 11.9Z"/></svg><span>我的收藏</span><span class="count" id="savedCount"></span></a></header>`
 const nav=root.querySelector('nav')
 function close(except){
  for(const el of root.querySelectorAll('details[open]'))if(el!==except)el.open=false
 }
 document.addEventListener('click',e=>close(e.composedPath().find(el=>el.tagName==='SUMMARY')?.parentElement))
 document.addEventListener('focusin',e=>close(e.composedPath().find(el=>el.tagName==='DETAILS')))
 document.addEventListener('keydown',e=>{
  const menu=root.querySelector('details[open]')
  if(e.key==='Escape'&&menu){close();menu.querySelector('summary').focus()}
 })
 window.addEventListener('pagehide',()=>close())
 function show(current,initial,n){
  nav.innerHTML='<a href="'+base+'#home"'+(current==='#home'?' aria-current="page"':'')+'>首頁</a>'+
   Object.entries(groups).map(([key,[title]])=>navItem(key,title,current,initial,base)).join('')+
   '<a href="weekly.html"'+(/^(weekly|daily-|monthly-)/.test(current)?' aria-current="page"':'')+'>育兒報導</a>'
  root.querySelector('#savedCount').textContent=n?String(n):''
  root.querySelector('.saved').classList.toggle('active',current==='#saved')
 }
 show(home?'#home':file)
 return show
})()
