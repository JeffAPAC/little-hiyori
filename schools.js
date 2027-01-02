// 各表保留完整原始值，篩選只影響畫面。兒童資料不寫入網址或儲存空間。
;(() => {
 const el=id=>document.getElementById(id)
 const names=['南港','內湖','汐止','松山','文山','中和','永和','三重','蘆洲','士林']
 const rows=id=>Array.from(el(id).rows).slice(1)
 const counts=rows('residents').map(row=>Array.from(row.cells).slice(3).map(c=>Number(c.textContent.replaceAll(',',''))))
 const cohort=(i,area)=>(counts[i][area]+2*counts[i+1][area])/3
 // Birth years 2019–21, district order follows the area buttons. Sources 22, 23, 30, 31 and 34–36.
 const births=rows('birthTable').slice(2,5).map((r,i)=>[...Array.from(r.cells).slice(1,4).map(c=>Number(c.textContent.replaceAll(',',''))),[1488,1312,1181][i],[2136,1848,1692][i],[2755,2457,2218][i],[1260,1081,994][i],[2645,2467,2251][i],[1529,1433,1308][i],[2287,2009,1813][i]])
 function projection(history,current,birth,resident,move=0,choice=0,capacity=0){
  if(history.length!==3||!history.every(v=>['額滿','額滿免審','未列'].includes(v))||!['額滿','解除','未列'].includes(current)||!(birth>0)||!Number.isFinite(birth)||!(resident==null||resident>0&&Number.isFinite(resident)))return null
  const reviews=history.filter(x=>x==='額滿').length
  const limit=current==='額滿'?(reviews===3?85:100):current==='解除'||history.slice(0,2).some(v=>v!=='未列')?110:120
  const factor=(1+move/100)*(1+choice/100)/(1+capacity/100)
  const pressure=(resident??birth)*factor
  const label=value=>value>=limit?'會滿':'不會滿'
  return {reviews,limit,pressure,answer:label(pressure),alternate:label(birth*factor)}
 }
 const trends=names.map((name,i)=>({
  name,birth:100*(births[1][i]+2*births[2][i])/(births[0][i]+2*births[1][i]),
  resident:i>=3?null:100*cohort(1,i)/cohort(0,i)
 }))
 const schoolsData=rows('outlook').map((r,i)=>{
  const [area,name]=r.cells[0].textContent.split('｜')
  const trend=trends.find(t=>t.name===area)
  const history=Array.from(rows('schools')[i].cells).slice(1,4).map(c=>c.textContent.trim())
  const current=r.cells[3].textContent.trim()
  const base=projection(history,current,trend.birth,trend.resident),badge=r.cells[4].querySelector('b')
  badge.textContent=base?.answer??'待查'
  badge.className=!base?'':base.answer==='會滿'?'yes':'no'
  return {area,name,trend,base}
 })
 let active=0
 const show=i=>!active||active===i+1
 function filter(area){
  active=area
  el('wenshanNote').hidden=el('wenBirth').hidden=!show(4)
  el('longScope').hidden=area!==0
  el('songshanNote').hidden=!show(3)
  el('zhongNote').hidden=area!==6
  el('yongNote').hidden=area!==7
  el('zhongBirth').hidden=!show(5)
  el('yongBirth').hidden=!show(6)
  for(const [i,id] of ['sanchong','luzhou','shilin'].entries()){
   el(id+'Birth').hidden=!show(i+7)
   el(id+'Note').hidden=area!==i+8
  }
  el('lakeNote').hidden=!show(1)
  for(const id of ['births','forecast'])el(id).hidden=area>=4
  el('scopeNote').hidden=area!==0&&area!==4
  document.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.area)===area)))
  for(const id of ['outlook','schools']){
   for(const row of rows(id))row.hidden=!!area&&!row.cells[0].textContent.startsWith(names[area-1])
  }
  const items=trends.filter((_,i)=>show(i)).map(t=>{
   const li=document.createElement('li')
   li.textContent=t.name+'｜'+(t.resident??t.birth).toFixed(1)+'（'+(t.resident===null?'出生':'設籍')+'人數）'
   return li
  })
  el('cohorts').replaceChildren(...items)
  const full=rows('outlook').filter(r=>!r.hidden&&r.querySelector('.yes'))
  const schools=full.map(r=>r.cells[0].textContent.split('｜')[1].replace('青山國中小（國小部）','青山（國小部）').replace(/國小$/,''))
  el('predicted').textContent=schools.join('、')||'本區暫無預測額滿學校'
  el('dates').hidden=area===3||(area>=6&&area<=9)
  el('qingshan').hidden=!show(2)
  rows('cutoffs').forEach((row,i)=>row.hidden=!show([0,1,3,4,9,9][i]))
  rows('birthIndex').forEach((row,i)=>row.hidden=!show(i))
  for(const id of ['birthTable','population','residents']){
   for(const row of el(id).rows)Array.from(row.cells).slice(id==='residents'?3:1,id==='residents'?6:4).forEach((cell,i)=>cell.hidden=!show(i))
  }
  document.querySelectorAll('#births svg g').forEach((g,i)=>g.style.display=show(i)?'':'none')
  document.querySelectorAll('#births > b').forEach((b,i)=>b.hidden=!show(i))
 }
 const anchors=['','nangang','neihu','xizhi','songshan','wenshan','zhonghe','yonghe','sanchong','luzhou','shilin']
 document.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>{
  const area=Number(b.dataset.area)
  filter(area)
  window.history.replaceState(null,'',location.pathname+location.search+(area?'#'+anchors[area]:''))
 })
 const district=()=>Math.max(0,anchors.indexOf(location.hash.slice(1)))
 filter(district())
 function openAnchor(){
  if(district())filter(district())
  if(['#model','#tools'].includes(location.hash)){
   window.history.replaceState(null,'',location.pathname+location.search)
   window.scrollTo(0,0)
   return
  }
  const target=el(location.hash.slice(1))
  const panel=target?.closest('details')
  if(panel&&!panel.open){panel.open=true;target.scrollIntoView()}
 }
 window.addEventListener('hashchange',openAnchor)
 openAnchor()
 el('csv').onclick=()=>{
  const lines=[]
  const labels=['額滿紀錄與預測','春季公告','最後設籍','出生登記','設籍指數','出生指數','設籍人數']
  document.querySelectorAll('.report table').forEach((table,i)=>{
   for(const row of table.rows)lines.push([labels[i],...Array.from(row.cells,c=>(table.id==='outlook'&&row.rowIndex===0&&c.cellIndex?c.firstChild.textContent.trim()+'學年'+(c.cellIndex===4?'預測':'公告'):c.textContent.trim()).replace(/(\d),(\d)/g,'$1$2'))])
  })
  lines.push(['116基準','行政區','校名','出生數指數','設籍指數','判斷門檻','基準預測','出生數交叉檢查'])
  for(const s of schoolsData)lines.push(['116基準',s.area,s.name,s.trend.birth.toFixed(1),s.trend.resident?.toFixed(1)??'缺資料',String(s.base?.limit??''),s.base?.answer??'待查',s.trend.resident===null?'無第二來源':s.base?.alternate??'待查'])
  for(const p of document.querySelectorAll('#qingshan p'))lines.push(['汐止青山',p.textContent.trim()])
  for(const a of document.querySelectorAll('.links a'))lines.push(['來源',a.textContent,a.href])
  const csv=lines.map(r=>r.concat(Array(8-r.length).fill('')).map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}))
  a.download='school-data.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
})()
