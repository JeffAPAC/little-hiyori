// Calculator uses only values entered on this page.
function perHour([room,kids,extras,discount,hours]){
 const total=room+kids+extras-discount
 if(room<=0||hours<=0||total<=0)return null
 return {total,unit:total/hours}
}
if(typeof module!=='undefined') module.exports=perHour
else {
 const form=document.querySelector('#calc')
 const plans=[...form.querySelectorAll('fieldset')]
 plans[1].querySelector('select').selectedIndex=1
 const money=x=>'NT$'+x.toLocaleString('zh-TW',{maximumFractionDigits:1})
 function update(){
 const results=plans.map(p=>{
 const inputs=[...p.querySelectorAll('input')]
 const result=inputs.every(i=>i.validity.valid)?perHour(inputs.map(i=>i.valueAsNumber)):null
 p.querySelector('output').textContent=result?'全家 '+money(result.total)+'，每小時 '+money(result.unit):'請填完整，折扣須低於費用。'
 return result
 })
 const [a,b]=results
 const diff=a&&b?Math.round(Math.abs(a.unit-b.unit)*10)/10:0
 document.querySelector('#decision').textContent=!a||!b?'請填入兩筆有效的報價和時數。':!diff?'兩份報價的每小時成本相同。':('方案'+(a.unit<b.unit?'甲':'乙')+'每小時少花 '+money(diff)+'。請再確認餐別、票種與取消條件。')
 }
 form.addEventListener('input',update)
}
