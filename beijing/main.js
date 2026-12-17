const $=s=>document.querySelector(s),dialog=$('dialog'),num=n=>String(n).padStart(2,'0')
let day=0,pins=new Set()
try{const prev=localStorage.getItem('bj-pins-v2')
const old=JSON.parse(localStorage.getItem('bj-pins')||'[]')
pins=new Set(prev?JSON.parse(prev):old.filter(i=>![14,22,27].includes(i)).map(i=>({7:5,12:13,13:14}[i]??i)))}catch{}
let position=0
const savedName=i=>places[i]
function openSaved(i){
 if(i===1||i===28)order[9]=i
 dialog.close()
 go(order.indexOf(i))
}
const mark=i=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="${pins.has(i)?'currentColor':'none'}"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>`
const map=i=>`<a href="https://uri.amap.com/search?keyword=${encodeURIComponent(savedName(i)[2])}&city=北京" target="_blank" rel="noopener noreferrer">Amap ↗</a>`
function pin(i){pins.has(i)?pins.delete(i):pins.add(i);try{localStorage.setItem('bj-pins-v2',JSON.stringify([...pins]))}catch{alert('Saved for this session only. Browser storage is unavailable.')}const btn=order[position]===i&&$('.save')
if(btn){btn.innerHTML=mark(i);btn.setAttribute('aria-pressed',pins.has(i));burst(btn,pins.has(i))}
$('#saved').innerHTML=mark(-1)+' Saved '+pins.size
if(dialog.open)saved()}
function modal(content){currentPhoto=null;$('article').innerHTML=content;dialog.showModal();dialog.scrollTop=0}
function saved(){modal('<h2>Saved places</h2><p>Bookmarks stay in this browser.</p>'+([...pins].sort((a,b)=>a-b).map(i=>`<div class="row">${order.includes(i)||[1,28].includes(i)?`<button onclick="openSaved(${i})">${savedName(i)[1]}</button>`:savedName(i)[1]}${map(i)}<button onclick="pin(${i})">Remove</button></div>`).join('')||'Tap a bookmark on a photograph to save a stop.'))}
function notes(){modal(`<h2>Tickets & tips</h2>
<p><b>Free reservations</b> · Bring your original passport and save confirmations. These links open the official portals. Selecting a route does not reserve a ticket.</p>
<p>${link(squareURL,'Tiananmen Square')} · Choose daytime entry for Day 3. In WeChat, search 天安门广场预约参观. Flag-raising is a separate session.</p>
<p>${link(museumURL,'National Museum of China')} · Optional Day 3 swap. Use email and passport details on the international site. Reserve up to seven days ahead. Choose the morning slot and enter through the north gate. Normally closed Mondays. ${link('https://en.chnmuseum.cn/visit_692/','Visitor rules')}</p>
<p><b>Adult prices</b> · Amounts are in yuan. Seasonal ranges exclude special exhibitions, meals and transport. Check current availability before travelling.</p>
<p>${link(parksURL,'Municipal park tickets')} · Choose English in Visiting Beijing Parks (畅游公园), select passport and use the same document at entry. For the Temple of Heaven, choose the combined ticket to see the prayer hall, Echo Wall and Circular Mound.</p>
<p><b>Old Summer Palace</b> · The ¥10 gate ticket alone excludes the ¥15 Western ruins. The ¥25 combined ticket covers both. The Summer Palace is a separate park.</p>
<p><b>Bell and Drum Towers</b> · Look for 北京钟鼓楼 on WeChat. Bell Tower alone ¥10, Drum Tower ¥20. Both are visible from the public plaza.</p>
<p><b>Day 2</b> · <button class="outline" onclick="campus()">Xiaomi visitor guide</button></p>
<p><b>Spring Festival</b> · Days 6 and 7 follow the first two lunar days. The programme and ticket releases are provisional. Check 地坛庙会, 龙潭庙会 and 厂甸庙会 before leaving. ${link('https://english.beijing.gov.cn/latest/news/','Beijing announcements')}</p><p><b>Plan around Monday.</b> Use the Great Wall route on Monday. The Palace Museum, several temple interiors and Summer Palace attractions normally close then. Check gallery days individually.</p><p><b>Book first.</b> Reserve a morning slot at the <a href="https://bookingticket.dpm.org.cn/" target="_blank">Palace Museum ↗</a> in advance. No same-day sales. Use the staffed lane at Meridian Gate with your original passport. Check separate <a href="${squareURL}" target="_blank">square access ↗</a>. Bring the original ID used to book. </p><p><b>Beyond the centre.</b> Check <a href="https://en.mutianyugreatwall.com/">Mutianyu ↗</a> for trail and cable car notices. Allow about ¥15 for the return shuttle and ¥140 for the return enclosed cable car, in addition to entry. Confirm your return pickup before climbing.</p><p><b>Follow the light.</b> Times are flexible local targets. Check sunset for your visit. Blue hour starts just after sunset. In winter, shorten lunch and start afternoon walks earlier. Check last entry and lighting schedules locally.</p><p><a href="https://english.beijing.gov.cn/specials/parktours/guidevisitors/summerpalace/">Summer Palace hours ↗</a> · <button onclick="credits()">Photo credits</button></p>`)}
function credit(i){let [url,by,lic,link]=photos[i];return `<p><a href="${url}" target="_blank" rel="noreferrer">${savedName(i)[1]} ↗</a> · ${by} · ${link?'<a href="'+link+'">'+lic+'</a>':lic}</p>`}
function credits(){modal('<h2>Photography</h2><p>Real photographs from Wikimedia Commons, resized for the guide. Suggested shooting times are independent of capture times. Cover illustration generated with AI.</p>'+photos.map((p,i)=>credit(i)).join(''))}
let currentPhoto=null
function photo(i){const previous=currentPhoto;modal(`<h2>${places[order[i]][1]}</h2><img src="beijing/${order[i]}.webp?v=spring" alt="${places[order[i]][1]}">${places[order[i]][4]}${credit(order[i])}<div class="row"><button onclick="photo(${(i+27)%28})">← Previous</button><button onclick="photo(${(i+1)%28})">Next →</button></div>`);currentPhoto=i;showFrame(i,previous)}
function route(){
 modal('<h2>'+routes[day][0]+'</h2><p>'+routes[day][2]+'</p>'+order.slice(day*4,day*4+4).map((id,k)=>{
 const [t,n,,,,leg]=places[id]
 return `<p class="leg" style="--i:${k}"><button onclick="openSaved(${id})"><strong>${t} · ${n} →</strong></button> ${map(id)}<br>${leg}</p>`
 }).join(''))
}
function weekView(){
 modal('<div class="weeklist"><span class="tag">BEIJING · 28 STOPS</span><h2>Seven days</h2>'+routes.map(([title,area],i)=>
  `<button onclick="dialog.close();selectDay(${i})" aria-current="${day===i?'step':'false'}"><img alt="" src="beijing/${order[i*4]}.webp"><span><b>DAY ${num(i+1)}</b><strong>${title}</strong><em>${area}</em></span><i aria-hidden="true">${day===i?'✓':'›'}</i></button>`
 ).join('')+'</div>')
}
function selectDay(i){go(i*4)}
function go(i){
 if(i<0||i>=order.length)return
 const focus=document.activeElement.dataset.control
 $('#day').style.setProperty('--dir',i>=position?1:-1)
 position=i
 day=Math.floor(i/4)
 history.replaceState(null,'','#day-'+(day+1)+(i%4?'-stop-'+(i%4+1):''))
 render()
 $('#route').scrollIntoView({behavior:'instant'})
 const target=focus&&document.querySelector('[data-control="'+focus+'"]:enabled')
 ;(target||$('#place')).focus({preventScroll:true})
}
function render(){
 const week=$('#week')
 week.previousElementSibling.disabled=day===0
 week.nextElementSibling.disabled=day===6
 week.innerHTML=`<span>DAY ${num(day+1)} / 07 &nbsp; · &nbsp; ALL DAYS <svg viewBox="0 0 16 16"><path d="M3 6l5 5 5-5"/></svg></span><strong>${routes[day][0]}</strong>`
 $('.navigator').style.setProperty('--progress',((day+1)/7*100)+'%')

$('#saved').innerHTML=mark(-1)+' Saved '+pins.size
$('.tabs').style.setProperty('--day',day)
if(!$('.tabs').children.length)$('.tabs').innerHTML=routes.map((r,i)=>`<button class="${day===i?'active':''}" aria-pressed="${i===day}" onclick="selectDay(${i})">Day ${num(i+1)}</button>`).join('')
Array.from($('.tabs').children).forEach((btn,i)=>{btn.classList.toggle('active',i===day);btn.setAttribute('aria-pressed',i===day)})
$('#day').innerHTML=`<div class="row"><div><span class="tag"><span>DAY ${num(day+1)} &nbsp; / &nbsp; </span>${routes[day][1].toUpperCase()}</span><h2>${routes[day][0]}</h2></div><button class="outline" onclick="route()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/></svg>View route</button></div><div id="stage"></div>`
 const id=order[position],k=position%4,[t,n,c,d,p,leg]=places[id]
 const lastStop=position===27
 $('#stage').innerHTML=`<div class="scene">
 <div><div class="photo" data-stop="${num(k+1)}">
 <button onclick="photo(position)" aria-label="Enlarge ${n}"><img src="beijing/${id}.webp" alt="${n}"></button>
 <button class="save" onclick="pin(${id})" aria-label="Save ${n}" aria-pressed="${pins.has(id)}">${mark(id)}</button></div>
 <div class="rail"><button data-control="prev" aria-label="Previous stop" onclick="go(position-1)" ${position===0?'disabled':''}>←</button>
 ${[0,1,2,3].map(j=>`<button data-control="step${j}" aria-label="Stop ${j+1}" aria-current="${k===j?'step':'false'}" onclick="go(day*4+${j})">${num(j+1)}</button>`).join('')}
 <button data-control="next" aria-label="Next stop" onclick="go(position+1)" ${lastStop?'disabled':''}>→</button></div></div>
 <div class="story"><div class="time">${t} &nbsp; · &nbsp; STOP ${num(k+1)} / 04</div>
 <h3 id="place" tabindex="-1" aria-live="polite">${n}</h3><div class="cn" lang="zh">${c}</div>
 ${admission(id)}<p>${d}</p>
 ${id===29?'<button class="outline ask" onclick="campus()">Xiaomi booking help · 中文 ↗</button>':''}
 ${position===9?`<button class="outline ask" onclick="openSaved(${id===1?28:1})">Switch to ${id===1?'National Museum':'Forbidden City'}</button>`:''}
 <p class="tip"><b>Photo tip</b> · ${p}</p>
 <div class="actions">${map(id)}<button onclick="photo(position)">View photo ↗</button></div>
 <p class="leg">${leg}</p>
 <button class="cta" onclick="go(${(position+1)%28})">${lastStop?'Back to day 01':k===3?'Day '+num(day+2):'Next stop'} <b>→</b></button></div></div>
 <div class="bottom"><p>${routes[day][2]}</p><button class="outline" onclick="notes()">Tickets & tips</button></div>`
 if(position<27)new Image().src='beijing/'+order[position+1]+'.webp'
}
const deepLink=location.hash.match(/^#day-([1-7])(?:-stop-([1-4]))?$/)
if(deepLink)go((deepLink[1]-1)*4+Number(deepLink[2]||1)-1)
else render()
