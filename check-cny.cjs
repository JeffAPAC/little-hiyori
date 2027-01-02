const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const dom={},page=read('cny-traffic.html');
for (const f of ['app.js','index.html','site-nav.js','llms.txt','sitemap.xml'])assert.ok(read(f).includes('cny-traffic.html'),f);
for (const [,id] of page.matchAll(/ id="([\w-]+)"/g))dom[id]={};
dom.compareHour.value='10';
const context={console,assert,location:{hash:''},history:{replaceState(){}},document:{getElementById:id=>dom[id],addEventListener(){},querySelectorAll(){return []}},window:{addEventListener(){}}};
function test(){
 assert.equal(routes.length,12);assert.equal(DATA.news.length,47);
 assert.equal(Object.keys(SPEED.data).length,14);assert.equal(Object.keys(WORKDAYS).length,4);
 let tested=0,missing=0;
 for(let r=0;r<12;r++)for(let d=0;d<7;d++){
  route=r;day=d;render();
  const best=recommend(r,d);
  assert.ok(best.h>=6&&best.h<=16);
  assert.equal(best.low,Math.min(...getSpeeds(r,d).flatMap(row=>row.slice(best.h,best.h+2).map(v=>v[0]))));
  assert.ok(summary.includes(best.window)&&summary.includes('#r'+r+'-d'+d));
  assert.ok(!$('matrix').innerHTML.includes('NaN'));
  assert.equal($('hourly').innerHTML.match(/data-hour=/g).length,48);
  for(let h=0;h<24;h++){
   hour=h;showHourly(r,d);
   const gap=getSpeeds(r,d).some(row=>row[h]==null);
   if(gap)missing++;
   assert.equal($('inspect').innerHTML.includes('缺資料'),gap);tested++;
   $('compareHour').value=String(h);$('compareHour').onchange();
   assert.ok(!$('refNote').textContent.includes('NaN'));
  }
 }
 assert.equal(missing,1);
 for(const d of [0,1])for(const row of getSpeeds(0,d))assert.ok(row[8][0]>85);
 for(const row of getSpeeds(5,6)){assert.ok([7,8].every(i=>row[i][0]>=90));assert.ok([10,11].every(i=>row[i][0]<40))}
 $('compareHour').value='10';updateAdvice(5,6);assert.match($('refResults').innerHTML,/28.8.*92.9/);
 assert.ok(WORKDAYS['20240208'][0][8][0]>WORKDAYS['20240207'][0][8][0]);
 console.log('CNY pass',tested,'hourly selections, 84 windows');
}
vm.runInNewContext(read('cny-data.js')+'\n'+read('cny-traffic.js')+'\n('+test.toString()+')()',context);

