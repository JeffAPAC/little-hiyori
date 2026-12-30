// Public Web Analytics installation tag for kidlabtw.com. Only process Pages output.
const fs=require('node:fs')
const tag=`<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"332f53ea40404e389b138b3ffb052e56"}'></script>`
const notice='<aside style="padding:14px 6% 100px;color:#476259;background:#faf9f4;font-size:13px;text-align:center">本站使用 <a href="https://www.cloudflare.com/web-analytics/" rel="noreferrer">Cloudflare Web Analytics</a> 統計頁面瀏覽與流量來源。家庭設定及收藏留在此瀏覽器。</aside>'
let n=0
for(const file of fs.readdirSync('_site').filter(s=>s.endsWith('.html')&&!s.startsWith('google'))){
 const path='_site/'+file
 const body=fs.readFileSync(path,'utf8')
 if(!/<\/body>/i.test(body))throw Error(file)
 const html=body.replace(/<\/body>/i,notice+tag+'</body>')
 if(html.split('data-cf-beacon').length!==2)throw Error('duplicate '+file)
 fs.writeFileSync(path,html)
 n++
}
console.log('Web Analytics installed on',n,'pages')
