// 小日和共用圖示與地區插畫。純靜態 SVG 字串，不含外部資源，也不接受使用者輸入。
// 首頁 app.js 與研究室 hotels.js 共用。設計規範見 DESIGN.md。
const icons={
 heart:'<path d="M12 20.5S3 14.7 3 8.6A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 9 2.2c0 6.1-9 11.9-9 11.9Z"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 refresh:'<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8m0-4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16m0 4v-4h-4"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
 baby:'<circle cx="12" cy="8" r="4"/><path d="M10.6 7.6h.01M13.4 7.6h.01M10.8 9.6q1.2.9 2.4 0M6 21v-1.5A5.5 5.5 0 0 1 11.5 14h1a5.5 5.5 0 0 1 5.5 5.5V21"/>',
 child:'<circle cx="12" cy="5.5" r="2.5"/><path d="M8 21l1.5-7L6 11.5 8.5 9h7l2.5 2.5-3.5 2.5L16 21M12 14v7"/>',
 rain:'<path d="M3 12a9 9 0 0 1 18 0Z"/><path d="M12 12v6.5a2 2 0 0 1-4 0"/>',
 enter:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11m-4-4 4 4-4 4"/>',
 exit:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4m11-8H10m4-4-4 4 4 4"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20v-1a6 6 0 0 1 12 0v1"/><circle cx="17.5" cy="10" r="2.3"/><path d="M16.5 14.6A4.6 4.6 0 0 1 21.5 19v1"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.5-.8-1.5-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2s1 1.7 2.8 2.1 2.9 1 2.9 2.2-1.3 2-2.9 2c-1.4 0-2.4-.6-2.9-1.4M12 6.3v1.6m0 8.2v1.6"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Zm0 15A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
 external:'<path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 share:'<path d="M12 15V3m-4.5 4.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 alert:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.8v5m0 3.2h.01"/>',
 compare:'<rect x="3.5" y="4" width="7" height="16" rx="1.5"/><rect x="13.5" y="4" width="7" height="16" rx="1.5"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
 house:'<path d="M4 10.5 12 4l8 6.5V20H4Z"/><path d="M10 20v-5h4v5"/>',
 play:'<circle cx="8" cy="9" r="3"/><rect x="13" y="12" width="7" height="7" rx="1.5"/><path d="M6 21l2-5 2 5"/><path d="m16.5 3 3 5h-6Z"/>',
 feel:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.8 14.2q3.2 3 6.4 0"/>',
 grow:'<path d="M12 21v-9m0 0C12 7 8.5 5 4 5c0 4.5 3 7 8 7Zm0 0c0-4 3-6.5 8-6.5 0 4-3.2 6.5-8 6.5Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5m0 14v2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8M2.5 12H5m14 0h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/>'
}
const icon=(name,size=20,fill=false)=>`<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`

// 地區插畫：以地景符號區分五區，不代表任何飯店實景。
const regionScenes={
 '宜蘭':{bg:'#E4EFE8',svg:'<circle cx="250" cy="34" r="16" fill="#F2B544"/><path d="M0 70q40-30 80-8t70-12 70 4 100-10V120H0Z" fill="#B9D3C3"/><path d="M150 82q22-20 44-8 16-10 30 2l10 8Z" fill="#6E9B83"/><path d="M0 88q80-12 160 0t160-4V120H0Z" fill="#9CC3D0"/><path d="M0 96q80-8 160 2t160-2" stroke="#E4EFE8" stroke-width="3" fill="none" opacity=".7"/><path d="M58 64q-6-8 0-16t0-16M70 64q-6-8 0-16t0-16" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/><rect x="40" y="62" width="46" height="18" rx="6" fill="#D9774E"/>'},
 '台北':{bg:'#E3EDF2',svg:'<circle cx="62" cy="34" r="14" fill="#F2B544"/><path d="M0 78q60-40 120-18t110-20 90 10V120H0Z" fill="#B7CCD6"/><g fill="#5E8597"><rect x="120" y="44" width="22" height="56" rx="3"/><rect x="146" y="30" width="18" height="70" rx="3"/><rect x="168" y="52" width="26" height="48" rx="3"/><rect x="198" y="40" width="16" height="60" rx="3"/><rect x="218" y="60" width="28" height="40" rx="3"/></g><g fill="#E3EDF2" opacity=".8"><rect x="126" y="52" width="4" height="5"/><rect x="134" y="52" width="4" height="5"/><rect x="151" y="40" width="4" height="5"/><rect x="151" y="52" width="4" height="5"/><rect x="174" y="60" width="4" height="5"/><rect x="183" y="60" width="4" height="5"/><rect x="203" y="50" width="4" height="5"/><rect x="225" y="68" width="4" height="5"/><rect x="235" y="68" width="4" height="5"/></g><path d="M0 100h320v20H0Z" fill="#9DB5A4"/><circle cx="60" cy="96" r="12" fill="#6E9B83"/><circle cx="84" cy="98" r="9" fill="#82AB92"/><circle cx="280" cy="96" r="12" fill="#6E9B83"/>'},
 '新北':{bg:'#E2EEF0',svg:'<circle cx="262" cy="32" r="14" fill="#F2B544"/><path d="M0 62q50-22 100-6t60 4 40 10V120H0Z" fill="#A9C7B6"/><path d="M196 74q14-30 34-26t22 26Z" fill="#B98A62"/><path d="M0 80q40-8 80 0t80 0 80 0 80 0V120H0Z" fill="#8FBBCB"/><path d="M0 92q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0M0 106q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#E2EEF0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M120 60l14-26 14 26Z" fill="#FFFFFF"/><path d="M134 34v26" stroke="#5E8597" stroke-width="2"/>'},
 '桃園':{bg:'#EEF0DF',svg:'<circle cx="60" cy="32" r="14" fill="#F2B544"/><path d="M0 74q70-34 160-10t160-6V120H0Z" fill="#C3D49A"/><path d="M0 92q90-22 180-4t140-6V120H0Z" fill="#9DBB78"/><g><rect x="208" y="56" width="5" height="26" fill="#7A5B3E"/><circle cx="210" cy="50" r="16" fill="#5F8F64"/><rect x="246" y="64" width="4" height="20" fill="#7A5B3E"/><circle cx="248" cy="58" r="12" fill="#77A66F"/><rect x="100" y="70" width="4" height="18" fill="#7A5B3E"/><circle cx="102" cy="64" r="11" fill="#77A66F"/></g><path d="M130 120q20-22 60-30" stroke="#F4E3C1" stroke-width="10" fill="none" stroke-linecap="round"/><g fill="#F28E73"><circle cx="40" cy="100" r="3"/><circle cx="52" cy="106" r="3"/><circle cx="290" cy="102" r="3"/></g>'},
 '新竹':{bg:'#F3EBDD',svg:'<circle cx="256" cy="34" r="14" fill="#F2B544"/><path d="M20 40q30-6 60 0M40 52q36-6 72 0M190 46q24-5 48 0" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0 76q60-30 130-10t190-8V120H0Z" fill="#D8C49B"/><path d="M0 94q80-14 170-2t150-6V120H0Z" fill="#A9BF8F"/><ellipse cx="200" cy="100" rx="56" ry="9" fill="#9CC3D0"/><g stroke="#8A6A47" stroke-width="2.5" stroke-linecap="round"><path d="M92 92V54"/><path d="M92 54l-12-14M92 54l16-4M92 54l-2 16"/></g><circle cx="92" cy="54" r="3" fill="#8A6A47"/>'}
}
regionScenes['苗栗']={bg:'#F8E7CE',svg:'<circle cx="220" cy="38" r="20" fill="#F4AF52"/><path fill="#92BAA0" d="M0 67Q60 4 133 61T320 40V120H0Z"/><path fill="#497D68" d="M0 74Q84 120 180 74T320 80V120H0Z"/><path stroke="#AC6546" stroke-width="13" fill="none" d="M55 114V94a26 26 0 0 1 52 0v20m0 0V94a26 26 0 0 1 52 0v20M45 62h123"/>'}
regionScenes['台中']={bg:'#DDEBF0',svg:'<circle cx="87" cy="42" r="24" fill="#F6BF62"/><path fill="#86AFA6" d="M0 86h48V65h28v17h59V42h30v42h8V55h19v36h128v29H0Z"/><g fill="none" stroke="#BC6746" stroke-width="4"><circle cx="241" cy="58" r="37"/><path d="M241 21v74m-37-37h74m-64-26 54 52m0-52-54 52m11 23 16-49 16 49"/></g><path fill="#A2C38D" d="M0 85Q83 121 320 89v31H0Z"/>'}
const regionArt=(region,label='')=>{
 const s=regionScenes[region]||regionScenes['宜蘭']
 return `<svg class="scene" viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label||region+'地區示意插畫'}"><rect width="320" height="120" fill="${s.bg}"/>${s.svg}</svg>`
}
