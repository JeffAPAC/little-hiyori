// Run with node check.cjs from repository root.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const el={classList:{toggle(){}},showModal(){},close(){}}
const ctx={document:{querySelector:()=>el},location:{hash:''},window:{},scrollTo(){}}
vm.runInNewContext(read('content.js')+'\n'+read('app.js')+'\nthis.data=entries;this.routes=Object.keys(pages)',ctx)
assert.equal(new Set(ctx.data.map(x=>x[2])).size,ctx.data.length)
for(const route of ctx.routes){ctx.location.hash='#'+route;ctx.window.onhashchange()}
ctx.data.forEach((_,i)=>{ctx.openCard(i);ctx.toggle(i);ctx.toggle(i)})
for(const p of fs.readdirSync('.').filter(p=>/\.(html|md)$/.test(p)||p==='app.js')){
 for(const [,link] of read(p).matchAll(/(?:href="|src="|\]\()([a-zA-Z0-9_.-]+\.[a-z]+)(?=["#)])/g))assert(fs.existsSync(link),p+' missing '+link)
}
for(const name of fs.readdirSync('.').filter(x=>/^weekly-.*\.html$/.test(x)))assert(read('weekly.html').includes(name))
console.log('OK',ctx.data.length,'entries',ctx.routes.length,'routes and local links')
