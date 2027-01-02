// node record-price.cjs cos-9973355 YYYY-MM-DD 1596 available
const fs=require('node:fs'),db=require('./discovery.json')
const [id,day,v,stock]=process.argv.slice(2)
const item=db.goods.find(x=>x.id===id)
const today=new Date(Date.now()+28800000).toISOString().slice(0,10)
if(!item||!/^\d{4}-\d{2}-\d{2}$/.test(day)||new Date(day).toISOString().slice(0,10)!==day||
 day<=item.history.at(-1)[0]||day>today||!Number.isSafeInteger(+v)||+v<1||!['available','sold'].includes(stock))
 throw Error('請確認品號、較新的查價日、正整數價格與 available 或 sold')
item.history.push([day,+v,stock==='sold'])
const files=require('./generate-discovery.cjs')(db)
fs.writeFileSync('discovery.json',JSON.stringify(db,null,2)+'\n')
for(const [name,html] of Object.entries(files))fs.writeFileSync(name,html)
console.log('Recorded',id,day)
