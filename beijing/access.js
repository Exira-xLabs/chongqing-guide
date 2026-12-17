const squareURL='https://yuyue2026.tamgw.beijing.gov.cn/web/index.html#/index'
const museumURL='https://pcticket.chnmuseum.cn/museum-en/#/personal/index'
const parksURL='https://english.beijing.gov.cn/quickguideservices/purchaseparktickets/'
const free='Free public access',outside='Free exterior view'
const fees=[
 'Free · reservation required','¥40–60 · book ahead','¥5–10 · park entry','¥2 · regular entry',
 '¥28–34 · combined ticket','Free street · tower entry ¥20',free,free,
 '¥40 entry · lifts extra','Same Great Wall ticket',outside,outside,
 '¥25 · combined with ruins','¥50–60 · Summer Palace combined ticket','Included in combined ticket','Included in park entry',
 '¥25 · temple admission','¥30 · combined ticket',free,'Free street · meals extra',
 '¥40 · book ahead','Free plaza · both towers ¥30',free,free,
 'Free district · galleries vary',free,outside,'Free public terrace if open'
]
const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`
function admission(i){
 const info={
  0:[squareURL,'Reserve square for free'],
  1:['https://bookingticket.dpm.org.cn/','Book Palace Museum'],
  4:[parksURL,'Passport ticket guide'],
  8:['https://en.mutianyugreatwall.com/','Check Great Wall tickets'],
  13:[parksURL,'Passport ticket guide'],
  20:['https://english.beijing.gov.cn/specials/ticketing/index.html','Ticket guide']
 }
 info[28]=[museumURL,'Reserve museum for free']
 info[29]=['https://english.beijing.gov.cn/latest/news/202511/t20251117_4283012.html','City guide to campus visits']
 info[31]=['https://www.lenovofuturecenter.com/mobile.html','Future Center visitor policy']
 info[32]=['https://yllhj.beijing.gov.cn/ggfw/bjsggml/zhgy/hdq/202206/t20220614_2740324.shtml','Park information · 中文']
 return `<div class="fee">${fees[i]}${info[i]?link(...info[i]):''}</div>`
}
fees.push('Free · timed reservation','Free exterior · campus entry unconfirmed',outside,outside,'Free park · no booking','Check fair tickets','Check fair tickets','Check fair programme','Timed ticket · check holiday rules',free)
const inquiry='您好！我是外国留学生，想个人参观北京海淀小米科技园总部。可以用外国护照免费预约吗？春节前有哪些场次？请问在哪里报名？谢谢！'
function campus(){
 modal(`<h2>Inside Xiaomi</h2><p><b>Haidian headquarters · 小米科技园</b><br>北京海淀区西二旗中路33号</p>
 <p>Search WeChat for 小米社区 and look for 园区参观 (campus visits). Check for 北京海淀. If the menu is missing, treat the campus as closed to visitors. ${link('https://english.visitbeijing.com.cn/article/4PGxDpSMwWw','Beijing tourism listing')}</p>
 <p>Ask whether a solo international student can book for free with a passport and which pre-holiday sessions are open.</p><p lang="zh" id="request">${inquiry}</p><button class="outline" onclick="copyRequest(this)">Copy Chinese message</button>
 <p>Only enter with confirmation. Bring the original passport used to register. Check photography rules with your host.</p>
 <h3>Want a factory tour?</h3><p>Xiaomi Auto’s free factory tour is in Yizhuang, across the city. If selected, plan a separate trip. In 小米汽车 look under 发现 → 活动 → 走进小米汽车工厂. Foreign visitors may need help from a Chinese ID holder. Confirm passport registration in the app before travelling.</p>${link('https://bj.bendibao.com/news/2026521/382999.shtm','Application steps')} · ${link('https://finance.sina.com.cn/roll/2026-09-26/doc-initcyze4133705.shtml','Passport guidance')}`)
}
async function copyRequest(btn){
 try{await navigator.clipboard.writeText(inquiry);btn.textContent='Copied ✓'}
 catch{const range=document.createRange();range.selectNodeContents($('#request'));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent='Text selected · copy manually'}
}
