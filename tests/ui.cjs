// Run from the repository root. Serve tracked site assets in memory only.
const {chromium}=require(process.env.PW_MODULE || 'playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const origin='http://localhost'
async function test(browser,width){
  const ctx=await browser.newContext({viewport:{width,height:850},locale:'zh-TW'})
  const p=await ctx.newPage()
  p.setDefaultTimeout(4000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await p.route('**/*',route=>{
    const u=new URL(route.request().url())
    if(u.origin!==origin)return route.fulfill({status:204})
    const file=u.pathname.slice(1)||'index.html'
    if(!/^[\w.-]+\.(html|js|css|svg|jpg|webp|png|avif|woff2|json)$/.test(file)||!fs.existsSync(file)){
      errors.push(file)
      return route.fulfill({status:404})
    }
    return route.fulfill({path:file})
  })
  const one=s=>p.locator(s).first()
  const click=s=>one(s).click()
  const layout=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),p.url())
  try{
    await p.goto(origin)
    await one('#fa').waitFor()
    await layout()
    await p.screenshot({path:'test-results/home-'+width+'.png'})
    const school=p.locator('footer a[href="schools.html"]')
    assert.equal(await school.count(),1)
    assert(await school.isVisible())
    const bounds=await school.boundingBox()
    assert(bounds && bounds.x>=0 && bounds.x+bounds.width<=width+1)
    assert(await p.locator('footer a[href^="https://"][rel~=noopener]').count()>=2)
    await one('#fa').selectOption({label:'9 個月'})
    await one('#fb').selectOption({label:'5 歲'})
    await p.reload()
    assert.equal(await one('#fa').inputValue(),'10')
    assert.equal(await one('#fb').inputValue(),'17')
    await click('#fclear')
    await p.goto(origin+'/#play')
    await click('.filter button:nth-child(2)')
    assert.equal(await one('.filter button:nth-child(2)').getAttribute('aria-pressed'),'true')
    await click('article .open')
    await click('dialog[open] .dlg-actions [aria-pressed=false]')
    await p.keyboard.press('Escape')
    await p.goto(origin+'/#saved')
    await click('main .fav[aria-pressed=true]')
    assert.equal(await p.locator('main .fav[aria-pressed=true]').count(),0)
    await p.goto(origin+'/weekly.html')
    assert(await p.locator('a[href^="weekly-"]').count()>0)
    await layout()
    await p.goto(origin+'/hotels.html')
    await layout()
    await p.screenshot({path:'test-results/hotels-'+width+'.png'})
    const facts=await p.locator('#facts dd').evaluateAll(nodes=>nodes.map(n=>{
      const r=n.getBoundingClientRect()
      return r.x>=0 && r.right<=innerWidth && n.clientHeight<=parseFloat(getComputedStyle(n).lineHeight)+1
    }))
    assert.deepEqual(facts,[true,true,true])
    await click('[data-area="宜蘭"]')
    await click('[data-filter=baby]')
    const count=await p.locator('.hcard').count()
    assert(count>0&&count<50)
    await click('.hcard [data-save]')
    await click('[data-filter=saved]')
    assert.equal(await p.locator('.hcard').count(),1)
    await click('.hcard [data-save]')
    await click('#reset')
    for(let i=0;i<3;i++)await click('.hcard [data-add][aria-pressed=false]')
    await click('#compare')
    assert.equal(await p.locator('.comparison thead th').count(),4)
    await click('[data-budget]')
    const fields=p.locator('.calc input')
    for(const [i,v] of ['4000','2','500','300','200','100'].entries())await fields.nth(i).fill(v)
    assert.equal((await one('.total b').innerText()).replace(/\D/g,''),'8900')
    await layout()
    assert.deepEqual(errors,[])
    console.log('PASS',width,'family, stories, saved, archive, hotels, cost')
  }catch(e){
    console.error(errors)
    await p.screenshot({path:'test-results/fail-'+width+'.png'})
    throw e
  }finally{await ctx.close()}
}
;(async()=>{
  const browser=await chromium.launch()
  try{for(const width of [390,1440,320,768])await test(browser,width)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
