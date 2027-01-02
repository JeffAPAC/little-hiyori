// Public canonical URLs only. Never forward family choices, searches or location parameters.
const PublicShare=(()=>{
 const link=(file,id)=>'https://kidlabtw.com/'+file+(id?'#'+encodeURIComponent(id):'')
 function buttons(file,id,title){
  const url=link(file,id)
  const line='https://line.me/R/share?text='+encodeURIComponent(title+'｜小日和\n'+url)
  return '<a target="_blank" rel="noreferrer" href="'+line+'">LINE 分享</a><button type="button" data-copy="'+url+'">複製連結</button>'
 }
 document.addEventListener('click',async e=>{
  const b=e.target.closest('button[data-copy]')
  if(!b)return
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='已複製';setTimeout(()=>b.textContent='複製連結',2000)}
  catch{window.prompt('長按或選取複製網址',b.dataset.copy)}
 })
 return {buttons}
})()