const squareURL='https://yuyue2026.tamgw.beijing.gov.cn/web/index.html#/index'
const museumURL='https://pcticket.chnmuseum.cn/museum-en/#/personal/index'
const parksURL='https://english.beijing.gov.cn/quickguideservices/purchaseparktickets/'
const museumStop=['13:30–16:00 slot','National Museum of China','中国国家博物馆北门','Use the north visitor entrance. Arrive near the start of the afternoon slot with your booking confirmation and the original passport used to reserve. Choose one collection for a relaxed two-hour visit.','Frame the colonnade from the square. Follow exhibition signs for indoor photography.','Walk east along Chang’an Avenue to Wangfujing · allow 25–35 min']
const dashilar=stops[6]
let museum=false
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
 if(i===6&&museum)info[i]=[museumURL,'Reserve museum for free']
 const fee=i===6&&museum?'Free · timed reservation':fees[i]
 return `<div class="fee">${fee}${info[i]?link(...info[i]):''}</div>`
}
function swapStop(){
 museum=!museum
 stops[6]=museum?museumStop:dashilar
 render()
 $('.swap button').focus({preventScroll:true})
}
function option(){
 if(day!==1)return ''
 return `<aside class="swap"><img alt="" src="beijing/${museum?6:28}.webp"><div><span class="tag">OPTION FOR STOP 03</span><h3>${museum?'Dashilar':'National Museum of China'}</h3><p>${museum?'Free street walk. No museum booking needed.':'Free with a passport reservation. Choose the afternoon slot. Normally closed Mondays.'}</p>${museum?'':link(museumURL,'Free reservation')}</div><button class="outline" onclick="swapStop()">Use ${museum?'Dashilar':'the museum'}</button></aside>`
}
const picture=i=>i===6&&museum?28:i
