const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=['hotels-data.js','content.js','family.js','daily.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n')
const context={localStorage:{getItem:()=>JSON.stringify({city:1,a:10,b:17})},Date:class extends Date{static now(){return Date.parse('2026-12-30T04:00Z')}}}
vm.runInNewContext(src+'\nthis.f=Family;this.d=Daily;this.list=hotels;this.cards=entries',context)
const {f,d,list,cards}=context
assert.equal(f.towns.length,22)
assert.equal(f.ages.length,f.policy.length)
assert.equal(f.policy[10],2)
assert.equal(f.policy[17],6)
assert.equal(list.filter(f.match).length,8)
assert(cards.filter(f.accepts).some(e=>e[1]==='兩寶一起'))
assert(d.view('weekend').includes('鶯歌分館'))
assert(!d.view('weekend').includes('和美鎮立'))
context.Date.now=()=>Date.parse('2027-01-02T03:00Z')
assert(!d.view('weekend').includes('鶯歌分館'))
assert(d.view('weekend').includes('新店分館'))
assert(d.view('health').includes('6～12 個月'))
assert(d.view('health').includes('5～未滿 7 歲'))
for(const id in d.pages)assert(d.view(id).includes(d.pages[id]))
for(let city=-1;city<22;city++){
 for(let a=0;a<f.ages.length;a++){
 const prefs=vm.runInNewContext(fs.readFileSync('family.js','utf8')+'\nFamily',{localStorage:{getItem:()=>JSON.stringify({city,a})}})
 assert(prefs.links().includes('city='+city+'&amp;age='+f.policy[a]+'"'))
 if(city===4||city===5)assert.equal(list.filter(prefs.match).length,3)
 }
}
console.log('OK family, policy links, regional hotels, weekend expiry and health')

for(const [a,code,age] of [[11,'m10','10 個月'],[12,'m11','11 個月'],[13,'m12','12 個月'],[18,'pre6','6 歲（學前）'],[19,'school6','6 歲（小學）']]){
 const c={localStorage:{getItem:()=>JSON.stringify({a})},card:String}
 const {items,guide,home,health}=vm.runInNewContext(src+'\n;({items:entries.filter(e=>e[0]!=="親子飯店"&&Family.accepts(e)),guide:Daily.view("guide"),home:Daily.home(),health:Daily.view("health")})',c)
 assert.equal(items.length,5)
 assert(items.every(e=>e[1]===age&&e[4].length===3&&new URL(e[5]).protocol==='https:'))
 for(const html of [home,health,guide.split('<details>')[0]])assert(html.includes('href="#'+code+'"'),code)
}
const pair=vm.runInNewContext(src+'\n;entries.filter(e=>e[0]!=="親子飯店"&&Family.accepts(e))',{localStorage:{getItem:()=>JSON.stringify({a:12,b:19})}})
assert.deepEqual([...new Set(pair.map(e=>e[1]))].sort(),['11 個月','6 歲（小學）','兩寶一起'].sort())
console.log('OK stage guides, selected ages, pair and health links')
