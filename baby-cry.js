(() => {
  'use strict'
  const el = id => document.getElementById(id)
  const button = el('record')
  const status = el('message')
  const bars = Array.from({length:32}, () => el('wave').appendChild(document.createElement('i')))
  const cdn = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@0.10.35'
  const model = 'https://storage.googleapis.com/mediapipe-models/audio_classifier/yamnet/float32/1/yamnet.tflite'
  let loading, current
  async function loadModel() {
    const {AudioClassifier, FilesetResolver} = await import(cdn + '/audio_bundle.mjs')
    const fileset = await FilesetResolver.forAudioTasks(cdn + '/wasm')
    return AudioClassifier.createFromOptions(fileset, {
      baseOptions: {modelAssetPath:model}, maxResults:5
    })
  }
  function resetWave() {
    bars.forEach((b,i) => b.style.height = (8 + Math.abs(Math.sin(i*.53))*Math.sin(Math.PI*i/32)*45) + '%')
    el('seconds').textContent = '10 秒'
  }
  function release(job) {
    clearTimeout(job.timeout)
    job.stream?.getTracks().forEach(t => t.stop())
    job.source?.disconnect()
    if (job.node) {
      job.node.port.onmessage = null
      job.node.port.close()
      job.node.disconnect()
    }
    if (job.ctx?.state !== 'closed') job.ctx?.close().catch(()=>{})
    job.stream = job.node = job.source = job.ctx = null
  }
  function finish(job, message, analyzed=false) {
    if (!job || current !== job) return
    current = null
    release(job)
    job.pcm?.fill(0)
    resetWave()
    status.toggleAttribute('data-result', analyzed)
    status.textContent = message
    button.removeAttribute('data-active')
    button.querySelector('span').textContent = '再試一次'
  }
  function cancel() {
    finish(current, '已取消，不會保留錄音。')
  }
  function analyze(job) {
    release(job)
    status.textContent = '已關閉麥克風，正在本機分析…'
    setTimeout(() => {
      if (current !== job) return
      try {
        if (job.peak < .002) return finish(job,'聲音太小，無法判讀。可以直接查看照護清單。')
        const windows = job.classifier.classify(job.pcm, job.rate)
        if (!windows.length) throw Error('Empty result')
        // Require repeated matches. These are tentative UI thresholds, not clinical cutoffs.
        const hits = windows.filter(w => w.classifications[0].categories.some(c =>
          c.categoryName === 'Baby cry, infant cry' && c.score >= .3)).length
        const result = hits >= 2 ? '有多個片段像嬰兒哭聲。請看寶寶的反應，再對照下方清單。'
          : hits === 1 ? '只有一小段像哭聲，無法確認。請直接觀察寶寶。'
          : '這段錄音沒有辨識出明顯哭聲。仍請直接確認寶寶的狀況。'
        finish(job, result, true)
      } catch {
        finish(job, '這段聲音無法分析，錄音已捨棄。請直接查看照護清單。')
      }
    }, 0)
  }
  async function start() {
    const job = current = {peak:0, used:0}
    button.setAttribute('data-active','')
    button.querySelector('span').textContent = '取消'
    status.removeAttribute('data-result')
    status.textContent = '準備聲音模型中，麥克風尚未開啟…'
    job.timeout = setTimeout(() => finish(job, '準備時間過長，請檢查連線或直接使用照護清單。'), 45000)
    let step = 'audio'
    try {
      const ctx = job.ctx = new AudioContext()
      await ctx.resume()
      if (current !== job) return
      const sampler = new Blob([`
// Mono PCM only. A silent output keeps microphone sound out of the speakers.
class CrySampler extends AudioWorkletProcessor {
  constructor() {
    super()
    this.block = new Float32Array(2048)
    this.used = 0
  }
  process(inputs) {
    const input = inputs[0]?.[0]
    if (!input) return true
    for (const value of input) {
      this.block[this.used++] = value
      if (this.used === this.block.length) {
        this.port.postMessage(this.block)
        this.used = 0
      }
    }
    return true
  }
}
registerProcessor('cry-sampler', CrySampler)
`], {type:'application/javascript'})
      const url = URL.createObjectURL(sampler)
      try { await ctx.audioWorklet.addModule(url) }
      finally { URL.revokeObjectURL(url) }
      if (current !== job) return
      step = 'model'
      loading ??= loadModel().catch(e => {loading = null; throw e})
      job.classifier = await loading
      if (current !== job) return
      step = 'mic'
      status.textContent = '請允許使用麥克風。也可以取消，直接查看清單。'
      const stream = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1}, video:false})
      if (current !== job) {
        stream.getTracks().forEach(t => t.stop())
        return
      }
      job.stream = stream
      clearTimeout(job.timeout)
      const interrupted = () => finish(job, '收音中斷，已關閉麥克風。請直接查看照護清單或再試一次。')
      job.timeout = setTimeout(interrupted, 11500)
      stream.getAudioTracks()[0].addEventListener('ended',interrupted,{once:true})
      job.rate = ctx.sampleRate
      job.pcm = new Float32Array(job.rate * 10)
      job.source = ctx.createMediaStreamSource(stream)
      job.node = new AudioWorkletNode(ctx,'cry-sampler',{channelCount:1,channelCountMode:'explicit'})
      job.node.onprocessorerror = interrupted
      job.node.port.onmessage = ({data}) => {
        if (current !== job || !job.node) return
        const chunk = data.subarray(0,job.pcm.length-job.used)
        job.pcm.set(chunk,job.used)
        job.used += chunk.length
        let peak = 0
        for (const x of chunk) peak = Math.max(peak,Math.abs(x))
        job.peak = Math.max(job.peak,peak)
        const bar = bars.shift()
        bar.style.height = Math.min(100,5 + Math.sqrt(peak)*120) + '%'
        el('wave').appendChild(bar)
        bars.push(bar)
        el('seconds').textContent = Math.ceil(10-job.used/job.rate)+' 秒'
        if (job.used === job.pcm.length) analyze(job)
      }
      job.source.connect(job.node).connect(ctx.destination)
      button.querySelector('span').textContent = '取消錄音'
      status.textContent = '正在聆聽，請保持畫面開啟。10 秒後自動停止。'
    } catch (error) {
      finish(job, step === 'model' ? '模型未能載入，沒有錄音。請檢查網路或直接查看清單。'
        : error.name === 'NotAllowedError' ? '沒有麥克風權限，仍可使用下方清單。'
        : '目前無法收音。請確認瀏覽器支援錄音，或直接使用下方清單。')
    }
  }
  resetWave()
  if (window.isSecureContext && navigator.mediaDevices?.getUserMedia && window.AudioContext && window.AudioWorkletNode) {
    button.disabled = false
    button.onclick = () => current ? cancel() : start()
  } else {
    status.textContent = '請用支援錄音的瀏覽器開啟 HTTPS 網頁，或直接使用清單。'
  }
  window.addEventListener('pagehide',cancel)
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) cancel() })
  el('skip').onclick = cancel

  const cues = Array.from(document.querySelectorAll('.cues input'))
  const initial = el('tips').textContent
  const tips = {
    milk:'觀察寶寶是否有想喝奶的動作，依平常的餵養方式回應，不必勉強喝完。',
    nap:'把燈光調暗、減少周圍聲響，陪寶寶慢慢安靜下來。',
    diaper:'先換乾淨的尿布，看看衣服是否太緊或太熱。',
    hug:'輕輕抱著寶寶，放慢語速，輕聲說話。切勿用力搖晃。'
  }
  function updateCues() {
    const selected = cues.filter(c => c.checked)
    el('resetCues').hidden = !selected.length
    el('tips').textContent = selected.length ? '' : initial
    for (const c of selected) {
      const p = document.createElement('p')
      p.textContent = tips[c.value]
      el('tips').appendChild(p)
    }
  }
  cues.forEach(c => c.onchange = updateCues)
  el('resetCues').onclick = () => {
    cues.forEach(c => c.checked = false)
    updateCues()
    cues[0].focus()
  }
  const key = 'kidlab.cry.care.v1'
  const options = ['喝奶','換尿布','睡著了','抱抱','其他方法']
  const fmt = new Intl.DateTimeFormat('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
  function read() {
    try {
      const list = JSON.parse(localStorage.getItem(key) || '[]')
      return list.filter(r=> r && options.includes(r.action) && Number.isSafeInteger(r.time)
        && r.time > 0 && r.time < 8640000000000000).slice(0,20)
    } catch { return [] }
  }
  function save(list, message) {
    try {
      if (list.length) localStorage.setItem(key, JSON.stringify(list.slice(0,20)))
      else localStorage.removeItem(key)
      el('saved').textContent = message
      render()
    } catch { el('saved').textContent = '無法寫入這個瀏覽器，紀錄未更動。' }
  }
  function render() {
    const list = read()
    el('entries').replaceChildren()
    el('clear').hidden = !list.length
    el('count').textContent = '（'+list.length+' 筆）'
    el('summary').textContent = list.length ? options.map(action=>{
      const n = list.filter(r=>r.action===action).length
      return n ? action+' '+n+' 次' : ''
    }).filter(Boolean).join('、') : '還沒有紀錄。'
    for (const {action,time} of list) {
      const item = document.createElement('li')
      item.textContent = fmt.format(time)+'　'+action
      const remove = document.createElement('button')
      remove.type = 'button'
      remove.textContent = '刪除'
      remove.setAttribute('aria-label','刪除 '+item.textContent)
      remove.onclick = () => save(read().filter(r=>r.time!==time || r.action!==action),'已刪除這筆紀錄。')
      item.appendChild(remove)
      el('entries').appendChild(item)
    }
  }
  for (const action of options) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = action
    b.onclick = () => {
      const time = Date.now()
      save([{action,time},...read()],'已記下 '+fmt.format(time)+' 的「'+action+'」。')
    }
    el('actions').appendChild(b)
  }
  el('clear').onclick = () => {
    if (confirm('確定要清除這個瀏覽器的全部安撫紀錄嗎？')) save([],'已清除全部安撫紀錄。')
  }
  window.addEventListener('storage',e=>{if (e.key===key || e.key===null) render()})
  window.addEventListener('pageshow',()=>{updateCues();render()})
  render()
})()
