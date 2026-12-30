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
