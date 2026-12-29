const sites=[
 ['Restaurante','Doble Fuego','fuego','Menú','El antojo se sirve doble.','Hamburguesas a la plancha, pan suave y mucho cheddar.','Explorar menú',['Doble clásica','Papas crujientes','Combo de la casa'],[2,3,1,2]],
 ['Cosméticos','Marea','marea','Catálogo','Tu ritual de cada día.','Descubre la colección Luz de Mar para el cuidado de tu piel.','Ver colección',['Sérum facial','Modo de uso','Ritual de noche'],[3,2,1,0]],
 ['Viajes','Ruta Azul','ruta','Destinos','Tu próxima parada, el mar.','Viaja en autobús por la costa del Pacífico. Elige tu próxima escapada.','Explorar destinos',['Puerto Vallarta','Punta Mita','Sayulita'],[0,3,0,1]],
 ['Barbería','Corte Fino','corte','Servicios','Un corte a tu medida.','Degradados, diseños y cuidado de barba en un solo lugar.','Ver servicios',['Degradado','Diseño a navaja','Perfilado de barba'],[3,0,2,3]]
]
const preview=document.querySelector('#demo'),tabs=document.querySelector('#giro')
function displaySite(i,inside=false){
 const [type,brand,key,menu,title,copy,action,items,images]=sites[i]
 Array.from(tabs.children).forEach((el,n)=>el.setAttribute('aria-pressed',i===n))
 preview.className=key
 preview.innerHTML='<div class="demoNav"><b>'+brand+'</b><button aria-pressed="'+!inside+'">Inicio</button><button aria-pressed="'+inside+'">'+menu+'</button></div>'
 const path=n=>key+'-'+images[n]+'.jpg'
 if(inside){
  preview.innerHTML+='<div class="samples">'+items.map((s,j)=>'<div><img src="'+path(j+1)+'" alt="">'+s+'</div>').join('')+'</div><button class="sampleBtn">← Volver al inicio</button>'
 }else{
  preview.innerHTML+='<div class="demoMain"><div><h3>'+title+'</h3><p>'+copy+'</p><button class="sampleBtn">'+action+' →</button></div><img src="'+path(0)+'" alt="Ejemplo de '+type.toLowerCase()+'"></div>'
 }
 preview.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>displaySite(i,n===2?!inside:n===1))
 document.querySelector('#cotizar').href='https://wa.me/524492795557?text='+encodeURIComponent('Hola ODA, quiero cotizar una página web. Me gustó el ejemplo de '+brand+' ('+type.toLowerCase()+'). Mi negocio es…')
}
sites.forEach(([type],i)=>{const b=document.createElement('button');b.textContent=type;b.onclick=()=>displaySite(i);tabs.append(b)})
displaySite(0)
