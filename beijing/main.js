const $=s=>document.querySelector(s),dialog=$('dialog'),num=n=>String(n).padStart(2,'0')
let day=0,pins=new Set()
try{const prev=localStorage.getItem('bj-pins-v2')
const old=JSON.parse(localStorage.getItem('bj-pins')||'[]')
pins=new Set(prev?JSON.parse(prev):old.filter(i=>![14,22,27].includes(i)).map(i=>({7:5,12:13,13:14}[i]??i)))}catch{}
const savedName=i=>i===28?museumStop:i===6?dashilar:stops[i]
function openSaved(i){
 dialog.close()
 if(i===28||i===6){museum=i===28;stops[6]=museum?museumStop:dashilar}
 selectDay(i===28?1:Math.floor(i/4))
}
const mark=i=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="${pins.has(i)?'currentColor':'none'}"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>`
const map=i=>`<a href="https://uri.amap.com/search?keyword=${encodeURIComponent(savedName(i)[2])}&city=北京" target="_blank" rel="noopener noreferrer">Amap ↗</a>`
function pin(i){pins.has(i)?pins.delete(i):pins.add(i);try{localStorage.setItem('bj-pins-v2',JSON.stringify([...pins]))}catch{alert('Saved for this session only. Browser storage is unavailable.')}const btn=document.querySelectorAll('.save')[i===28&&day===1&&museum?2:i-day*4]
if(btn){btn.innerHTML=mark(i);btn.setAttribute('aria-pressed',pins.has(i));burst(btn,pins.has(i))}
$('#saved').innerHTML=mark(-1)+' Saved '+pins.size
if(dialog.open)saved()}
function modal(content){currentPhoto=null;$('article').innerHTML=content;dialog.showModal();dialog.scrollTop=0}
function saved(){modal('<h2>Saved places</h2><p>Bookmarks stay in this browser.</p>'+([...pins].sort((a,b)=>a-b).map(i=>`<div class="row"><button onclick="openSaved(${i})">Day ${i===28?2:1+Math.floor(i/4)} · ${savedName(i)[1]}</button>${map(i)}<button onclick="pin(${i})">Remove</button></div>`).join('')||'Tap a bookmark on a photograph to save a stop.'))}
function notes(){modal(`<h2>Tickets & tips</h2>
<p><b>Free reservations</b> · Bring your original passport and save confirmations. These links open the official portals. Selecting a route does not reserve a ticket.</p>
<p>${link(squareURL,'Tiananmen Square')} · Choose daytime entry for Day 1. In WeChat, search 天安门广场预约参观. Flag-raising is a separate session.</p>
<p>${link(museumURL,'National Museum of China')} · Optional Day 2 swap. Use email and passport details on the international site. Reserve up to seven days ahead. Choose the last afternoon slot and enter through the north gate. Normally closed Mondays. ${link('https://en.chnmuseum.cn/visit_692/','Visitor rules')}</p>
<p><b>Adult prices</b> · Amounts are in yuan. Seasonal ranges exclude special exhibitions, meals and transport. Check current availability before travelling.</p>
<p>${link(parksURL,'Municipal park tickets')} · Choose English in Visiting Beijing Parks (畅游公园), select passport and use the same document at entry. For the Temple of Heaven, choose the combined ticket to see the prayer hall, Echo Wall and Circular Mound.</p>
<p><b>Old Summer Palace</b> · The ¥10 gate ticket alone excludes the ¥15 Western ruins. The ¥25 combined ticket covers both. The Summer Palace is a separate park.</p>
<p><b>Bell and Drum Towers</b> · Look for 北京钟鼓楼 on WeChat. Bell Tower alone ¥10, Drum Tower ¥20. Both are visible from the public plaza.</p>
<p><b>Free skyline view</b> · Look for the public terrace, separate from restaurant seating. Opening depends on building management and weather. ${link('https://ruqintravel.com/china-destination-guides/10-best-spots-to-see-the-beijing-skyline/','Viewpoint guide')}</p><p><b>Plan around Monday.</b> Use the Great Wall route on Monday. The Palace Museum, Prince Gong’s Mansion and several temple interiors and Summer Palace attractions normally close then. Check gallery days individually.</p><p><b>Book first.</b> Reserve a morning slot at the <a href="https://bookingticket.dpm.org.cn/" target="_blank">Palace Museum ↗</a> in advance. No same-day sales. Use the staffed lane at Meridian Gate with your original passport. Check separate <a href="${squareURL}" target="_blank">square access ↗</a>. Bring the original ID used to book. Reserve the mansion ahead too.</p><p><b>Beyond the centre.</b> Check <a href="https://en.mutianyugreatwall.com/">Mutianyu ↗</a> for trail and cable car notices. Allow about ¥15 for the return shuttle and ¥140 for the return enclosed cable car, in addition to entry. Confirm your return pickup before climbing.</p><p><b>Follow the light.</b> Times are flexible local targets. Check sunset for your visit. Blue hour starts just after sunset. In winter, shorten lunch and start afternoon walks earlier. Check last entry and lighting schedules locally.</p><p><a href="https://english.beijing.gov.cn/specials/parktours/guidevisitors/summerpalace/">Summer Palace hours ↗</a> · <button onclick="credits()">Photo credits</button></p>`)}
function credit(i){let [url,by,lic,link]=photos[i];return `<p><a href="${url}" target="_blank" rel="noreferrer">${savedName(i)[1]} ↗</a> · ${by} · ${link?'<a href="'+link+'">'+lic+'</a>':lic}</p>`}
function credits(){modal('<h2>Photography</h2><p>Real photographs from Wikimedia Commons, resized for the guide. Suggested shooting times are independent of capture times. Cover illustration generated with AI.</p>'+photos.map((p,i)=>credit(i)).join(''))}
let currentPhoto=null
function photo(i){const previous=currentPhoto;modal(`<h2>${stops[i][1]}</h2><img src="beijing/${picture(i)}.webp?v=visits" alt="${stops[i][1]}">${stops[i][4]}${credit(picture(i))}<div class="row"><button onclick="photo(${(i+27)%28})">← Previous</button><button onclick="photo(${(i+1)%28})">Next →</button></div>`);currentPhoto=i;showFrame(i,previous)}
function route(){modal('<h2>'+routes[day][0]+'</h2><p>'+routes[day][2]+'</p>'+stops.slice(day*4,day*4+4).map(([t,n,c,d,p,r],k)=>`<p class="leg" style="--i:${k}"><strong>${t} · ${n}</strong> ${map(picture(day*4+k))}<br>${r}</p>`).join('')+(day===1?showrooms():''))}
function weekView(){
 modal('<div class="weeklist"><span class="tag">BEIJING · 28 STOPS</span><h2>Seven days</h2>'+routes.map(([title,area],i)=>
  `<button onclick="dialog.close();selectDay(${i})" aria-current="${day===i?'step':'false'}"><img alt="" src="beijing/${[1,4,9,15,18,23,26][i]}.webp"><span><b>DAY ${num(i+1)}</b><strong>${title}</strong><em>${area}</em></span><i aria-hidden="true">${day===i?'✓':'›'}</i></button>`
 ).join('')+'</div>')
}
function selectDay(i){if(i<0||i>=routes.length)return;const direction=i>=day?1:-1;day=i;history.replaceState(null,'','#day-'+(i+1));render();$('#day').style.setProperty('--dir',direction);$('#route').scrollIntoView();($('#week').offsetWidth?$('#week'):$('.tabs button.active')).focus({preventScroll:true})}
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
$('#day').innerHTML=`<div class="row"><div><span class="tag"><span>DAY ${num(day+1)} &nbsp; / &nbsp; </span>${routes[day][1].toUpperCase()}</span><h2>${routes[day][0]}</h2></div><button class="outline" onclick="route()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/></svg>View route</button></div>${option()}<div class="grid">${stops.slice(day*4,day*4+4).map(([t,n,c,d,p,r],k)=>{let i=day*4+k;return `<div style="--i:${k}"><div class="photo" data-stop="${num(k+1)}"><button onclick="photo(${i})" aria-label="Enlarge ${n}"><img src="beijing/${picture(i)}.webp?v=visits" alt="${n}"></button><button class="save" onclick="pin(${picture(i)})" aria-label="Save ${n}" aria-pressed="${pins.has(picture(i))}">${mark(picture(i))}</button></div><span class="time">${t.toUpperCase()}</span><h3>${n}</h3><div class="cn" lang="zh">${c}</div>${admission(i)}<p>${d}</p>${i===7?showrooms():""}<p class="tip"><b>Photo tip</b> · ${p}</p><div class="actions">${map(picture(i))}<button onclick="photo(${i})">View photo ↗</button></div><p class="tip">${r}</p></div>`}).join('')}</div><div class="bottom"><p>${routes[day][2]}</p><button class="outline" onclick="selectDay(${(day+1)%7})">${day===6?'Back to day 01':'Next day →'}</button></div>`
}
render()
if(/^#day-[1-7]$/.test(location.hash))selectDay(+location.hash.slice(-1)-1)

function showrooms(){
 const visits=[
  ['16:30','Xiaomi Auto','小米之家东方新天地汽车旗舰店','Oriental Plaza · 1F, A305A–A308','Browse the electric cars and smart devices.'],
  ['17:30','Unitree Robotics','宇树科技王府井银泰in88店','Wangfujing Yintai in88 · 1F','Look for the G1 humanoid and Go2 robot dog. Ask staff when the next demo starts.']
 ]
 return `<section class="showrooms" aria-label="Wangfujing tech walk"><b>Free to browse · Walk in</b>
 ${visits.map(([time,name,cn,floor,info])=>`<div><time>${time}</time><strong>${name}</strong><span>${floor}</span><p>${info}</p><a href="https://uri.amap.com/search?keyword=${encodeURIComponent(cn)}&city=北京" target="_blank" rel="noopener noreferrer" aria-label="Find ${name} on Amap"><span lang="zh">${cn}</span> Amap ↗</a></div>`).join('')}
 <p>Suggested times. Displays and live demos vary.</p></section>`
}
