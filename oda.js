const campaigns = [
 ['marea','Marea','Cosméticos',3,'Sérum facial Luz de Mar','Gotero frente al atardecer','Aplicación del sérum','Frasco entre flores','Retrato al atardecer'],
 ['fuego','Doble Fuego','Comida',2,'Cartel de hamburguesa doble','Queso sobre carne a la plancha','Papas fritas en el aire','Combo con bebida','Hamburguesa en mano'],
 ['asfalto','Asfalto','Moda',1,'Cartel de moda urbana','Tenis sobre patineta','Salto en la pista','Retrato con sudadera','Vista de la ciudad'],
 ['ruta','Ruta Azul','Viajes',3,'Playa de Puerto Vallarta','Detalle de un autobús azul','Playa en Punta Mita','Calle de Sayulita','Costa de Puerto Vallarta'],
 ['brio','Brío','Bebidas',1,'Refresco de naranja','Naranjas bajo el agua','Refresco con hielo','Lata bajo el sol','Burbujas de naranja'],
 ['corte','Corte Fino','Barberías',2,'Anuncio de corte degradado','Detalle del corte','Sillón de barbería','Diseño de rayo','Resultado en el espejo']
]
const $=s=>document.querySelector(s)
const clips=$('.clips'),gallery=$('.gallery'),modal=$('dialog'),video=$('video'),photo=$('.stage img')
const pictures=campaigns.flatMap(([id,name,category,cover,...photos],index)=>photos.map((alt,n)=>({
 src:(n?id+'-'+(n-1)+'.jpg':id+(id==='brio'?'.webp':'.jpg'))+(id==='ruta'?'?v=13':''),alt,name,category,index,n
})))
const button=(parent,html,action)=>{
 const b=document.createElement('button')
 b.innerHTML=html
 b.onclick=action
 parent.append(b)
 return b
}
let playing=false,position=0,selection=pictures
function show(isVideo,i,group=pictures){
 selection=group
 playing=isVideo
 const total=playing?campaigns.length:selection.length
 position=(i+total)%total
 video.pause()
 $('.player').hidden=!playing
 video.hidden=!playing
 photo.hidden=playing
 if(!modal.open)modal.showModal()
 if(playing){
  const [id,name]=campaigns[position]
  video.src=id+'.mp4?v=13'
  video.poster=clips.children[position].firstElementChild.src
  video.setAttribute('aria-label',name)
  video.play().catch(()=>{})
  $('.toolbar b').textContent=name+' · '+(position+1)+' / '+total
  $('.switch').textContent='Ver sus 5 fotos'
 }else{
  const item=selection[position]
  photo.src=item.src
  photo.alt=item.alt
  $('.toolbar b').textContent=item.name+' · '+(position+1)+' / '+total
  $('.switch').textContent='Ver su video'
 }
}
function collection(i){return pictures.filter(p=>p.index===i)}
$('.switch').onclick=()=>playing?show(false,0,collection(position)):show(true,selection[position].index)
$('.close').onclick=()=>modal.close()
modal.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
const step=n=>show(playing,position+n,selection)
$('.prev').onclick=()=>step(-1)
$('.next').onclick=()=>step(1)
modal.onkeydown=e=>{
 if(e.target.matches('input,video'))return
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
}
let touch
photo.ontouchstart=e=>touch=e.touches[0].clientX
photo.ontouchend=e=>{let dx=touch-e.changedTouches[0].clientX;if(Math.abs(dx)>55)step(dx<0?1:-1)}
campaigns.forEach(([id,name,category,cover],i)=>{
 const b=button(clips,'<img alt="" src="'+id+'-'+cover+'.jpg?v=13"><span><svg aria-hidden="true"><use href="#play"/></svg>0:10</span><b>'+name+'</b>',()=>show(true,i))
 b.setAttribute('aria-label','Reproducir '+name)
})
const controls=document.querySelectorAll('#videos .controls button')
function arrows(){
 controls[0].disabled=clips.scrollLeft<2
 controls[1].disabled=clips.scrollLeft+clips.clientWidth>=clips.scrollWidth-2
}
controls.forEach((b,i)=>b.onclick=()=>clips.scrollBy({left:(i?1:-1)*(clips.children[1].offsetLeft-clips.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
clips.onscroll=arrows
new ResizeObserver(arrows).observe(clips)
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>show(false,0,collection(campaigns.findIndex(c=>c[0]===b.dataset.show))))
let expanded=false,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches
const motion=document.createElement('button')
motion.className='motion'
gallery.before(motion)
function syncMotion(){motion.textContent=auto?'Ⅱ Pausar carruseles':'▶ Activar carruseles';motion.hidden=expanded}
motion.onclick=()=>{auto=!auto;syncMotion()}
function filter(index){
 gallery.replaceChildren()
 syncMotion()
 gallery.classList.toggle('single',index>=0)
 if(expanded){
  pictures.forEach(({src,alt,name,n},i)=>button(gallery,'<img loading="lazy" src="'+src+'" alt="'+alt+'">'+name+'<span>'+(n+1)+' / 5 ↗</span>',()=>show(false,i,pictures)))
 }else campaigns.forEach(([id,name],i)=>{
  if(index>=0&&index!==i)return
  const group=collection(i),card=document.createElement('div')
  card.className='album'
  card.innerHTML='<div class="slides" aria-label="'+name+'"></div><div class="albumBar"><b>'+name+'</b><output></output></div>'
  gallery.append(card)
  const track=card.firstChild,bar=card.lastChild
  group.forEach(({src,alt},j)=>button(track,'<img draggable="false" loading="lazy" src="'+src+'" alt="'+alt+'">',()=>show(false,j,group)))
  const current=()=>Math.round(track.scrollLeft/track.clientWidth)||0
  const go=d=>track.scrollTo({left:((current()+d+5)%5)*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  for(const d of [-1,1])button(bar,d<0?'←':'→',()=>go(d)).setAttribute('aria-label',name+(d<0?' anterior':' siguiente'))
  track.onscroll=()=>bar.querySelector('output').textContent=(current()+1)+' / 5'
  track.onscroll()
  let next=Date.now()+3700+i*420
  card.onpointerdown=()=>next=Date.now()+9000
  card.advance=()=>{
   const r=track.getBoundingClientRect()
   if(Date.now()<next||r.bottom<80||r.top>innerHeight-80||card.matches(':focus-within')||card.matches(':active'))return
   go(1);next=Date.now()+5000
  }
 })
 document.querySelectorAll('#muestras .filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index+1))
 $('.more').hidden=index>=0
 $('.more').textContent=expanded?'Ver menos ↑':'Ver las 30 fotos ↓'
}
setInterval(()=>{if(auto&&!document.hidden&&!modal.open)gallery.querySelectorAll('.album').forEach(c=>c.advance())},350)
;['Todos',...campaigns.map(c=>c[2])].forEach((name,i)=>button($('#muestras .filters'),name,()=>{expanded=false;filter(i-1)}))
$('.more').onclick=()=>{expanded=!expanded;filter(-1);$('#muestras').scrollIntoView()}
filter(-1)
const menu=$('nav'),toggle=$('.toggle')
function openMenu(open){
 menu.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')
}
toggle.onclick=()=>openMenu(!menu.classList.contains('open'))
menu.onclick=e=>{if(e.target.hash==='#equipo')$('#equipo').open=true;openMenu(false)}
document.addEventListener('click',event=>{if(!event.target.closest('header'))openMenu(false)})
document.addEventListener('focusin',event=>{if(!event.target.closest('header'))openMenu(false)})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&menu.classList.contains('open')){openMenu(false);toggle.focus()}
})
matchMedia('(max-width:1120px)').addEventListener('change',()=>openMenu(false))
const figures=$('#figures'),artPlay=$('#art-play'),pieces=[...figures.children]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let cycling=!reduced.matches,delayUntil=0,visible=false
const pieceIndex=()=>Math.round(figures.scrollLeft/figures.clientWidth)||0
function movePiece(delta){
 const next=(pieceIndex()+delta+pieces.length)%pieces.length
 figures.scrollTo({left:figures.clientWidth*next,behavior:reduced.matches||Math.abs(pieceIndex()-next)>1?'instant':'smooth'})
}
function updateArt(){
 const i=pieceIndex()
 $('#piece-name').textContent=pieces[i].dataset.title
 $('#piece-count').textContent=(i+1)+' / '+pieces.length
 $('#art-quote').dataset.cotiza=pieces[i].dataset.title.startsWith('Cuadro')?'cuadro':'figura'
}
function syncArt(){
 artPlay.textContent=cycling?'Ⅱ':'▶'
 artPlay.title=cycling?'Pausar figuras':'Reproducir figuras'
 artPlay.setAttribute('aria-label',artPlay.title)
}
function postpone(){delayUntil=Date.now()+8000}
figures.addEventListener('scroll',updateArt,{passive:true})
figures.addEventListener('pointerdown',postpone)
figures.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();postpone();movePiece(e.key==='ArrowRight'?1:-1)
 }
}
$('#art-prev').onclick=()=>{postpone();movePiece(-1)}
$('#art-next').onclick=()=>{postpone();movePiece(1)}
artPlay.onclick=()=>{cycling=!cycling;syncArt();delayUntil=Date.now()+1200}
reduced.onchange=()=>{cycling=!reduced.matches;syncArt()}
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(visible)delayUntil=Date.now()+4200
},{threshold:0.35}).observe(figures)
setInterval(()=>{
 if(cycling&&visible&&!document.hidden&&!modal.open&&Date.now()>delayUntil&&!figures.matches(':active')){
  movePiece(1);delayUntil=Date.now()+4800
 }
},300)
syncArt()
const seek=$('.player input'),pause=$('#pause'),sound=$('#sound')
pause.onclick=video.onclick=()=>video.paused?video.play().catch(()=>{}):video.pause()
video.onplay=()=>{pause.textContent='Ⅱ';pause.setAttribute('aria-label','Pausar')}
video.onpause=()=>{pause.textContent=video.ended?'↻':'▶';pause.setAttribute('aria-label','Reproducir')}
video.ontimeupdate=video.onloadstart=()=>{
 seek.value=video.currentTime
 $('.player output').textContent='0:'+String(Math.floor(video.currentTime)).padStart(2,'0')
}
seek.oninput=()=>video.currentTime=Number(seek.value)
sound.onclick=()=>{
 video.muted=!video.muted
 sound.setAttribute('aria-pressed',video.muted)
 sound.setAttribute('aria-label',video.muted?'Activar sonido':'Silenciar')
}
$('#full').onclick=async()=>{
 try{
  if(video.requestFullscreen)await video.requestFullscreen()
  else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen()
  else video.controls=true
 }catch{video.controls=true}
}
document.onfullscreenchange=()=>video.controls=document.fullscreenElement===video



const menuLinks=[...menu.querySelectorAll('a')]
function markSection(){
 const active=menuLinks.find(a=>{
  const box=document.querySelector(a.hash).getBoundingClientRect()
  return box.top<=innerHeight*.33&&box.bottom>innerHeight*.33
 })
 for(const link of menuLinks){
  if(link===active)link.setAttribute('aria-current','location')
  else link.removeAttribute('aria-current')
 }
}
markSection()
let updatePending=false
window.addEventListener('scroll',()=>{
 if(updatePending)return
 updatePending=true
 requestAnimationFrame(()=>{markSection();updatePending=false})
},{passive:true})
toggle.addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!e.shiftKey&&menu.classList.contains('open')){
  e.preventDefault()
  menuLinks[0].focus({preventScroll:true})
 }
})

