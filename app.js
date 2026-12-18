(() => {
'use strict';
const T=window.TRIP;
const totalStops=T.days.reduce((n,d)=>n+d.stops.length,0);
const $=(s,r=document)=>r.querySelector(s);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const aliases={'beicheng-tianjie':'beicheng-paradise','hongya-cave':'hero'};
const refreshedPhotos=new Set(["kuixinglou", "testbed2", "baixiangju", "chaotianmen", "heilong-bridge"]);
const photo=s=>`assets/${aliases[s]||s}${refreshedPhotos.has(s)?'-refresh':''}.webp`;
const mapURL=s=>s.mapURL||`https://uri.amap.com/search?keyword=${encodeURIComponent(s.map)}&city=${encodeURIComponent('重庆')}&src=chongqing-after-dark`;
let visited=new Set();let storageWorks=true;
try{const saved=JSON.parse(localStorage.getItem('cq27-visited')||'[]');if(Array.isArray(saved))visited=new Set(saved.filter(s=>T.days.some(d=>d.stops.some(p=>p.slug===s))));}catch{storageWorks=false;}
const pad=n=>String(n).padStart(2,'0'),phone=matchMedia('(max-width:760px)');
let current=0;
const lastDay=T.days.at(-1).id
let dayId=Math.min(lastDay,Number(location.hash.match(/^#day-(\d+)$/)?.[1]??0));let view='cards';let credits=[];let toastTimer;
fetch('photos.json?v=1fabd32077').then(r=>r.json()).then(j=>credits=j).catch(()=>{});
function money(b){return b[0]===b[1]?`¥${b[0]}`:`¥${b[0]}–${b[1]}`;}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800);}
function progress(){const n=visited.size;$('#progress-stat').innerHTML=`${String(n).padStart(2,'0')} <small>/ ${totalStops} EXPLORED</small>`;$('#progress-fill').style.width=`${n/totalStops*100}%`;}
function tabs(){ $('#day-tabs').innerHTML=T.days.map(d=>`<button role="tab" id="tab-${d.id}" aria-controls="day-panel" aria-selected="${d.id===dayId}" tabindex="${d.id===dayId?0:-1}" class="day-tab" aria-label="Day ${d.id}: ${escape(d.short)}" data-day="${d.id}"><span class="tab-num">DAY ${String(d.id).padStart(2,'0')}</span><span>${d.short}</span><small>${d.short==='Wulong'?'WULONG EXCURSION':d.area.split(' / ')[0]}</small></button>`).join('');}
const deckURL='https://www.flickr.com/photos/143721324@N03/50205265013/'
const deckPhoto='https://live.staticflickr.com/65535/50205265013_51d658b8e2_b.jpg'
document.addEventListener('error',event=>{
 const img=event.target
 if(img.src!==deckPhoto)return
 img.alt='South bank waterfront alternative at night'
 img.src=photo('nanshan')
 const credit=img.closest('.stop-card')?.querySelector('.deck-credit')
 if(credit)credit.textContent='Waterfront backup · View the hilltop photo on Flickr ↗'
},true)
const placePhoto=s=>s.slug==='nanshan'?deckPhoto:s.pic?`assets/${s.pic}.webp`:photo(s.slug)
// Keep the gallery independent of the mobile page's single rendered card.
function setupViewer(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const stops=T.days.flatMap(d=>d.stops)
 const box=document.createElement('dialog')
 box.id='lightbox'
 box.className='immersive'
 box.setAttribute('aria-label','Place photo')
 box.innerHTML='<button class="frame" aria-label="Close photo"><img draggable="false" alt=""></button><div class="reading" aria-live="polite"><span></span><strong></strong></div>'
 document.body.append(box)
 const frame=box.querySelector('.frame'),time=box.querySelector('.reading span'),price=box.querySelector('.reading strong')
 let list,index,startIndex,origin,source,start,mouseDown,blocking=0,version=0
 const mobile=()=>phone.matches||matchMedia('(pointer: coarse) and (max-height: 550px) and (max-width: 1024px)').matches
 const motion=(el,keyframes,duration)=>{
  if(!reduced.matches)el.animate(keyframes,{duration,easing:'cubic-bezier(.2,.75,.24,1)'})
 }
 function show(next,dir){
  const ticket=++version
  index=next
  const place=list[index]
  const image=new Image()
  image.alt=place.name
  image.draggable=false
  image.src=index===startIndex?source:placePhoto(place)
  if(place.slug==='nanshan'&&image.src===deckPhoto){
   image.onerror=()=>{image.onerror=null;image.src=photo('nanshan')}
  }
  const display=()=>{
   if(ticket!==version||!box.open)return
   const old=frame.firstElementChild
   old.replaceWith(image)
   box.setAttribute('aria-label',place.name+' · Tap or press Escape to close')
   time.textContent=place.time
   price.textContent=place.price
   motion(image,[{opacity:.24,transform:dir?'translateX('+dir*12+'%)':'scale(.925)'},{opacity:1,transform:'none'}],300)
   if(mobile()){
    for(const i of [index-1,index+1])if(list[i]){
     const prefetch=new Image()
     prefetch.fetchPriority='low'
     prefetch.src=placePhoto(list[i])
    }
   }
  }
  if(!dir||image.complete)display()
  else image.decode().then(display,display)
 }
 function move(dir){
  if(index+dir>=0&&index+dir<list.length)show(index+dir,dir)
 }
 function close(){
  ++version
  box.close()
  if(list===stops&&index!==startIndex){
   dayId=T.days.findIndex(d=>d.stops.includes(stops[index]))
   current=T.days[dayId].stops.indexOf(stops[index])
   history.replaceState(null,'','#day-'+dayId)
   render()
   const active=$('#day-panel [data-place="'+stops[index].slug+'"]')
   if(active){
    active.scrollIntoView({block:'center',behavior:'instant'})
    active.focus({preventScroll:true})
   }
   if(!phone.matches)$('#tab-'+dayId).scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  }else if(origin.isConnected)origin.focus({preventScroll:true})
 }
 document.addEventListener('click',e=>{
  const host=e.target.closest('[data-place]')
  if(!host||e.target.closest('a,button'))return
  origin=host
  source=host.querySelector('img').getAttribute('src')
  if(host.closest('#modal')){
   list=Array.from(document.querySelectorAll('#modal [data-place]')).map(node=>
    [...stops,...T.walk.stops,T.rooftopAlternative].find(s=>s.slug===node.dataset.place))
  }else if(host.closest('.swap-card')){
   list=[T.days[3],T.walk,T.days[4]].find(d=>d.stops[0].slug===host.dataset.place).stops
  }else list=host.dataset.place===T.rooftopAlternative.slug?[T.rooftopAlternative]:stops
  startIndex=list.findIndex(s=>s.slug===host.dataset.place)
  if(startIndex<0)return
  blocking=0
  start=mouseDown=null
  box.showModal()
  show(startIndex,0)
  motion(box,[{opacity:.3},{opacity:1}],180)
 })
 box.addEventListener('cancel',e=>{e.preventDefault();close()})
 box.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   move(e.key==='ArrowLeft'?-1:1)
  }
 })
 box.addEventListener('pointerdown',e=>{mouseDown=e.pointerType==='mouse'?e:null})
 box.addEventListener('click',e=>{
  if(e.detail&&performance.now()<blocking)return
  if(mouseDown&&e.detail&&Math.hypot(e.clientX-mouseDown.clientX,e.clientY-mouseDown.clientY)>8)return
  close()
 })
 box.addEventListener('touchstart',e=>{
  start=e.touches.length===1&&(!window.visualViewport||visualViewport.scale===1)?e.touches[0]:null
 },{passive:true})
 box.addEventListener('touchcancel',()=>{start=null;frame.style.transform=''})
 box.addEventListener('touchmove',e=>{
  if(!start||!mobile()||reduced.matches)return
  const dx=e.touches[0].clientX-start.clientX,dy=e.touches[0].clientY-start.clientY
  if(Math.abs(dx)>Math.abs(dy))frame.style.transform='translateX('+dx*.32+'px)'
 },{passive:true})
 box.addEventListener('touchend',e=>{
  const drag=frame.style.transform
  frame.style.transform=''
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.hypot(dx,dy)>10)blocking=performance.now()+330
  if(mobile()&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)
  else if(drag)motion(frame,[{transform:drag},{transform:'none'}],160)
 },{passive:true})
}
setupViewer()

function card(s,i,preview=false){const seen=visited.has(s.slug);return `<article class="stop-card"><div class="stop-photo" data-place="${s.slug}" tabindex="0" role="button" aria-label="Enlarge photo of ${escape(s.name)}"><img src="${placePhoto(s)}" alt="${escape(s.name)} in Chongqing" loading="lazy" width="1200" height="800"><span class="stop-number">0${i+1}</span><span class="stop-category">${s.category}</span><span class="stop-time"><span>◷</span>${s.time}</span></div><div class="stop-details"><div class="stop-title-row"><div><h4>${s.name}</h4><div class="stop-cn">${s.cn}</div></div><div class="price"${s.price==='INCLUDED'?' style="font-size:22px"':''}>${s.price}<small>${s.priceType}</small></div></div>${s.slug==='nanshan'?`<a class="deck-credit" href="${deckURL}" target="_blank" rel="noreferrer">Nanshan at dusk · Jerry on Flickr ↗</a>`:''}${s.alternate?`<button class="angle" type="button" data-angle aria-pressed="false">View ${s.alternateLabel.toLowerCase()} ↗</button>`:''}<p class="stop-description">${s.desc}</p><p class="stop-tip"><strong>PHOTO TIP / </strong>${s.tip}</p><div class="stop-actions"><a class="map-link" href="${mapURL(s)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(s.name)} in Amap">FIND THIS PLACE <span>↗</span></a>${preview?'':`<button class="visit-button" data-visit="${s.slug}" aria-label="Mark ${escape(s.name)} as ${seen?'not visited':'visited'}" aria-pressed="${seen}"><span class="visit-box" aria-hidden="true">${seen?'✓':''}</span>${seen?'EXPLORED':'MARK VISITED'}</button>`}</div></div></article>`;}
function schematic(d){
 if(d.id===0)return `<div class="route-list">${[
 ['17:45','Danzishi · Exit 3','弹子石地铁站3号口'],
 ['18:30','Changjiahui · Walk to the river','长嘉汇购物公园'],
 ['19:00','Nanbin Road · Find an open view','重庆市规划展览馆']
 ].map(([t,n,map])=>`<article><strong>${t}</strong><a class="map-link" target="_blank" rel="noopener" href="${mapURL({map})}">${n} ↗</a></article>`).join('')}</div>`
 const points=[[85,60],[260,115],[160,220],[390,275]];
 const path=points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
 return `<div class="route-view"><div class="route-drawing"><svg viewBox="0 0 500 330" role="img" aria-label="Schematic of ${d.stops.length} stops in order. Not a geographic map."><defs><filter id="glow"><feGaussianBlur stdDeviation="4"/></filter></defs><path d="${path}" fill="none" stroke="#65ffde" stroke-width="8" opacity=".25" filter="url(#glow)"/><path d="${path}" fill="none" stroke="#65ffde" stroke-width="2" stroke-dasharray="5 5"/>${points.map(([x,y],i)=>`<g><circle cx="${x}" cy="${y}" r="19" fill="#122a2b" stroke="${i===points.length-1?'#ff3c89':'#65ffde'}" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="#f0f5f2" font-size="13" font-family="sans-serif">0${i+1}</text><text x="${x+(i===points.length-1?-27:27)}" y="${y-22}" text-anchor="${i===points.length-1?'end':'start'}" fill="#c0d6d2" font-size="10" font-family="sans-serif">${escape(d.stops[i].routeName||d.stops[i].name.split(' + ')[0])}</text></g>`).join('')}</svg><div class="schematic-note">ROUTE SCHEMATIC / NOT TO SCALE OR GEOGRAPHIC POSITION</div></div><div class="route-list">${d.stops.map((s,i)=>`<article><span class="route-dot">${i+1}</span><h4>${s.name}</h4><p>${s.time} · ${s.price}</p>${s.transport?.tripType==='round-trip'?`<p>${escape(s.transport.stations.join(' → '))} / RETURN TO YUZHONG BEFORE CONTINUING</p>`:''}${i<d.legs.length?`<span class="route-leg">↓ ${d.legs[i][0]}</span>`:''}</article>`).join('')}<a class="map-link" href="${mapURL(d.stops[0])}" target="_blank" rel="noopener noreferrer">OPEN FIRST STOP IN AMAP <span>↗</span></a></div></div>`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-angle]')
 if(!b)return
 const host=b.closest('.stop-card').querySelector('.stop-photo')
 const s=T.days.flatMap(d=>d.stops).find(stop=>stop.slug===host.dataset.place)
 const img=host.querySelector('img')
 const alt=b.getAttribute('aria-pressed')==='false'
 img.src=photo(alt?s.alternate:s.pic)
 img.alt='Raffles City · '+(alt?s.alternateLabel:s.primaryLabel)
 b.setAttribute('aria-pressed',String(alt))
 b.textContent='View '+(alt?s.primaryLabel:s.alternateLabel).toLowerCase()+' ↗'
})
function scene(d){
 const leg=d.legs[current]
 return `<section class="scene" aria-label="Stop ${current+1} of 4">
 <div class="line" role="group" aria-label="Select a stop">
 <button data-move="-1" aria-label="Previous stop" ${current===0?'disabled':''}>‹</button>
 ${d.stops.map((s,i)=>`<button data-slot="${i}" aria-label="Stop ${i+1} at ${s.time.slice(0,5)}" aria-current="${current===i?'step':'false'}">${s.time.slice(0,5)}</button>`).join('')}
 <button data-move="1" aria-label="Next stop" ${current===3?'disabled':''}>›</button></div>
 ${card(d.stops[current],current)}
 ${leg?`<div class="connection"><strong>${leg[0]}</strong> ${leg[1]}</div>`:''}
 <button class="primary advance" data-move="1">${leg?'Next stop':dayId===lastDay?'Return to day 00':'Next day'} <span>→</span></button></section>`
}
function step(delta){
 if(!phone.matches||view!=='cards'||document.querySelector('dialog[open]'))return
 const next=current+delta
 if(next>=T.days[dayId].stops.length){selectDay((dayId+1)%T.days.length);return}
 if(next<0||!delta)return
 current=next
 $('#day-panel').style.setProperty('--direction',Math.sign(delta))
 render()
 $('.scene').scrollIntoView({behavior:'instant'})
 $('.line [aria-current=step]').focus({preventScroll:true})
}
document.addEventListener('cq:step',e=>step(e.detail))
$('#day-panel').addEventListener('click',e=>{
 const b=e.target.closest('[data-slot],[data-move]')
 if(b)step(b.hasAttribute('data-slot')?Number(b.dataset.slot)-current:Number(b.dataset.move))
})
document.addEventListener('keydown',e=>{
 if(e.target.closest('.stop-photo')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}
 if(e.target.closest('.scene')&&['ArrowRight','ArrowLeft'].includes(e.key))step(e.key==='ArrowRight'?1:-1)
})
phone.addEventListener('change',render)

function render(){const d=T.days[dayId];tabs();$('#day-panel').setAttribute('aria-labelledby',`tab-${dayId}`);$('#day-panel').innerHTML=`<div class="day-heading"><div><span class="day-id">CHAPTER ${pad(d.id)} <span aria-hidden="true"> / </span> ${d.area}</span><h3>${d.title}</h3><p>${d.intro}</p>${d.duration?`<p>${d.duration}</p>`:''}</div><div class="day-heading-right"><div class="day-cost">STOP BUDGET / PERSON<strong>${money(d.budget)}</strong></div><div class="view-switch" aria-label="Itinerary view"><button data-view="cards" aria-pressed="${view==='cards'}">▦ STOPS</button><button data-view="route" aria-pressed="${view==='route'}">⌁ ROUTE</button></div></div></div>${[0,7].includes(d.id)?'<button class="show-guide" data-drones>Drone show · Route & timing ↗</button>':''}<div class="route-bar"><span class="route-icon">⌁</span>${d.stops.map((s,i)=>`${i?'<span class="route-arrow">→</span>':''}<b>${(s.routeName||s.name.split(' + ')[0]).replace('Chongqing Art Museum','Art Museum').replace('Cloud Eye Observatory','Cloud Eye').replace('Yangtze River Cableway','Cableway').replace('Chaotianmen Waterfront','Chaotianmen').replace('Beicheng Paradise Walk','Beicheng Tianjie')}</b>`).join('')}<span class="route-tag">${d.mode}</span></div>${view==='cards'?d.id===0?`<div class="opening-show">${card(d.stops[0],0)}</div>`:phone.matches?scene(d):`<div class="stop-grid">${d.stops.map((s,i)=>card(s,i)).join('')}</div>`:schematic(d)}<div class="transit-row" ${d.id===0?'hidden':''}>${d.legs.map((l,i)=>`<div><strong><span class="leg-n">0${i+1} → 0${i+2}</span> ${l[0]}</strong><span>${l[1]}</span></div>`).join('')}</div><div class="day-note"><strong>PLAN CHECK / </strong>${d.note} <span>All walking times are estimates, not live navigation.</span></div>${d.id===6&&(!phone.matches||current===1)?`<aside data-place="rooftop-131" class="rooftop-option" aria-labelledby="rooftop-option-title"><img src="${photo(T.rooftopAlternative.slug)}" alt="Visitors at 131 Rooftop overlooking Chongqing’s illuminated skyline" width="640" height="427" loading="lazy"><div class="rooftop-option-copy"><span class="eyebrow">DAY 6 / OPTIONAL REPLACEMENT</span><h4 id="rooftop-option-title">131 ROOFTOP <span>≈¥98</span></h4><p>世贸·天台131 · Choose this instead of Cloud Eye if you prefer rooftop portraits and photo installations. Your day still has four stops.</p><button class="text-button" data-rooftops>COMPARE WITH CLOUD EYE / PHOTOS + PRICES ↗</button></div></aside>`:''}<div class="day-next"><span>DAY ${pad(d.id)} / 12 <span aria-hidden="true"> ─ </span> MAKE IT YOUR OWN</span><button class="next-button" id="next-day">${d.id===lastDay?'BACK TO DAY 00':`NEXT / ${T.days[d.id+1].short}`} <b>→</b></button></div>`;}
function selectDay(n,scroll=true){dayId=n;current=0;view='cards';render();history.replaceState(null,'',`#day-${dayId}`);if(scroll){$(phone.matches?'#day-panel':'#journey').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});const tab=$(`#tab-${dayId}`),list=$('#day-tabs');list.scrollTo({left:tab.offsetLeft-list.clientWidth/2+tab.clientWidth/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}}
function openModal(html,kicker){$('#modal-kicker').textContent=kicker||'// FIELD GUIDE';$('#modal-body').innerHTML=html;$('#modal').showModal();$('#modal').scrollTop=0;}
function budget(){const sum=T.days.reduce((a,d)=>[a[0]+d.budget[0],a[1]+d.budget[1]],[0,0]);openModal(`<h2 id="modal-title">THE NUMBERS.<em> NO GUESSWORK HIDDEN.</em></h2><p>Planning budget for one adult, in Chinese yuan. Includes selected admissions and one cableway crossing. Meals, accommodation, city transport and the Wulong return trip are extra.</p><table class="budget-table"><thead><tr><th>CHAPTER</th><th>WHAT IS INCLUDED</th><th>PER PERSON</th></tr></thead><tbody>${T.days.map(d=>`<tr><td>${pad(d.id)} / ${d.short}</td><td>${d.budgetLabel}</td><td>${money(d.budget)}</td></tr>`).join('')}</tbody></table><div class="budget-total"><span>TOTAL STOP BUDGET</span><strong>${money(sum)}</strong></div><p>Wulong is counted once. Its published off-peak gate alone is ¥40; the ≈¥125–135 package allowance covers a likely combination of gate, transfer and lift, subject to exact booking. Included landmarks have no extra admission in this calculation.</p><p>Luohan’s interior and Cloud Eye remain optional paid sightseeing choices. Free public entry excludes paid venues and attractions. Ask about student rates at the staffed counter with your student ID and passport. Confirm prices before buying.</p>`,'// THE TRIP BUDGET');}
function rooftops(){openModal(`<h2 id="modal-title">ONE ROOFTOP.<em> YOUR KIND OF VIEW.</em></h2><p>Our recommendation: Cloud Eye for the panorama and lower price. 131 suits rooftop portraits and photo installations. Choose one for Day 6, not both. Every package and  fare needs reconfirmation.</p><div class="stop-grid swap-preview">${card(T.days[6].stops[1],0,true)}${card(T.rooftopAlternative,1,true)}</div><p class="day-note">The budget includes Cloud Eye. For 131, replace its allowance with the quoted price and confirm lift access.</p>`,'// DAY 6 / CHOOSE ONE ROOFTOP');}
function overview(){openModal(`<h2 id="modal-title">THIRTEEN CHAPTERS.<br>ONE MOUNTAIN CITY.</h2><p>One opening night, then four stops per day. Save Day 7 for the confluence and choose clear afternoons for Cloud Eye and Nanshan. Book the Wulong return trip ahead. Day 1 overlooks Hongya Cave. Day 10 takes you there on foot.</p><div class="overview-grid">${T.days.map(d=>`<button class="overview-card" data-overview="${d.id}"><small>DAY ${pad(d.id)} / ${d.mode}</small><strong>${d.title}</strong><span>${d.stops.map(s=>s.name).join(' → ')}</span><p>${money(d.budget)} / PERSON</p></button>`).join('')}</div>`,'// SELECT YOUR CHAPTER');}
function sources(){openModal(`<h2 id="modal-title">BEHIND THE FIELD GUIDE.</h2><p>Researched ${T.researched}. Admission references are currently published information, not guaranteed  quotes. Free entry refers to the explicitly listed public areas or general exhibitions, not paid performances or private spaces. Travel times are conservative estimates, not measured live routes.</p><h3>Prices & practical details</h3><ul class="sources-list">${T.sources.map(s=>`<li><a href="${s[2]}" target="_blank" rel="noopener noreferrer">${s[0]} ↗</a><br>${s[1]}</li>`).join('')}</ul><h3>Photography & sources</h3><p>Real photographs resized for the guide. Light, season and viewpoint vary. Times are recommendations. Nanshan uses a linked Flickr photograph. The local backup shows the waterfront.</p>${credits.map(c=>`<div class="credit-row"><strong>${escape(c.caption||c.slug)}</strong><br>${escape(c.attribution||'Original source linked')}${c.license?` · ${c.licenseURL?`<a href="${escape(c.licenseURL)}">${escape(c.license)}</a>`:escape(c.license)}`:''}<a href="${escape(c.sourceURL)}" target="_blank" rel="noopener noreferrer">SOURCE ↗</a></div>`).join('')}`,'// RESEARCH & CREDITS');}
const droneText=`DRONE NIGHTS · FREE PUBLIC VIEWPOINTS
Check 重庆发布 for 新韵重庆 无人机灯光秀 before leaving and again at dinner. Look for 加场 (extra), 取消 (cancelled), 延期 (postponed) and 主视角 (main viewing direction). The regular Saturday pattern is not a confirmed booking. Adjust the plan to the announced start.
Day 0 · South bank · If the show faces Nan’an, take the Loop Line to 弹子石站, Exit 3. For a 20:30 start, arrive at the station by 17:45. Allow 30–45 minutes on foot to 长嘉汇购物公园. Eat early and be on the open Nanbin Road promenade by 19:00 near 重庆市规划展览馆. The front platform may close. Frame the towers low and leave the sky clear.
Day 7 · Leave Raffles by 18:30 and walk to 朝天门广场 by 19:00 for a possible 20:30 start. From elsewhere take Line 1 to Chaotianmen. This wide view can show reversed text when the display faces south.
Afterwards follow signed exits to the same station or an open alternative. Crowd controls can change access. Do not try to switch banks at the last minute.`
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-drones]'))return
 const pin=(name,cn)=>`<a class="show-link" href="${mapURL({map:cn})}" target="_blank" rel="noreferrer">${name} ↗</a>`
 const parts=droneText.split('\n')
 openModal(`<h2 id="modal-title">Drone nights</h2><p>${parts[1]}</p>
 <h3>Day 0 · South bank</h3><p>${parts[2]}</p>${pin('Danzishi','弹子石地铁站3号口')} ${pin('Changjiahui','长嘉汇购物公园')} ${pin('Planning Exhibition Hall','重庆市规划展览馆')}
 <h3>Day 7 · Confluence</h3><p>${parts[3]}</p>${pin('Chaotianmen Square','朝天门广场')}
 <p>${parts[4]}</p><a class="show-link" href="https://www.mot.gov.cn/fuwu/yujingtishi/cjhangxingtonggao/" target="_blank" rel="noreferrer">Monthly navigation notices · Search 新韵重庆 ↗</a>`,parts[0])
})

function download(){let text=`CHONGQING / AFTER DARK\nCity field guide  · EXPLORE AT YOUR PACE\nResearched ${T.researched}\n\nAll prices CNY/adult. Times are planning estimates. Reconfirm before booking.\n\n`;for(const d of T.days){text+=`DAY ${d.id} — ${d.title}\n${d.area}\n${d.intro}\n${d.duration?d.duration+'\n':''}Stop budget: ${money(d.budget)}\n\n`;d.stops.forEach((s,i)=>{text+=`${i+1}. ${s.name} / ${s.cn}\n${s.time} · ${s.price} (${s.priceType})\n${s.desc}\nPhoto tip: ${s.tip}\nMap: ${mapURL(s)}\n${i<d.legs.length?'Next: '+d.legs[i].join(' / '):''}\n\n`;});text+=`PLAN CHECK: ${d.note}\n\n--------------------------------\n\n`;}text+=`${droneText}\n\nDAY 6 ROOFTOP ALTERNATIVE — choose one rooftop\n${T.rooftopAlternative.name} / ${T.rooftopAlternative.cn} — ${T.rooftopAlternative.price}\n${T.rooftopAlternative.desc}\n${T.rooftopAlternative.tip}\n\nSOURCES\n${T.sources.map(s=>s[0]+': '+s[2]).join('\n')}`;const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Chongqing-After-Dark.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Your twelve-day field guide is downloaded.');}
document.addEventListener('trip:select-day',e=>{const n=e.detail?.day;if(Number.isInteger(n)&&n>=0&&n<=lastDay)selectDay(n,false);});
$('#day-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b)selectDay(Number(b.dataset.day));});
$('#day-tabs').addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?lastDay:((dayId+(e.key==='ArrowRight'?1:-1)+T.days.length)%T.days.length);selectDay(n,false);$(`#tab-${n}`).focus();});
$('#day-panel').addEventListener('click',e=>{const v=e.target.closest('[data-view]'),b=e.target.closest('[data-visit]');if(v){view=v.dataset.view;render();$(`[data-view="${view}"]`).focus();}if(b){const slug=b.dataset.visit;if(visited.has(slug))visited.delete(slug);else visited.add(slug);try{localStorage.setItem('cq27-visited',JSON.stringify([...visited]));}catch{storageWorks=false;}b.setAttribute('aria-pressed',visited.has(slug));const s=T.days.flatMap(d=>d.stops).find(s=>s.slug===slug);b.setAttribute('aria-label',`Mark ${s.name} as ${visited.has(slug)?'not visited':'visited'}`);b.innerHTML=`<span class="visit-box" aria-hidden="true">${visited.has(slug)?'✓':''}</span>${visited.has(slug)?'EXPLORED':'MARK VISITED'}`;progress();if(!storageWorks)toast('Updated for this session. Browser storage is unavailable.');}if(e.target.closest('[data-rooftops]'))rooftops();if(e.target.closest('#next-day'))selectDay((dayId+1)%T.days.length);});
$('#modal-body').addEventListener('click',e=>{const b=e.target.closest('[data-overview]');if(b){$('#modal').close();selectDay(Number(b.dataset.overview));}});
$('#close-modal').addEventListener('click',()=>$('#modal').close());$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const r=$('#modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#modal').close();}});
document.querySelectorAll('[data-budget]').forEach(b=>b.addEventListener('click',budget));$('#all-days').addEventListener('click',overview);$('#sources-button').addEventListener('click',sources);$('#download').addEventListener('click',download);


function freeAudit(){
 const options=[T.days[3],T.walk,T.days[4]]
 const html=`<section class="free-audit" id="free-audit" aria-labelledby="audit-heading"><div class="section-top"><div><span class="eyebrow">// FREE-FIRST CITY AUDIT</span><h2 id="audit-heading">MORE CITY.<em> LESS SPEND.</em></h2></div><span class="notes-stamp">13 DAYS / 8 FREE ROUTES</span></div><p class="audit-intro">Eight days have no required admission. Three favourites are below, including an all-walking version of Day 8.</p><div class="audit-cost"><span>FREE ROUTES / 00, 01, 02, 03, 04, 07, 08, 11</span><p>Use the public viewpoints, permanent collections and pedestrian lanes. Meals, paid exhibits and transport are separate.</p></div><div class="swap-grid">${options.map((d,i)=>`<article class="swap-card"><div class="swap-cover" data-place="${d.stops[0].slug}"><img src="${placePhoto(d.stops[0])}" alt="${escape(d.stops[0].name)}" loading="lazy" width="1200" height="800"><span>${i===1?'DAY 08 / OPTION':'DAY '+pad(d.id)}</span><b>¥0<small>GENERAL ADMISSION</small></b></div><div class="swap-copy"><span class="eyebrow">${d.short}</span><h3>${d.title}</h3><p>${d.intro}</p><div class="swap-stops">${d.stops.map(s=>s.name).join(' → ')}</div><button class="text-button" data-swap="${d.id}">VIEW 4 STOPS + PHOTOS <span>↗</span></button></div></article>`).join('')}</div><details class="route-audit"><summary>DAILY ROUTE CHECK / DISTANCE & VALUE <span>+</span></summary><p>Public street/rail geography was checked against published sources. All door-to-door times are conservative estimates, not live measured navigation. Hills, entrances and temporary controls still matter.</p><div class="audit-table"><table><thead><tr><th>DAY</th><th>ONE ROUTE / AREA</th><th>PROXIMITY & VALUE CHECK</th></tr></thead><tbody>${T.days.map(d=>[pad(d.id),d.area,d.note]).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div><p>Day 8 keeps The Ring and adds Beicang / Guanyinqiao. The gateway is a short photo stop. These are two distinct clusters with a 45–65 minute metro-and-walk allowance, not four adjacent sights. For a day entirely on foot, choose the Guanyinqiao-only alternative.</p></details></section>`;
 $('#journey').insertAdjacentHTML('afterend',html);
 $('#free-audit').addEventListener('click',e=>{const b=e.target.closest('[data-swap]');if(!b)return;const d=options.find(d=>String(d.id)===b.dataset.swap);openModal(`<h2 id="modal-title">${d.title}</h2><p class="swap-modal-label">FREE ROUTE / 4 STOPS / ${d.mode} / ¥0 GENERAL ADMISSION</p><p>${d.intro}</p><div class="stop-grid swap-preview">${d.stops.map((s,i)=>card(s,i,true)).join('')}</div><div class="transit-row" ${d.id===0?'hidden':''}>${d.legs.map((l,i)=>`<div><strong><span class="leg-n">0${i+1} → 0${i+2}</span>${l[0]}</strong><span>${l[1]}</span></div>`).join('')}</div><p class="day-note"><strong>PLAN CHECK / </strong>${d.note} Travel times are estimates. Admission-free does not mean transport and meals are free.</p>`,'// FREE CITY-DAY ALTERNATIVE');});
}
freeAudit();

render();progress();
if(location.hash.startsWith('#day-'))requestAnimationFrame(()=>{
 $('#day-panel').scrollIntoView({behavior:'instant'})
 $('#day-tabs').scrollLeft=$('#tab-'+dayId).offsetLeft
})
})();
