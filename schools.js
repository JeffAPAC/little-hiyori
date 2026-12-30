// 各表保留完整原始值，篩選只影響畫面。兒童資料不寫入網址或儲存空間。
;(() => {
 const el=id=>document.getElementById(id)
 const names=['南港','內湖','汐止','松山']
 const rows=id=>Array.from(el(id).rows).slice(1)
 const counts=rows('residents').map(row=>Array.from(row.cells).slice(3).map(c=>Number(c.textContent.replaceAll(',',''))))
 const cohort=(i,area)=>(counts[i][area]+2*counts[i+1][area])/3
 // Birth years 2019–21, district order follows the picker. Source 22 for Songshan.
 const births=rows('birthTable').slice(2,5).map((r,i)=>[...Array.from(r.cells).slice(1,4).map(c=>Number(c.textContent.replaceAll(',',''))),[1488,1312,1181][i]])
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
  resident:i===3?null:100*cohort(1,i)/cohort(0,i)
 }))
 const schoolsData=rows('outlook').map((r,i)=>{
  const [area,name]=r.cells[0].textContent.split('｜')
  const trend=trends.find(t=>t.name===area)
  const history=Array.from(rows('schools')[i].cells).slice(1,4).map(c=>c.textContent.trim())
  const current=r.cells[3].textContent.trim()
  const calc=(...factors)=>projection(history,current,trend.birth,trend.resident,...factors)
  const base=calc(),badge=r.cells[4].querySelector('b')
  badge.textContent=base?.answer??'待查'
  badge.className=!base?'':base.answer==='會滿'?'yes':'no'
  return {r,area,name,trend,current,calc,base}
 })
 const pick=el('schoolPick'), inputs=['moveIn','choice','capacity'].map(el)
 function scenario(){
  const s=schoolsData[Number(pick.value)],target=el('schoolResult')
  if(!s?.base){target.textContent='資料待查，暫不預測。';return}
  const p=s.calc(...inputs.map(e=>Number(e.value)))
  const context=s.current==='額滿'?'列額滿':s.current==='解除'?'已解除額滿':'未列額滿'
  const result=document.createElement('strong')
  result.textContent=s.name+'｜基準'+s.base.answer+'，試算'+p.answer
  target.replaceChildren(result,document.createElement('br'),
    '近三屆有 '+p.reviews+' 屆額滿需審查，115 學年'+context+'。預測門檻 '+p.limit+'，壓力指數由 '+s.base.pressure.toFixed(1)+' 變為 '+p.pressure.toFixed(1)+'。')
  target.append(s.trend.resident===null?'松山只採出生數。':'若改用出生數，試算結果為「'+p.alternate+'」。')
  if(Math.abs(p.pressure-p.limit)<5||p.answer!==p.alternate)target.append('結果對假設較敏感，建議先查今年實收名額。')
 }
 function resetFactors(){inputs.forEach(e=>e.value='0');scenario()}
 pick.onchange=resetFactors
 inputs.forEach(e=>e.onchange=scenario)
 el('baseline').onclick=resetFactors
 let active=0
 const show=i=>!active||active===i+1
 function update(){
  const yr=Number(el('year').value)
  const ratio=(100+Number(el('demand').value))/(100+Number(el('seats').value))
  const results=names.slice(0,3).flatMap((name,i)=>show(i)?[name+' '+(100*cohort(yr-2026,i)/cohort(0,i)*ratio).toFixed(1)]:[])
  el('result').textContent=yr+' 年相對入學壓力　'+results.join('　')
  rows('population').forEach((row,i)=>row.classList.toggle('chosen',i+2026===yr))
 }
 function filter(area){
  active=area
  el('songshanNote').hidden=!show(3)
  el('lakeNote').hidden=!show(1)
  for(const id of ['births','forecast'])el(id).hidden=area===4
  el('scopeNote').hidden=area!==0&&area!==4
  document.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.area)===area)))
  for(const id of ['outlook','schools']){
   for(const row of rows(id))row.hidden=!!area&&!row.cells[0].textContent.startsWith(names[area-1])
  }
  const items=trends.filter((_,i)=>show(i)).map(t=>{
   const li=document.createElement('li')
   li.textContent=t.name+'｜出生數指數 '+t.birth.toFixed(1)+(t.resident===null?'（採用）':'，設籍指數 '+t.resident.toFixed(1)+'（採用）')
   return li
  })
  el('cohorts').replaceChildren(...items)
  pick.replaceChildren()
  schoolsData.forEach((s,i)=>{if(!s.r.hidden)pick.add(new Option(s.area+'｜'+s.name,String(i)))})
  resetFactors()
  const full=rows('outlook').filter(r=>!r.hidden&&r.querySelector('.yes'))
  const schools=full.map(r=>r.cells[0].textContent.split('｜')[1].replace('青山國中小（國小部）','青山（國小部）').replace(/國小$/,''))
  el('predicted').textContent=schools.join('、')
  el('dates').hidden=area===3
  el('qingshan').hidden=!show(2)
  rows('cutoffs').forEach((row,i)=>row.hidden=!show([0,1,3][i]))
  rows('birthIndex').forEach((row,i)=>row.hidden=!show(i))
  for(const id of ['birthTable','population','residents']){
   for(const row of el(id).rows)Array.from(row.cells).slice(-3).forEach((cell,i)=>cell.hidden=!show(i))
  }
  document.querySelectorAll('#births svg g').forEach((g,i)=>g.style.display=show(i)?'':'none')
  document.querySelectorAll('#births > b').forEach((b,i)=>b.hidden=!show(i))
  update()
  if(el('byear').value&&el('period').value)entry()
 }
 function entry(){
  const y=el('byear').value,p=el('period').value
  const target=el('enrol')
  if(!y||!p){target.textContent='請選出生年及日期區間。資料只在本頁計算。';return}
  const yr=Number(y)+6+Number(p)
  target.textContent='預計 '+yr+' 年 9 月入學（'+(yr-1911)+' 學年度）。'
  const link=document.createElement('a')
  if(active===4&&yr>=2027){
   if(yr!==2027){target.append('松山區目前只提供 116 學年預測。');return}
   link.href='#history';link.textContent='看松山區預測 ↑'
  }else if(yr>=2027&&yr<=2031){
   el('year').value=String(yr)
   update()
   link.href='#forecast';link.textContent='看這一年的推估 ↓'
  }else if(yr<=2026){
   link.href='#history';link.textContent='查歷年公告 ↓'
  }else{
   target.append('人口推估只到 2031 年，尚無該屆數據。');return
  }
  target.append(link)
 }
 for(const id of ['byear','period'])el(id).onchange=entry
 for(const id of ['year','seats','demand'])el(id).onchange=update
 document.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>filter(Number(b.dataset.area)))
 filter(location.hash==='#songshan'?4:0)
 function openAnchor(){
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
