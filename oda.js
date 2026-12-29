const campaigns = [
 ['marea','Marea','Cosméticos',3,'Sérum facial Luz de Mar','Gotero frente al atardecer','Aplicación del sérum','Frasco entre flores','Retrato al atardecer'],
 ['fuego','Doble Fuego','Comida',2,'Cartel de hamburguesa doble','Queso sobre carne a la plancha','Papas fritas en el aire','Combo con bebida','Hamburguesa en mano'],
 ['asfalto','Asfalto','Moda',1,'Cartel de moda urbana','Tenis sobre patineta','Salto en la pista','Retrato con sudadera','Vista de la ciudad'],
 ['ruta','Ruta Azul','Viajes',0,'Cartel de viaje en autobús','Ruta por la costa','Asientos con vista al mar','Pasajera en la ventana','Playa del Pacífico'],
 ['brio','Brío','Bebidas',1,'Refresco de naranja','Naranjas bajo el agua','Refresco con hielo','Lata bajo el sol','Burbujas de naranja'],
 ['corte','Corte Fino','Barberías',2,'Anuncio de corte degradado','Detalle del corte','Sillón de barbería','Diseño de rayo','Resultado en el espejo']
]
const $=s=>document.querySelector(s)
const clips=$('.clips'),gallery=$('.gallery'),modal=$('dialog'),video=$('video'),photo=$('.stage img')
const pictures=campaigns.flatMap(([id,name,category,cover,...photos],index)=>photos.map((alt,n)=>({
 src:n?id+'-'+(n-1)+'.jpg':id+(id==='brio'?'.webp':'.jpg'),alt,name,category,index,n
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
  video.src=id+'.mp4?v=4'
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
 const b=button(clips,'<img alt="" src="'+id+'-'+cover+'.jpg"><span>0:10</span><svg><use href="#play"/></svg><b>'+name+'</b>',()=>show(true,i))
 b.setAttribute('aria-label','Reproducir '+name)
})
const controls=document.querySelectorAll('.controls button')
function arrows(){
 controls[0].disabled=clips.scrollLeft<2
 controls[1].disabled=clips.scrollLeft+clips.clientWidth>=clips.scrollWidth-2
}
controls.forEach((b,i)=>b.onclick=()=>clips.scrollBy({left:(i?1:-1)*(clips.children[1].offsetLeft-clips.children[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
clips.onscroll=arrows
new ResizeObserver(arrows).observe(clips)
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>show(false,0,collection(campaigns.findIndex(c=>c[0]===b.dataset.show))))
let expanded=false
function filter(index){
 const all=index<0
 const list=all?pictures.slice().sort((a,b)=>a.n-b.n):collection(index)
 gallery.replaceChildren()
 list.slice(0,all&&!expanded?12:30).forEach(({src,alt,name,n},i)=>{
  button(gallery,'<img loading="lazy" src="'+src+'" alt="'+alt+'">'+name+'<span>'+(all&&!expanded?('Foto '+(n+1)+' de 5 ↗'):(n+1)+' / 5 ↗')+'</span>',()=>all&&!expanded?show(false,n,collection(list[i].index)):show(false,i,list))
 })
 ;[...$('#muestras .filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index+1))
 $('.more').hidden=!all
 $('.more').textContent=expanded?'Ver menos ↑':'Ver las 30 imágenes ↓'
}
;['Todos',...campaigns.map(c=>c[2])].forEach((name,i)=>button($('#muestras .filters'),name,()=>{expanded=false;filter(i-1)}))
$('.more').onclick=()=>{expanded=!expanded;filter(-1);if(!expanded)$('#muestras').scrollIntoView()}
filter(-1)
const menu=$('nav'),toggle=$('.toggle')
toggle.onclick=()=>toggle.setAttribute('aria-expanded',menu.classList.toggle('open'))
menu.onclick=()=>{if(menu.classList.contains('open'))toggle.click()}
const seek=$('.player input'),pause=$('#pause'),sound=$('#sound')
pause.onclick=video.onclick=()=>video.paused?video.play().catch(()=>{}):video.pause()
video.onplay=()=>{pause.textContent='Ⅱ';pause.setAttribute('aria-label','Pausar')}
video.onpause=()=>{pause.textContent=video.ended?'↻':'▶';pause.setAttribute('aria-label','Reproducir')}
video.ontimeupdate=video.onloadstart=()=>{
 seek.value=video.currentTime
 $('output').textContent='0:'+String(Math.floor(video.currentTime)).padStart(2,'0')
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

