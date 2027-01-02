// Run from the project root. No physical microphone, real recordings or remote requests.
const {chromium} = require(process.env.PW_MODULE || 'playwright')
const assert = require('node:assert/strict')
const origin = 'http://localhost'
async function exercise(browser, width) {
  const page = await browser.newPage({viewport:{width,height:850}, locale:'zh-TW'})
  page.setDefaultTimeout(12000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  let failDownload = false
  await page.route('**/*', route=>{
    const req = route.request()
    const url = new URL(req.url())
    if (req.method() !== 'GET' || req.postData()) errors.push('unexpected data transfer')
    if (url.origin === origin && /^\/[\w.-]+$/.test(url.pathname))
      return route.fulfill({path:url.pathname.slice(1)})
    if (url.href === 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@0.10.35/audio_bundle.mjs') {
      if (failDownload) return route.abort()
      return route.fulfill({contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:`
        export const FilesetResolver = {forAudioTasks:async()=>({})}
        export const AudioClassifier = {createFromOptions:async()=>({
          classify(samples,rate) {
            window.secondsRead = samples.length / rate
            window.micAtAnalysis = window.track.readyState
            window.bufferSeen = samples
            return [.9,.8,.1].map(score=>({classifications:[{categories:[
              {categoryName:'Baby cry, infant cry',score}
            ]}]}))
          }
        })}
      `})
    }
    errors.push(url.href)
    return route.abort()
  })
  await page.addInitScript(()=>{
    window.calls = 0
    navigator.mediaDevices.getUserMedia = async () => {
      window.calls++
      if (window.deny) throw new DOMException('test','NotAllowedError')
      const ctx = new AudioContext()
      const dest = ctx.createMediaStreamDestination()
      const tone = ctx.createOscillator()
      tone.connect(dest)
      tone.start()
      window.track = dest.stream.getAudioTracks()[0]
      return dest.stream
    }
  })
  try {
    await page.goto(origin+'/index.html')
    await page.getByText('育兒日常',{exact:true}).first().click()
    await page.locator('#kidlab-header a[href="baby-cry.html"]').click()
    await page.waitForURL('**/baby-cry.html')
    const layout = async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    await layout()
    await page.screenshot({path:'test-results/cry-'+width+'.png',fullPage:true})
    await page.click('#skip')
    await page.check('input[value=diaper]')
    assert.match(await page.innerText('#tips'),/換乾淨/)
    await page.click('#resetCues')
    await page.click('#actions button')
    await page.reload()
    await page.click('#history summary')
    assert.match(await page.innerText('#entries'),/喝奶/)
    await page.click('#entries button')
    await page.click('#actions button')
    page.once('dialog',d=>d.accept())
    await page.click('#clear')
    assert.equal(await page.locator('#entries li').count(),0)
    assert.equal(await page.evaluate(()=>window.calls),0)
    await layout()
    const click = ()=>page.click('#record')
    const wait = (t)=>page.locator('#message').filter({hasText:t}).waitFor({timeout:20000})
    if (width===390) {
      await click()
      await wait(/有多個片段/)
      assert.deepEqual(await page.evaluate(()=>[window.secondsRead,window.micAtAnalysis,
        window.bufferSeen.every(x=>x===0),localStorage.getItem('kidlab.cry.care.v1')]),[10,'ended',true,null])
      await click()
      await wait(/正在聆聽/)
      await click()
      assert.equal(await page.evaluate(()=>window.track.readyState),'ended')
      await page.evaluate(()=>{window.deny=true})
      await click()
      await wait(/沒有麥克風權限/)
    } else if(width===320) {
      failDownload = true
      await click()
      await wait(/未能載入/)
      assert.equal(await page.evaluate(()=>window.calls),0)
    }
    assert.deepEqual(errors,[])
    console.log('PASS',width,'cry helper')
  } catch(e) { console.error(await page.innerText('#message'), errors); throw e }
  finally {await page.close()}
}
;(async()=>{
  const browser = await chromium.launch()
  try {for(const width of [390,1440,320,768])await exercise(browser,width)}
  finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
