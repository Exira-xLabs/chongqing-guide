const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=$('.hero canvas'),ctx=canvas.getContext('2d'),toggle=$('#motion')
let quiet=false,visible=true,raf,last=0,time=4,w,h,wind=0
try{quiet=localStorage.getItem('bj-still')==='1'}catch{}
const moving=()=>!quiet&&!reduced.matches
const tau=Math.PI*2
// Each swift follows its own arc through the flock, with short glides between wingbeats.
const birds=Array.from({length:16},(_,i)=>({
 lag:i*.021+Math.random()*.02, y:(i%2?1:-1)*(.01+i*.005),size:4+Math.random()*7,phase:Math.random()*tau
}))
const leaves=Array.from({length:21},(_,i)=>({x:Math.random(),y:i/21,speed:.025+Math.random()*.038,size:3+Math.random()*6}))
function size(){
 const ratio=Math.min(devicePixelRatio,2)
 w=canvas.clientWidth;h=canvas.clientHeight
 canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
}
new ResizeObserver(size).observe(canvas)
function frame(now){
 raf=requestAnimationFrame(frame)
 if(now-last<30)return
 time+=Math.min(.06,(now-last)/1000);last=now;wind*=.96
 ctx.clearRect(0,0,w,h)
 const mobile=w<=680
 for(const b of birds){
  const t=(time/24+.29-b.lag+1)%1
  const x=w*(1.1-t*1.65),y=h*((mobile?.61:.23)+b.y-.12*Math.sin(t*tau)+.025*Math.sin(time+b.phase))
  if(x<0||x>w)continue
  const beat=Math.sin(time*8+b.phase)*Math.max(0,Math.sin(time*1.6+b.phase))
  const s=b.size*(mobile?.63:1),wing=-.46+beat*.64
  ctx.save();ctx.translate(x,y);ctx.rotate(.26*Math.sin(t*tau+b.phase));ctx.scale(s,s)
  ctx.fillStyle='#29251e';ctx.globalAlpha=.84*Math.min(1,Math.max(0,(x/w-(mobile?.09:.31))*7))
  ctx.beginPath();ctx.moveTo(-1,wing);ctx.quadraticCurveTo(-.46,wing-.13,0,-.03);ctx.quadraticCurveTo(.44,wing-.12,1,wing)
  ctx.quadraticCurveTo(.49,wing+.12,.09,.12);ctx.lineTo(.15,.35);ctx.lineTo(-.09,.11);ctx.quadraticCurveTo(-.45,wing+.13,-1,wing);ctx.fill();ctx.restore()
 }
 for(const [i,l] of leaves.entries()){
  l.y=(l.y+.033*l.speed)%1;l.x=(l.x+1-.033*(l.speed*.48+wind*.05))%1
  const x=w*l.x+30*Math.sin(time*.84+i),y=l.y*(h+50)-25
  ctx.save();ctx.translate(x,y);ctx.rotate(i+time*1.1);ctx.scale(l.size,l.size*Math.sin(time*1.7+i))
  ctx.globalAlpha=(mobile?y<h*.42:x<w*.43&&y<h*.77)?.18:.68
  ctx.fillStyle=['#ae3417','#c47b27','#e7aa48'][i%3]
  ctx.beginPath();ctx.moveTo(-1,0);ctx.quadraticCurveTo(0,-.76,1,0);ctx.quadraticCurveTo(0,.56,-1,0);ctx.fill();ctx.restore()
 }
}
function sync(){
 cancelAnimationFrame(raf)
 root.classList.toggle('still',!moving())
 toggle.hidden=reduced.matches
 toggle.style.display=toggle.hidden?'none':'grid'
 toggle.setAttribute('aria-label',quiet?'Play animation':'Pause animation')
 toggle.innerHTML='<svg viewBox="0 0 16 16" fill="currentColor"><path d="'+(quiet?'M3 1L15 8 3 15Z':'M3 2h3v12H3zM10 2h3v12h-3z')+'"/></svg>'
 if(moving()&&visible&&!document.hidden)raf=requestAnimationFrame(frame)
 else ctx.clearRect(0,0,w,h)
}
toggle.onclick=()=>{quiet=!quiet;try{localStorage.setItem('bj-still',quiet)}catch{}sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',sync)
$('.hero').addEventListener('pointermove',e=>wind=Math.min(1,wind+Math.abs(e.movementX)*.012))
sync()
$('#day').addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!e.target.matches('img'))return
 const box=e.target.parentElement.getBoundingClientRect()
 e.target.style.setProperty('--x',(e.clientX-box.left)+'px')
 e.target.style.setProperty('--y',(e.clientY-box.top)+'px')
})
function burst(btn,added){
 if(!moving())return
 btn.animate([{transform:'scale(.7)'},{transform:'scale(1.23)'},{transform:'scale(1)'}],340)
 if(!added)return
 for(let i=0;i<10;i++){
  const dot=document.createElement('i')
  dot.style.cssText='position:absolute;width:5px;height:9px;border-radius:80% 0;background:'+(i%2?'#ae3014':'#f6b447')+';pointer-events:none;left:45%;top:42%'
  btn.append(dot)
  dot.animate([{transform:'rotate('+36*i+'deg) translateY(-12px)'},{transform:'rotate('+36*i+'deg) translateY(-48px) scale(.2)',opacity:0}],520).onfinish=()=>dot.remove()
 }
}
function showFrame(i,previous){
 const img=$('article img')
 img.style.aspectRatio='1.6'
 if(!moving())return
 const source=document.querySelectorAll('.photo img')[i-day*4]
 if(previous===null&&source){
  const a=source.getBoundingClientRect(),b=img.getBoundingClientRect()
  const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2
  img.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+a.width/b.width+')',opacity:.3},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})
 }else{
  const dir=(i-previous+28)%28===1?1:-1
  $('article').animate([{opacity:.2,transform:'translateX('+dir*38+'px)'},{opacity:1,transform:'none'}],270)
 }
}
function dismiss(e){
 e.preventDefault()
 if(!moving()){dialog.close();return}
 if(dialog.classList.contains('leaving'))return
 dialog.classList.add('leaving')
 setTimeout(()=>{dialog.close();dialog.classList.remove('leaving')},175)
}
dialog.addEventListener('cancel',dismiss)
$('dialog form').addEventListener('submit',dismiss)
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dismiss(e)})
function turn(dir){
 if(dialog.open){if(currentPhoto!==null)photo((currentPhoto+dir+28)%28)}
 else if(day+dir>=0&&day+dir<7)selectDay(day+dir)
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 if((dialog.open||$('#route').contains(document.activeElement)||$('#route').getBoundingClientRect().top<innerHeight*.85)&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowRight'?1:-1)
})
for(const el of [$('#route'),dialog]){
 let start
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 el.addEventListener('touchend',e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
  if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))turn(dx<0?1:-1)
  start=null
 },{passive:true})
}
