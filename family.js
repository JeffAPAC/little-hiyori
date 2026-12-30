// 只記錄分齡與縣市，不需要生日或姓名。縣市順序對應政策頁。
const Family=(()=>{
 const key='hiyori-family-v1'
 const towns=["臺北市","新北市","基隆市","桃園市","新竹市","新竹縣","宜蘭縣","苗栗縣","臺中市","彰化縣","南投縣","雲林縣","嘉義市","嘉義縣","臺南市","高雄市","屏東縣","花蓮縣","臺東縣","澎湖縣","金門縣","連江縣"]
 const ages=['不限年齡','剛出生',...Array.from({length:11},(_,i)=>(i+1)+' 個月'),'1 歲（12 個月起）','2 歲','3 歲','4 歲','5 歲','6 歲（學前）','6 歲（小學）','7 歲','8 歲','9 至 11 歲','12 至 17 歲']
 const policy=[0,1,...Array(11).fill(2),3,4,5,5,6,7,8,9,9,10,11]
 let p={},persistent=true
 try{p=JSON.parse(localStorage.getItem(key))||{}}catch{persistent=false}
 const valid=(n,len,f=0)=>Number.isInteger(n)&&n>=0&&n<len?n:f
 let city=valid(p.city,22,-1),a=valid(p.a,ages.length),b=a?valid(p.b,ages.length):0
 const selected=[a,b].filter(Boolean)
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({city,a,b}))}catch{persistent=false}}
 const opts=(items,value,start=0)=>items.map((v,i)=>'<option value="'+(i+start)+'"'+(i+start===value?' selected':'')+'>'+v+'</option>').join('')
 const getRegion=()=>towns[city]?.slice(0,2).replace('臺','台')||'全部'
 const match=h=>city<0||h?.region===getRegion()&&(getRegion()!=='新竹'||(h.area==='新竹市')===(city===4))
 const accepts=e=>{
  if(e[0]==='親子飯店')return match(hotels.find(h=>h.id===e[6]))
  if(!a)return true
  if(e[1]==='兩寶一起')return selected.some(i=>i>=10&&i<=13)&&selected.some(i=>i>=17&&i<=19)
  return selected.some(i=>e[1]===ages[i]||(i===13&&e[1]==='12 個月'))
 }
 function controls(){
 return `<section class="family wrap" aria-label="家庭設定"><div class="family-fields">
 <label>所在地<select id="fc">${opts(['全台',...towns],city,-1)}</select></label>
 <label>孩子年齡<select id="fa">${opts(ages,a)}</select></label>
 <label>第二個孩子<select id="fb" ${a?'':'disabled'}>${opts(['未設定',...ages.slice(1)],b)}</select></label>
 <button id="fclear">清除設定</button></div>
 <small>${persistent?'只存於此瀏覽器，年齡需自行更新。':'無法儲存，設定僅本頁有效。'} 查補助請核對戶籍地。</small>
 <div class="shortcuts">${[['weekend','週末去哪玩'],['health','副食品與健康'],['compare','用品與送托'],['guide','孕期到入學']].map(([id,t])=>'<a href="#'+id+'" '+(location.hash==='#'+id?'aria-current="page"':'')+'>'+t+'</a>').join('')}</div></section>`
 }
 function bind(refresh){
 const el=id=>document.getElementById(id)
 for(const id of ['fc','fa','fb','fclear'])el(id)[id==='fclear'?'onclick':'onchange']=()=>{
 city=id==='fclear'?-1:+el('fc').value
 a=id==='fclear'?0:+el('fa').value
 b=a?+el('fb').value:0
 selected.splice(0,2,...[a,b].filter(Boolean))
 save()
 refresh()
 el(id).focus()
 }
 }
 function links(){
 return (selected.length?selected:[0]).map(i=>'<a class="outline" href="benefits.html?city='+city+'&amp;age='+policy[i]+'">'+(i?ages[i]+' · ':'')+'查補助</a>').join(' ')
 }
 return {get city(){return city},get a(){return a},selected,ages,policy,towns,get active(){return city>=0||a>0},get region(){return getRegion()},match,accepts,controls,bind,links}
})()
