// 各表保留完整原始值，篩選只影響畫面。兒童資料不寫入網址或儲存空間。
;(() => {
 const el=id=>document.getElementById(id)
 const names=['南港','內湖','汐止','松山']
 const rows=id=>Array.from(el(id).rows).slice(1)
 const counts=rows('residents').map(row=>Array.from(row.cells).slice(3).map(c=>Number(c.textContent.replaceAll(',',''))))
 const cohort=(i,area)=>(counts[i][area]+2*counts[i+1][area])/3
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
  const full=rows('outlook').filter(r=>!r.hidden&&r.querySelector('.yes'))
  const schools=full.map(r=>r.cells[0].textContent.split('｜')[1].replace(/國中小$|國小$/,''))
  el('predicted').textContent=schools.join('、')
  el('dates').hidden=area===3
  el('qing').hidden=!show(2)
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
  for(const a of document.querySelectorAll('.links a'))lines.push(['來源',a.textContent,a.href])
  const csv=lines.map(r=>r.concat(Array(8-r.length).fill('')).map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}))
  a.download='school-data.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
})()
