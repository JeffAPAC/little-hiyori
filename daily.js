// 編輯資料與選單皆為站內固定值。外部活動使用 DOM 文字節點。
const Daily=(function(){
 const f=Family
 const pages={weekend:'週末去哪玩',health:'副食品與健康',compare:'用品與送托',guide:'孕期到入學'}
 const tile=(k,title,body)=>`<article class="tile"><small>${k}</small><h3>${title}</h3>${body}</article>`
 const link=(u,t='官方資訊')=>`<a href="${u}" rel="noreferrer">${t} ↗</a>`
 const grid=items=>`<div class="tiles">${items.join('')}</div>`
 const wrap=(title,body)=>`<div class="daily wrap"><p class="eyebrow">小日和　／　親子研究室</p><h1>${title}</h1>${body}<small>編輯查核 2026/12/30 · 活動、費用及資格請以主辦單位公告為準。</small><a href="#home">回首頁</a></div>`
 const local=i=>f.city<0||f.city===i
 const fits=(lo,hi)=>!f.a||f.selected.some(i=>i>=lo&&i<=hi)
 const home=()=>{
 const groups=entries.map((e,i)=>i).filter(i=>Family.accepts(entries[i]))
 const ids=groups.filter(i=>entries[i][0]!=='親子飯店')
 const stays=groups.filter(i=>entries[i][0]==='親子飯店')
 return wrap([f.towns[f.city]||'全台',...f.selected.map(i=>f.ages[i])].join(' · '),
 `<div class="band"><b>育兒補助與政策</b><p>選一位孩子試算，戶籍與所在地不同時可在政策頁切換。</p>${f.links()}</div>
 <h2>今天陪孩子做一件事</h2>${grid(steps().map(stepCard))}
 ${ids.length?'<h2>陪玩、情緒與成長</h2>'+grid(ids.map(card)):''}
 <h2>附近的親子飯店</h2><p>依縣市列出，適齡與陪同限制請逐館確認。</p>${stays.length?grid(stays.slice(0,3).map(card)):'這個縣市還沒有收錄飯店。'}
 <p><a href="hotels.html">查飯店與比較費用（${stays.length}）</a>　<a href="weekly.html">全部育兒報導</a></p>`)
 }
 const places=[
 [0,'士林區','臺北市立兒童新樂園','先選一項想玩的設施，再查身高與陪同規定。','https://www.tad.gov.tw/m1.aspx?id=A12-00382&sNo=0001090'],
 [1,'汐止區','新北市立圖書館汐止分館','新台五路一段 268 號 5 樓。設有電梯和哺集乳室。','https://www.library.ntpc.gov.tw/branch/libraryBranch/detail/8aa9646575074db0a99c641a5f029ddb?branchId=c5ce4004327d4cc6b186029af9f34309'],
 [8,'北區','國立自然科學博物館','先挑一個展區，確認活動預約與票種。','https://www.nmns.edu.tw/ch/'],
 [14,'安南區','國立臺灣歷史博物館','長和路一段 250 號。邀孩子找一件跟家中不同的生活用品。','https://www.tad.gov.tw/m1.aspx?id=A12-00403&sNo=0001119']
 ]
 const story='https://www.bocach.gov.tw/News_Content.aspx?n=1241&s=55298'
 const events=[
 [1,'2027-01-02','09:30','10:30','鶯歌分館 · 彩虹故事屋','https://www.ntpc.gov.tw/ch/home.jsp?dataserno=2be4079b2940e19d80da245724354d83&id=31'],
 [1,'2027-01-02','14:00','15:00','新店分館 · 六隻老鼠賣西瓜','https://atpass.ntpclib.gov.tw/activities/detail?cntId=2bb69bbb654b467480ca686a54cdc3df&svcId=8e109e8bb57a4b44b21e31c34db87dba'],
 [8,'2027-01-03','10:00','11:00','潭子分館 · 荳荳故事屋','https://www.library.taichung.gov.tw/active/details?Parser=9%2C3%2C39%2C27%2C%2C%2C26979','3～7 歲，親子共同參加'],
 [9,'2027-01-03','10:00','12:00','和美鎮立圖書館 · 台語故事與手作',story],
 [9,'2027-01-03','14:30','16:30','彰化市立圖書館 · 台語故事與手作',story]]
 function weekend(){
 const now=new Date(Date.now()+28800000)
 const stamp=now.toISOString().slice(0,16)
 const day=n=>new Date(+now+n*86400000).toISOString().slice(0,10)
 const end=day((7-now.getUTCDay())%7),start=day((7-now.getUTCDay())%7-1)
 const rows=events.filter(([i,d,t,e,,,limit])=>local(i)&&d>=start&&d<=end&&d+'T'+e>stamp&&(!limit||fits(15,20)))
 const list=places.filter(([i])=>local(i))
 return `<div class="band"><a href="weekend.html">搜尋雙北週末活動 →</a>　<a href="family-map.html">看免費親子館地圖 →</a></div><h2>${start.slice(5)} ～ ${end.slice(5)} · ${f.towns[f.city]||'全台'}</h2>
 ${grid(rows.map(([i,d,t,e,n,u,limit])=>tile(f.towns[i]+' · '+d+' '+t+'–'+e,n,`<p>${limit||'請先確認適齡與報名方式'}</p>${link(u,'查場次')}`)))}
 <p id="feedState" role="status">正在查詢文化部親子場次…</p><div class="tiles" id="feedList" data-start="${start}" data-end="${end}" data-now="${stamp}"></div>
 ${link('https://data.gov.tw/dataset/6014','文化部親子活動開放資料')}<h2>親子景點與地圖</h2><p>依縣市列出候選地點。帶兩寶出門前，先問能否由一位大人陪同入場。</p>
 ${list.length?grid(list.map(([i,d,n,s,u])=>tile(f.towns[i]+d,n,`<p>${s}</p>${link(u)}${link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(f.towns[i]+n),'開地圖')}`))):'這個縣市的景點還在整理中。'}`
 }
 async function feed(){
 const box=document.getElementById('feedList'),state=document.getElementById('feedState')
 const {start,end,now}=box.dataset
 try{
 const r=await fetch('https://cloud.culture.tw/frontsite/trans/SearchShowAction.do?category=4&method=doFindTypeJ',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error()
 const seen=new Set()
 for(const item of await r.json()){
 if(!Array.isArray(item?.showInfo)||typeof item.title!=='string')continue
 for(const s of item.showInfo){
 const date=String(s?.time).replaceAll('/','-').replace(' ','T').slice(0,16)
 const address=String(s?.location||'').replaceAll('台','臺')
 const key=date+item.title+address
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(date)||date<=now||date.slice(0,10)<start||date.slice(0,10)>end||seen.has(key)||f.city>=0&&!address.startsWith(f.towns[f.city]))continue
 seen.add(key)
 const el=document.createElement('article')
 el.className='tile'
 for(const [tag,v] of [['small',date.replace('T',' ')],['h3',item.title],['p',address+' '+(s.locationName||'')]]){
 const part=document.createElement(tag);part.textContent=v;el.append(part)
 }
 if(/^https:\/\/[\w.-]+\.gov\.tw\//i.test(item.sourceWebPromote||'')){
 const a=document.createElement('a');a.href=item.sourceWebPromote;a.rel='noreferrer';a.textContent='主辦資訊 ↗';el.append(a)
 }
 box.append(el)
 if(seen.size>=12)break
 }
 if(seen.size>=12)break
 }
 state.textContent=seen.size?'文化部提供 · 最多列 12 場，年齡與名額請洽主辦單位。':'文化部未查到符合地區的週末新場次。'
 }catch{state.textContent='文化部資料暫時無法載入，請查看官方資料。'}
 }

 const milestones='https://www.cdc.gov/act-early/milestones/index.html'
 const nutrition='https://mammy.hpa.gov.tw/Articles/30/3628'
 const toStep=s=>[s.idx,s.idx,s.title,s.cards[0][1],s.cards[0][2],s.cards[0][4],s.code]
 const guide=[
 [0,0,'孕期','下次產檢前','把最想問的三個問題寫進手冊，跟陪診者約好誰記錄回覆。','https://www.hpa.gov.tw/1142/ebc'],
 [1,3,'出生到 2 個月','輪班交接','交班時說明上一次餵食、換尿布時間和想詢問醫師的事。','https://www.nhs.uk/best-start-in-life/'],
 [4,6,'3～5 個月','跟著寶寶的聲音','面對面模仿一聲咿呀，停下來等寶寶回應。轉頭時先休息。',milestones],
 [7,9,'6～8 個月','共讀一張圖','指著書上的動物說出名字，等孩子看完再翻頁。',milestones],
 [10,10,'9 個月','一起找聲音','輪流輕拍自己的膝蓋，聽一聽寶寶有沒有回應。',milestones,'baby'],
 ...stageGuides.filter(s=>s.idx<=13).map(toStep),
 [14,14,'2 歲','讓孩子選一件事','睡前拿兩本繪本，讓孩子選今晚想讀的那本。',milestones],
 [15,16,'3～4 歲','練習輪流','假裝開商店，買完一件東西就交換店員和客人的角色。',milestones],
 [17,17,'5 歲','排練上學的早晨','陪孩子把水壺和手帕放進書包，再請他說說到了學校怎麼找出來。','https://www.nhs.uk/best-start-in-life/','kid'],
 ...stageGuides.filter(s=>s.idx>=18).map(toStep),
 [20,23,'7 歲以上','討論家庭約定','一起決定一段全家放下手機的時間，試一週再調整。','https://www.healthychildren.org/English/Pages/default.aspx']]
 const steps=()=>guide.filter(([a,b])=>fits(a,b))
 const stepCard=([,,k,t,s,u,code])=>tile(k,t,`<p>${s}</p>${code?'<a href="#'+code+'">陪玩、情緒與成長提醒 →</a>　':''}${link(u,'延伸閱讀')}`)
 const allGuide=()=>grid(steps().map(stepCard))+(f.a?'<details><summary>查看其他階段，含孕期</summary>'+grid(guide.filter(x=>!steps().includes(x)).map(stepCard))+'</details>':'')+'<p>這些是親子互動提案，不用來評分。若有發展疑慮或失去已學會的能力，請及早與兒科醫師討論。</p>'
 const windows=[[1,2,'出生滿 2 週～2 個月'],[3,4,'2～4 個月'],[5,6,'4～6 個月'],[7,12,'6～12 個月'],[13,13,'1～1 歲半、1 歲半～2 歲（兩個時段）'],[14,14,'2～3 歲'],[15,16,'3～5 歲'],[17,19,'5～未滿 7 歲']]
 function health(){
 const list=windows.filter(([a,b])=>fits(a,b))
 return `<div class="band"><strong>家裡這包在回收名單嗎？</strong><p>查寶寶粥、米餅、果泥與海苔的品牌、品名和效期，對照抽驗結果和後續處理。</p><a href="baby-food.html">查副食品食安紀錄 →</a></div>\n <h2>兒童預防保健</h2><div class="band">${list.length?list.map(x=>x[2]).join(' · '):'所選年齡已超出未滿 7 歲的服務範圍。'}
 <p>依年齡提示可能的時段，無法判斷已使用次數。帶兒童健康手冊與健保卡，向院所確認實際日期與資格。</p>${link('https://www.hpa.gov.tw/5020/19967/n','國健署時程')}</div>
 ${grid([tile('接種紀錄','核對疫苗','<p>把手冊上的接種紀錄與時程表核對，漏接種時詢問院所如何安排。</p>'+link('https://www.cdc.gov.tw/Category/Page/TxRW-x3WzvPhvEtxM628GA','疾管署時程表')),
 ...(list.length?[tile('未滿 7 歲','發展篩檢','<p>記下孩子最近會做的一件事與一個疑問，預約時詢問可否同時做篩檢。</p>'+link('https://www.hpa.gov.tw/Pages/List.aspx?nodeid=4858','國健署')),
 tile('牙齒照護','確認上次塗氟日期','<p>詢問牙科下次可預約日期及補助資格。</p>'+link('https://dep.mohw.gov.tw/DOOH/fp-6718-86490-124.html','衛福部'))]:[])])}
 ${grid(stageGuides.filter(s=>fits(s.idx,s.idx)).map(s=>tile(s.title,s.cards[3][1],'<p>'+s.cards[3][2]+'</p><a href="#'+s.code+'">看這個階段的提醒 →</a>')))}
 <h2>預約行事曆</h2><p>自行選擇已約好的日期，下載後匯入個人行事曆。網站不會主動推播。</p>
 <div class="flow"><label>項目<select id="visit"><option>兒童健檢</option><option>疫苗門診</option><option>牙科</option><option>發展篩檢</option></select></label><label>預約日期<input id="when" type="date" required></label><button id="ics">產生行事曆檔</button></div><p id="exportDate" aria-live="polite"></p>
 ${fits(1,12)?`<h2>副食品 · 這週試什麼？</h2><p>以下是已開始副食品的餐點靈感，非完整營養處方。早產、吞嚥或過敏問題請先問醫療人員。讓孩子坐直，全程由大人看顧，依吞嚥能力調整質地。新食材一次只試一種。</p>
 ${grid([[1,6,'未滿 6 個月','先看準備度','未滿 4 個月不建議添加。先問兒科醫師是否已具備頭部控制等條件。'],[7,9,'6～8 個月','從熟悉的食材開始','南瓜蒸至軟爛壓泥。已分別試過後，可搭配煮熟磨細的肉泥與粥。'],[10,12,'9～11 個月','練習不同質地','把地瓜蒸軟壓碎，配煮透的細肉末粥。若仍不易吞嚥，先回到能處理的質地。']].filter(([a,b])=>fits(a,b)).map(([,,k,t,s])=>tile(k,t,s)))}
 ${fits(7,12)?'<p>一週搭配示例 · 僅用已適應的食材，蔬菜與肉類徹底煮熟後壓泥或磨細。</p><ol>'+['南瓜雞肉粥','地瓜豬肉粥','胡蘿蔔牛肉粥','花椰菜雞肉粥','南瓜牛肉粥','地瓜雞肉粥','胡蘿蔔豬肉粥'].map(s=>'<li>'+s+'</li>').join('')+'</ol>':''}
 ${link(nutrition,'國健署添加原則')}`:''}`
 }
 function calendar(){
 const date=document.getElementById('when')
 if(!date.reportValidity())return
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KidlabTW//Family//ZH','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@kidlabtw.com','DTSTAMP:'+stamp(new Date()),'DTSTART;VALUE=DATE:'+stamp(date.valueAsDate).slice(0,8),'SUMMARY:'+document.getElementById('visit').value,'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const a=document.createElement('a')
 a.download='kidlab.ics';a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(body)
 a.textContent='下載 '+date.value+' 的行事曆檔（.ics）'
 document.getElementById('exportDate').replaceChildren(a)
 }
 const field=(label,v='')=>`<label>${label}<input type="number" step="any" min="0" value="${v}" required></label>`
 function compare(){
 return `<div class="band"><a href="baby-prices.html">查尿布與濕巾的每片價格、歷次紀錄 →</a></div><h2>用品單價比較</h2><p>同款、同尺寸一起比。輸入折扣後含運總額，月費以 30 天平均用量估算，不含整包進位。</p>
 <section id="prices">${field('每天使用量（片）',6)}${grid(['A','B'].map(k=>tile('用品 '+k,'整筆訂單',field('實付金額（元）')+field('總片數'))))}<output aria-live="polite"></output></section>
 <h2>托嬰與幼兒園月費</h2><p>學期雜費先除以月數。若報價已扣補助，補助欄填 0。</p>
 <section id="fees">${grid(['A','B'].map(k=>tile('機構 '+k,'每月支出',field('月費（元）')+field('餐費、延托及雜費',0)+field('尚未扣除的補助',0))))}<output aria-live="polite"></output></section>
 <p>${f.links()}</p><h2>參觀時帶著問</h2><p>勾選只保留到離開此頁。</p>${grid(['A','B'].map(k=>tile('機構 '+k,'確認清單',['接送時間和延托費怎麼算？','臨時請假、停課如何退費？','誰負責每天交接和回覆家長？','能否提供完整收費明細與契約？'].map(s=>`<label class="tick"><input type="checkbox">${s}</label>`).join(''))))}`
 }
 function bind(id){
 if(id==='weekend')feed()
 if(id==='health'){
 document.getElementById('ics').onclick=calendar
 for(const key of ['when','visit'])document.getElementById(key).oninput=()=>document.getElementById('exportDate').replaceChildren()
 }
 if(id==='compare')for(const key of ['prices','fees']){
 const section=document.getElementById(key),out=section.querySelector('output')
 section.oninput=()=>{
 const inputs=[...section.querySelectorAll('input')]
 out.textContent='請填齊兩組有效金額與數量。'
 if(inputs.some(e=>!e.validity.valid))return
 const [a,b,c,d,e,g]=inputs.map(i=>i.valueAsNumber)
 const unit=key==='prices'
 if(unit&&(!c||!e||![a,c,e].every(Number.isSafeInteger)))return
 const x=unit?b/c*a*30:a+b-c,y=unit?d/e*a*30:d+e-g
 if(![x,y].every(n=>Number.isFinite(n)&&n>=0)){out.textContent='請核對金額，補助不可超過支出。';return}
 const money=n=>n.toLocaleString('zh-TW',{maximumFractionDigits:2})
 out.textContent=(unit?`每片 A ${money(b/c)} 元、B ${money(d/e)} 元。`:'')+`每月 A ${money(x)} 元、B ${money(y)} 元。`+(Math.abs(x-y)<0.005?'月費相同。':`${x<y?'A':'B'} 每月省 ${money(Math.abs(x-y))} 元。`)
 }
 section.oninput()
 }
 }
 const view=id=>wrap(pages[id],({weekend,health,compare,guide:allGuide})[id]())
 return {pages,view,bind,home}
})()
