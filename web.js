const sites=[
 ['Restaurante','Doble Fuego','fuego','Menú','El antojo se sirve doble.','Hamburguesas a la plancha, pan suave y mucho cheddar.','Explorar menú',['Doble clásica','Papas crujientes','Combo de la casa'],[2,3,1,2]],
 ['Cosméticos','Marea','marea','Catálogo','Tu ritual de cada día.','Descubre la colección Luz de Mar para el cuidado de tu piel.','Ver colección',['Sérum facial','Aceite luminoso','Esencia floral'],[3,2,1,0]],
 ['Viajes','Ruta Azul','ruta','Destinos','Tu próxima parada, el mar.','Viaja en autobús por la costa del Pacífico. Elige tu próxima escapada.','Explorar destinos',['Puerto Vallarta','Punta Mita','Sayulita'],[3,3,1,2]],
 ['Barbería','Corte Fino','corte','Servicios','Un corte a tu medida.','Degradados, diseños y cuidado de barba en un solo lugar.','Ver servicios',['Degradado','Diseño a navaja','Perfilado de barba'],[3,0,2,3]],
 ['Moda urbana','Asfalto','asfalto','Colección','Viste la calle.','Prendas amplias y accesorios para moverte por la ciudad.','Ver colección',['Tenis Urban','Lentes Eclipse','Sudadera Lima'],[1,0,2,3]],
 ['Bebidas','Brío','brio','Bebidas','Naranja en cada burbuja.','Una barra de bebidas cítricas, con hielo y fruta fresca.','Ver bebidas',['Naranja mineral','Brío en lata','Cítrico de la casa'],[0,1,2,3]],
 ['Fotografía','Luz Norte','foto','Sesiones','Historias en imágenes.','Fotografía editorial para personas, productos y marcas.','Ver sesiones',['Retrato','Producto','Moda urbana'],[0,0,1,2]]
]
const values=[[135,55,190],[390,320,245],[980,850,920],[220,280,150],[1490,440,790],[65,35,70],[1300,1900,2400]]
const descriptions=[
 ['Dos carnes, cheddar y pan brioche.','Papas doradas con sal de la casa.','Doble clásica, papas y refresco.'],
 ['Sérum ligero de uso diario · 30 ml.','Aceite facial de textura suave · 20 ml.','Esencia con aroma a hibisco · 50 ml.'],
 ['Viaje sencillo en autobús, con equipaje de bodega.','Ruta costera con asiento reclinable.','Escapada a la costa con una maleta incluida.'],
 ['Corte clásico con lavado · 40 min.','Degradado con diseño personalizado · 60 min.','Contorno y perfilado de barba · 25 min.'],
 ['Suela ancha y acabado metalizado.','Montura negra con acabado brillante.','Corte amplio y capucha ajustable.'],
 ['Jugo de naranja y agua mineral · 450 ml.','Refresco de naranja · 355 ml.','Mezcla de cítricos con hielo · 500 ml.'],
 ['Sesión individual de 45 minutos y 5 fotos editadas.','Fotografía de catálogo para 5 productos.','Sesión en exteriores y 12 fotografías editadas.']]
const pic=(k,n)=>(k==='foto'?['marea-3','brio-1','asfalto-2'][n]:k+'-'+n)+'.jpg?v=13'
const wa=t=>'https://wa.me/524492795557?text='+encodeURIComponent('Hola ODA, '+t)
const rail=document.querySelector('#sites')
if(rail){
 rail.innerHTML=sites.map(([type,name,key,,headline,,,,imgs])=>'<a class="project '+key+'" href="ejemplo.html?v=13&negocio='+key+'"><div><img loading="lazy" src="'+pic(key,imgs[0])+'" alt=""><b>'+name+'</b></div><strong>'+type+' ↗</strong><span>Abrir vista previa</span></a>').join('')
 document.querySelectorAll('#web .controls button').forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.firstChild.offsetWidth+18),behavior:'smooth'}))
 const update=()=>{const buttons=document.querySelectorAll('#web .controls button');buttons[0].disabled=rail.scrollLeft<2;buttons[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
 rail.onscroll=update
 new ResizeObserver(update).observe(rail)
 document.querySelectorAll('[data-service]').forEach(a=>a.href=wa('quiero cotizar '+a.dataset.service+'. Mi proyecto es…'))
}else{
const idx=Math.max(0,sites.findIndex(s=>s[2]===new URLSearchParams(location.search).get('negocio')))
const [type,name,key,category,headline,description,cta,items,images]=sites[idx]
const booked=[2,3,6].includes(idx)
document.body.className=key
document.title=name+' · Ejemplo de ODA'
const select=s=>document.querySelector(s)
const imageFor=i=>idx===0&&i>=4?['fuego-0.jpg','brio-1.jpg','brio-2.jpg'][i-4]:pic(key,images[i])
const money=n=>'$'+n.toLocaleString('es-MX')
const basket=[]
select('#brand').textContent=name
select('#category').textContent=category
select('#banner').src=imageFor(0)
select('h1').textContent=headline
select('#intro').textContent=description
select('#action').textContent=cta+' →'
select('#heading').textContent=category
select('#quote').href=wa('me gustó el sitio de '+name+'. Quiero cotizar una página para mi negocio.')
select('#about').textContent=['Preparamos cada hamburguesa al momento. Puedes combinarla con papas y una bebida para recoger en mostrador.','Nuestra colección Luz de Mar combina texturas ligeras con aromas tropicales. Elige tu producto y revisa el pedido antes de confirmar.','Salimos de Guadalajara hacia la costa del Pacífico. Selecciona tu destino y horario para planear el viaje.','Trabajamos con cita para dedicarle tiempo a cada corte. Elige un servicio y revisa los horarios disponibles.','Nuestra primera colección nació en las pistas de skate de la ciudad. Elige la talla de cada prenda antes de agregarla a tu bolsa.','En nuestra barra preparamos bebidas al momento. Puedes pedirlas para llevar o elegir la versión en lata.','Trabajamos con luz natural en locaciones urbanas y en estudio. Cada sesión incluye selección y retoque de fotografías.'][idx]
select('#side').src=imageFor(2)
select('#cards').innerHTML=items.map((item,i)=>'<button><img src="'+imageFor(i+1)+'" alt=""><b>'+item+'</b><span>'+money(values[idx][i])+' MXN · Ver detalles ↗</span></button>').join('')
if(idx===0){
 items.push('Doble cheddar','Naranja mineral','Brío en lata')
 values[0].push(155,65,35)
 descriptions[0].push('Doble carne con una capa extra de cheddar fundido.','Naranja con agua mineral y hielo · 450 ml.','Refresco de naranja · 355 ml.')
 select('#heading').textContent='Nuestro menú'
 select('#action').textContent='Ver menú ↓'
 const types=['Hamburguesas','Extras','Combos','Hamburguesas','Bebidas','Bebidas']
 const filters=document.createElement('div')
 filters.id='categories'
 select('#cards').before(filters)
 select('#cards').innerHTML=items.map((item,i)=>'<button style="order:'+ [0,3,2,1,4,5][i]+'"><img src="'+imageFor(i+1)+'" alt=""><div><b>'+item+'</b><p>'+descriptions[0][i]+'</p><strong>'+money(values[0][i])+' MXN</strong></div><i>+</i></button>').join('')
 ;['Todo','Hamburguesas','Combos','Extras','Bebidas'].forEach((category,j)=>{
 const b=document.createElement('button')
 b.textContent=category
 b.setAttribute('aria-pressed',j===0)
 b.onclick=()=>{
  Array.from(filters.children).forEach(el=>el.setAttribute('aria-pressed',el===b))
  Array.from(select('#cards').children).forEach((el,i)=>el.hidden=j!==0&&types[i]!==category)
 }
 filters.append(b)
 })
}
const popup=select('dialog'),body=select('#body')
const show=html=>{body.innerHTML=html;if(!popup.open)popup.showModal()}
select('#close').onclick=()=>popup.close()
select('#cards').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
 const options=booked?'<label>Fecha<input required type="date" min="'+new Date().toLocaleDateString('sv-SE')+'"></label><label>Hora<select><option>10:00</option><option>13:00</option><option>16:00</option></select></label>':idx===4&&i!==1?'<label>Talla<select>'+ (i===0?['24','25','26','27','28']:['CH','M','G','XG']).map(v=>'<option>'+v+'</option>').join('')+'</select></label>':''
 show('<img src="'+imageFor(i+1)+'" alt=""><h2>'+items[i]+'</h2><p>'+descriptions[idx][i]+'</p><b>'+money(values[idx][i])+' MXN</b><form>'+options+'<button class="cta">'+(booked?'Revisar reserva':'Agregar al pedido')+'</button></form>')
 select('form').onsubmit=e=>{
 e.preventDefault()
 const extras=[...body.querySelectorAll('input,select')].map(el=>el.value).join(' · ')
 basket.push({title:items[i]+' '+extras,price:values[idx][i]})
 summary()
 }
})
function summary(){
 select('#bag').textContent=(booked?'Reservas':'Pedido')+' ('+basket.length+')'
 show('<h2>'+(booked?'Tus reservas':'Tu pedido')+'</h2>'+basket.map((item,i)=>'<div class="line">'+item.title+' · '+money(item.price)+'<button aria-label="Quitar" data-remove="'+i+'">×</button></div>').join('')+'<p>Total '+money(basket.reduce((a,x)=>a+x.price,0))+' MXN</p><a href="#catalogo" id="again">Seguir explorando →</a>'+(basket.length?'<p>Demostración sin cargos ni reservas reales.</p><button class="cta" id="finish">Simular confirmación</button>':''))
 select('#again').onclick=()=>popup.close()
 body.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{basket.splice(+b.dataset.remove,1);summary()})
 if(select('#finish'))select('#finish').onclick=()=>{basket.length=0;summary();show('<h2>¡Listo!</h2><p>Terminaste la demostración. No se envió ningún pedido ni se realizó un cobro.</p><a class="cta" href="'+select('#quote').href+'">Cotizar mi página con ODA ↗</a>')}
}
select('#bag').onclick=summary;select('#bag').textContent=(booked?'Reservas':'Pedido')+' (0)'
}



if(document.body.classList.contains('ruta')){document.querySelector('#banner').src='ruta.jpg?v=13';const credits=document.createElement('a');credits.href='fotos-ruta.txt';credits.textContent='Créditos de fotografía';document.querySelector('footer').append(credits)}
