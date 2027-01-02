'use strict';
let hour=8;
const speedYears=[2025,2026];
const pad=h=>String(h).padStart(2,'0');
const gate=k=>(k/10).toFixed(1);
const getSpeeds=(r,d)=>speedYears.map(y=>SPEED.data[dt(y,d,'iso').replaceAll('-','')]?.[r]||Array(24).fill(null));
function repeatSlow(r,d){
 const rows=getSpeeds(r,d),windows=[];
 for(let i=0;i<24;i++){
  if(rows.every(row=>row[i]&&row[i][0]<40)){
   if(windows.at(-1)?.[1]===i)windows.at(-1)[1]=i+1;
   else windows.push([i,i+1])
  }
 }
 return windows.map(([a,b])=>pad(a)+':00–'+pad(b)+':00').join('、');
}
function showHourly(r,d){
 const [road,a,b]=SPEED.bounds[r],rows=getSpeeds(r,d);
 $('km').textContent=days[d]+' · 國 '+road+' 約 '+gate(a)+' 至 '+gate(b)+' 公里。每格是該小時最慢門架區間的均速，點格子看位置。';
 $('hourly').innerHTML=[0,12].map(start=>{
  const hrs=Array.from({length:12},(_,i)=>start+i);
  return '<div class="hgrid"><span>時</span>'+hrs.map(i=>'<span>'+pad(i)+'</span>').join('')+rows.map((row,j)=>'<b>'+speedYears[j]+'</b>'+hrs.map(i=>{
   const v=row[i]?.[0],cls=v==null?'':v<40?'c4':v<60?'c2':v<80?'c1':'c0';
   return btn('data-hour="'+i+'" data-yr="'+j+'" class="'+cls+(hour===i?' chosen':'')+'" aria-label="'+speedYears[j]+'年 '+i+'時 '+(v??'缺資料')+'"',v==null?'—':Math.floor(v),i===hour)
  }).join('')).join('')+'</div>'
 }).join('')+'<div class="legend"><span><i class="c4"></i>低於 40</span><span><i class="c2"></i>40–59</span><span><i class="c1"></i>60–79</span><span><i class="c0"></i>80 以上</span><span>格內取整數部分</span></div>';
 $('inspect').innerHTML='<strong>'+pad(hour)+':00–'+pad(hour+1)+':00</strong>'+rows.map((row,i)=>{const v=row[hour];return '<div>'+speedYears[i]+' 年　'+(v?'<b>'+v[0].toFixed(1)+' km/h</b>　'+gate(v[1])+'–'+gate(v[2])+' 公里':'缺資料')+'</div>'}).join('');
 const common=repeatSlow(r,d);
 $('match').innerHTML='<b>兩年同時段都低於 40 km/h</b><br>'+(common||'沒有共同低速時段，個別年份仍可能壅塞。');
 if(rows.some(row=>row.includes(null)))$('match').innerHTML+='<br>2025 年初五 12:00–13:00 資料不足，此時段排除比較。';
 return common;
}


'use strict';
const $=id=>document.getElementById(id), routes=Object.keys(DATA.rs), days=['小年夜','除夕','初一','初二','初三','初四','初五'];
const start={2022:'01-30',2023:'01-20',2024:'02-08',2025:'01-27',2026:'02-15',2027:'02-04'};
const lengths={2022:9,2023:10,2024:7,2025:9,2026:9,2027:7};
function dt(y,d,fmt='short'){
 const date=new Date(Date.parse(y+'-'+start[y]+'T00:00:00Z')+86400000*d);
 if(fmt==='iso')return date.toISOString().slice(0,10);
 return (date.getUTCMonth()+1)+'/'+date.getUTCDate()+(fmt==='day'?'<span> '+'日一二三四五六'[date.getUTCDay()]+'</span>':'')
}
const mean=(r,d)=>{const arr=Object.values(DATA.rs[routes[r]]);return arr.reduce((s,x)=>s+x[d],0)/arr.length};
const pct=n=>+n.toFixed(1)+'%';
const scale=n=>n===0?0:n<10?1:n<20?2:n<35?3:4;
const link=(href,label,cls='')=>'<a href="'+href+'" target="_blank" rel="noopener" class="'+cls+'">'+label+'</a>';
const btn=(attr,txt,on)=>'<button '+attr+' aria-pressed="'+on+'">'+txt+'</button>';
const report=(y,d,p)=>DATA.news.find(n=>n.y==y&&n.d==d&&(n.h===12?0:1)===p);
const tally=(r,d,p)=>{let arr=DATA.news.filter(n=>n.d===d&&(n.h===12?0:1)===p);return [arr.filter(n=>n.info[r]).length,arr.length]};
const getFilter=()=>{let match=location.hash.match(/^#r(\d+)-d([0-6])$/);return match&&+match[1]<routes.length?[+match[1],+match[2]]:[0,0]};
let [route,day]=getFilter(),summary='';
function render(){
 const name=routes[route],dir=name.slice(2,4),num=name[1],road=name.slice(0,2);
 const ds=DATA.rs[name],ys=Object.keys(ds).reverse(),dates=days.map((_,d)=>mean(route,d)),same=ds[2024][day];
 $('road').innerHTML=[1,3,5].map(x=>btn('data-road="'+x+'"','國 '+x,num==x)).join('');
 $('dir').innerHTML=['南向','北向'].map(x=>btn('data-dir="'+x+'"',x,dir===x)).join('');
 $('route').innerHTML=routes.map((n,i)=>n.startsWith(road+dir)?'<option value="'+i+'" '+(route===i?'selected':'')+'>'+n.slice(4).replace('-',' 至 ')+'</option>':'').join('');
 $('days').innerHTML=days.map((s,d)=>btn('data-day="'+d+'"',s+'<small>'+dt(2027,d,'day')+'</small>',d===day)).join('');
 $('title').textContent=road+' '+dir+'｜'+name.slice(4).replace('-','－');
 const metric=(label,v,desc)=>'<div class="metric"><span>'+label+'</span><b>'+v+'</b><small>'+desc+'</small></div>';
 const count=[0,1].map(p=>tally(route,day,p));
 $('metrics').innerHTML=metric(days[day]+'平均壅塞比例',pct(dates[day]),ys.at(-1)+'–2025 年 · 共 '+ys.length+' 年')+count.map(([k,n],p)=>metric((p?'下午':'上午')+'曾通報車多',n?k+' <small>/ '+n+' 年</small>':'無資料',n?'同日有 '+n+' 份通報可比':'未取得當日通報')).join('');
 const row=(label,arr,period)=>'<div class="matrixRow"><div class="label">'+label+'</div>'+arr.map((v,d)=>btn('data-day="'+d+'" class="c'+scale(v)+(day===d?' chosen':'')+'" aria-label="'+period+' '+days[d]+' '+pct(v)+'" title="'+period+' '+days[d]+' '+pct(v)+'"',pct(v),day===d)).join('')+'</div>';
 $('matrix').innerHTML='<div class="matrixRow"><div></div>'+days.map((s,d)=>'<div class="'+(d===day?'chosen':'')+'">'+s+'</div>').join('')+'</div>'+ys.map(y=>row(y+'<small>放 '+lengths[y]+' 天</small>',ds[y],y)).join('')+row('平均',dates,'歷年平均');
 $('legend').innerHTML=['0%','低於 10%','10–未滿 20%','20–未滿 35%','35% 以上'].map((s,i)=>'<span><i class="c'+i+'"></i>'+s+'</span>').join('');
 let peak=Math.max(...dates),tops=days.filter((_,d)=>dates[d]===peak).join('、');
 $('same').innerHTML='<strong>2024 和 2027 的假期都從週四放到週三。</strong> 2024 年'+days[day]+'這段的壅塞比例為 '+same+'%。跨年平均最高的是'+tops+'（'+pct(peak)+'）。';
 $('bulletins').innerHTML='<div class="bullet"><strong>年份</strong><strong>上午</strong><strong>下午</strong></div>'+[2026,2025,2024,2023].map(y=>'<div class="bullet"><b>'+y+'<small>'+dt(y,day)+'</small></b>'+[0,1].map(p=>{const n=report(y,day,p);return n?link(n.url,n.info[route]||'未列入',n.info[route]?'':'miss'):'<span class="miss">缺通報</span>'}).join('')+'</div>').join('');
 const f=DATA.forecast.find(a=>a[0]===day&&a[1]===route);
 const time=h=>(h>24?'翌日 ':'')+String(h>24?h-24:h).padStart(2,'0')+':00';
 $('forecast').innerHTML='<div class="title"><h2>去年事前預報</h2>'+link('https://www.freeway.gov.tw/Upload/Html/20251020337/inf/jam.pdf','2026 預報原表')+'</div><p>'+(f?'<strong>'+time(f[2])+' – '+time(f[3])+'</strong>'+road+' '+dir+' '+f[4]+'（'+days[day]+'）':'2026 年'+days[day]+'的重點預報表中，未配對到這段的預警時段。')+'</p><div class="note">僅供對照當年規劃，可能涵蓋相鄰路段。這是 2026 年事前預測，不能當成當天實測或 2027 年預報。</div>';
 $('dayName').textContent='2027 '+dt(2027,day)+' · '+days[day];
 $('rank').innerHTML=routes.map((n,i)=>[n,i,mean(i,day)]).filter(a=>a[1]!==route).sort((a,b)=>b[2]-a[2]).map(([n,i,v])=>'<button class="ranking" data-route="'+i+'"><i style="width:'+v+'%"></i><span>'+n.slice(0,4)+'　'+n.slice(4)+'</span><b>'+pct(v)+'</b></button>').join('');
 $('sources').innerHTML=Object.entries(DATA.sources).map(([y,url])=>link(url+'#page='+(y==2025?11:10),y+' 年表 '+(y==2025?'10–12':'9–11'))).join('');
 const tag='#r'+route+'-d'+day;
 if(location.hash!==tag)try{history.replaceState(null,'',tag)}catch{}
 summary=['春節國道路況｜'+days[day]+'（2027/'+dt(2027,day)+'）',name,ys.at(-1)+'–2025 同日平均壅塞比例 '+pct(dates[day])+'，同為七天連假的 2024 年是 '+same+'%。','2023–2026 取得的通報中，'+count.map(([k,n],p)=>(p?'下午':'上午')+(n?'有 '+k+'/'+n+' 年提到車多':'缺資料')).join('、')+'。','歷史紀錄僅供參考，出發前查 https://1968.freeway.gov.tw/'].join('\n');
 const common=showHourly(route,day);
 summary+='\n'+updateAdvice(route,day)+'\n小日和 https://kidlabtw.com/cny-traffic.html'+tag;
 summary+='\n2025、2026 年最慢門架區間均速都低於 40 km/h 的時段（台灣時間）'+(common?'為 '+common:'沒有重疊')+'。';
 $('share').textContent='複製路況摘要';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const x=b.dataset,cur=routes[route];
 if(x.hour!==undefined){
  hour=+x.hour;showHourly(route,day);
  $('hourly').querySelector('[data-hour="'+hour+'"][data-yr="'+x.yr+'"]').focus({preventScroll:true});return;
 }
 if(x.day!==undefined)day=+x.day;
 else if(x.road||x.dir){const prefix='國'+(x.road||cur[1])+(x.dir||cur.slice(2,4));if(cur.startsWith(prefix))return;route=routes.findIndex(n=>n.startsWith(prefix))}
 else if(x.route!==undefined)route=+x.route;else return;
 const parent=b.closest('[id]')?.id;
 render();
 if(parent==='rank')$('road').closest('section').scrollIntoView({block:'start'});
 else if(parent){let key=Object.keys(x)[0];$(parent).querySelector('[data-'+key+'="'+x[key]+'"]')?.focus({preventScroll:true})}
});
$('route').onchange=e=>{route=+e.target.value;render()};
window.addEventListener('hashchange',()=>{if(location.hash==='#plans')return;[route,day]=getFilter();render()});
$('share').onclick=async()=>{try{await navigator.clipboard.writeText(summary);$('share').textContent='已複製摘要'}catch{let box=$('copy').querySelector('textarea');box.value=summary;$('copy').showModal();box.select()}};
function csv(name,rows){
 const str='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type:'text/csv;charset=utf-8'}));a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
$('csv').onclick=()=>csv('春節歷年壅塞比例',[['日期','農曆','假期天數','國道','方向','路段','壅塞比例(%)','資料來源'],...routes.flatMap(n=>Object.entries(DATA.rs[n]).flatMap(([y,arr])=>arr.map((v,d)=>[dt(y,d,'iso'),days[d],lengths[y],n.slice(0,2),n.slice(2,4),n.slice(4),v,DATA.sources[Math.max(2023,+y)]])))]);
$('newsCsv').onclick=()=>csv('春節路況通報',[['日期','農曆','發布時','時段',...routes,'來源'],...DATA.news.map(n=>[dt(n.y,n.d,'iso'),days[n.d],n.h,n.h===12?'上午':'下午',...routes.map((_,i)=>n.info[i]||'未列入'),n.url])]);
$('speedCsv').onclick=()=>csv('春節逐時最慢區間',[['日期','農曆','報表小時','路段','最低區間均速(km/h)','起點公里','終點公里','來源'],...routes.flatMap((n,r)=>days.flatMap((s,d)=>getSpeeds(r,d).flatMap((row,i)=>row.map((v,h)=>[dt(speedYears[i],d,'iso'),s,h,n,v?.[0]??'',v?gate(v[1]):'',v?gate(v[2]):'','交通部高速公路局「交通資料庫」M05A']))))]);
// Each 2-hour window must be complete in both years. Maximise its lowest hourly bottleneck speed.
function recommend(r,d){
 const rows=getSpeeds(r,d);
 const slots=[];
 for(let h=6;h<=16;h++){
  const a=rows.flatMap(row=>row.slice(h,h+2));
  if(a.length!==4||a.some(x=>!x))continue;
  const low=Math.min(...a.map(x=>x[0]));
  slots.push({h,low,window:pad(h)+':00–'+pad(h+2)+':00'});
 }
 return slots.sort((a,b)=>b.low-a.low||a.h-b.h)[0];
}
function updateAdvice(r,d){
 const p=recommend(r,d),routeName=routes[r],north=routeName.includes('北向');
 const verdict=p.low>=60?'優先考慮':p.low>=40?'仍可能慢行':'白天難避開車潮';
 const note=p.low>=60?'兩年這兩個小時，最慢門架區間的均速都達到 60 公里／小時以上。':p.low>=40?'即使在白天較好的時段，仍有區間均速不到 60 公里／小時。請預留緩衝。':'沒有連續兩小時能在兩年都維持 40 公里／小時以上，能換日期就先換。';
 const summary=days[d]+' '+p.window+' '+verdict+'，以通過這段的時間計算。';
 $('rec').innerHTML='<div class="pickup"><strong>'+days[d]+' · '+verdict+'</strong><span>'+p.window+'</span><small>通過這段國道的時間</small></div><div><b>兩年這段時間，最低為 '+p.low.toFixed(1)+' km/h</b><p>'+note+'</p><p class="note">比較 2025、2026 同一農曆日 06–18 時的連續兩小時，選兩年最低均速最高的一組。同分取較早時段。門架位置和家裡有距離，請扣掉到這裡的車程與休息時間。</p></div>';
 const idx=north?['14','15']:['08','07'];
 const labels=north?['2/10 初五','2/11 請假']:['2/4 小年夜','2/3 請假'];
 const compare=idx.map(s=>WORKDAYS['202402'+s][r]);
 let clock=Number($('compareHour').value);
 const speed=compare.map(row=>row[clock]?.[0]);
 const delta=speed[1]-speed[0];
 $('refTitle').textContent=(north?'初五回程，還是請初六？':'小年夜返鄉，還是提前一天？');
 $('refName').textContent=routeName+' · 2024 同星期、同假期位置比較';
 $('refResults').innerHTML=speed.map((v,i)=>'<div><b>'+labels[i]+'</b><br>'+(v==null?'缺資料':v.toFixed(1)+' km/h')+'<small>對照 2024/2/'+Number(idx[i])+'</small></div>').join('');
 $('refNote').textContent=!Number.isFinite(delta)?'歷史樣本不足，這一小時不比較。':(Math.abs(delta)<5?'兩天差距不到 5 km/h，不建議單為車速請假。':(delta>0?'請假日較快 ':'原連假日較快 ')+Math.abs(delta).toFixed(1)+' km/h。')+' 僅有一年的對照，請假前也要看學校和托育行事曆。';
 return summary;
}
$('compareHour').onchange=()=>updateAdvice(route,day);
document.querySelectorAll('[data-plan]').forEach(btn=>btn.onclick=()=>{
 const [r,d,h]=btn.dataset.plan.split(',').map(Number);route=r;day=d;hour=h;
 $('compareHour').value=String(h);render();$('controls').scrollIntoView({block:'start'});
});

render();
