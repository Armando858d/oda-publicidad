;(()=>{
 const options={
  general:'Orientación general',plan:'Planes de publicidad desde $580 MXN',redes:'Diseño y videos para redes',web:'Página web',cuadro:'Cuadro para mi negocio',figura:'Figura 3D',auto:'Automatización',juego:'Videojuego',calculo:'Herramienta de cálculo',mejora:'Mejoras de software',venta:'Sistema de venta',asesoria:'Asesoría en redes'
 }
 const icon='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.3" d="M3 29l1.9-6.6a13 13 0 1 1 4.8 4.8Z"/><path fill="currentColor" d="M10 8.5c-1.5 1-2 2.5-1.4 4.6 1.4 4.5 6 9 10.7 10.1 2 .4 4.6-.7 4.7-3.5 0-.5-3.8-2.4-4.3-2.4-.6 0-1.5 2.2-2.3 2-2.3-.7-4.4-2.6-5.1-4.6-.3-.7 1.5-1.7 1.4-2.4l-1.6-3.7c-.3-.5-1.6-.5-2.1-.1"/></svg>'
 const dialog=document.createElement('dialog')
 dialog.id='contactBox'
 dialog.setAttribute('aria-labelledby','contactTitle')
 dialog.innerHTML='<button class="dismiss" type="button" aria-label="Cerrar cotización">×</button><h2 id="contactTitle">¿Qué necesitas?</h2><label for="serviceChoice">Servicio</label><select id="serviceChoice">'+Object.entries(options).map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select><label for="requestNote">Detalles <span>(opcional)</span></label><textarea id="requestNote" maxlength="450" rows="3" placeholder="Cuéntanos tu idea"></textarea><a class="sendWa">'+icon+'Continuar a WhatsApp</a><a class="toArt" href="https://armando858d.github.io/ODA/personalizados.html">Cotizar directamente en ARTBAN ↗</a>'
 const float=document.createElement('a')
 const wa='https://wa.me/524492795557?text='
 float.href=wa+'Hola%20ODA'
 float.className='whatsFloat'
 float.setAttribute('aria-label','Contactar a ODA por WhatsApp')
 float.innerHTML=icon+'<span>WhatsApp</span>'
 document.body.append(float,dialog)
 const sel=dialog.querySelector('select'),note=dialog.querySelector('textarea'),send=dialog.querySelector('.sendWa')
 const demo=!!document.querySelector('#brand')
 const fields={
  general:[['¿A qué se dedica tu negocio?','Ej. Pastelería'],['¿En qué te podemos ayudar?','Ej. Quiero recibir más pedidos']],
  plan:[['¿Qué plan te interesa?',['Impulso · $580 MXN','Presencia Pro · $900 MXN','Ayúdenme a elegir']],['¿Qué vendes u ofreces?','Ej. Desayunos a domicilio'],['¿Dónde publicas?',['Instagram','Facebook','TikTok','Varias redes','Aún no tengo redes']],['¿Qué buscas?',['Recibir pedidos','Conseguir citas','Dar a conocer mi marca','Aprender a usar mis redes']]],
  redes:[['¿Qué necesitas publicar?',['Imágenes','Videos cortos','Imágenes y videos']],['¿Cuántas piezas y para cuándo?','Ej. 3 reels para el viernes'],['¿Ya tienes fotos o videos?',['Sí','Solo algunos','Necesito ayuda con el material']]],
  web:[['¿Qué tipo de página buscas?',['Página para mi negocio','Tienda en línea','Menú o catálogo','Reservas y citas','Rediseño de mi sitio','Otra opción']],['¿Cuál es tu giro?','Ej. Cafetería'],['¿Qué debe poder hacer tu cliente?','Ej. Elegir productos y pedir por WhatsApp']],
  cuadro:[['¿Qué quieres en el cuadro?','Ej. El logo de mi local'],['¿Qué tamaño te gustaría?','Ej. 60 × 90 cm'],['¿Cuántos cuadros necesitas?','Ej. 2']],
  figura:[['¿Qué quieres convertir en figura?','Ej. La mascota de mi marca'],['¿De qué altura?','Ej. 15 cm'],['¿Cuántas piezas necesitas?','Ej. 10']],
  auto:[['¿Qué tarea quieres automatizar?','Ej. Actualizar inventario'],['¿Qué usas actualmente?','Ej. Excel y WhatsApp'],['¿Con qué frecuencia la haces?',['Varias veces al día','A diario','Cada semana','Cada mes']]],
  juego:[['¿Para qué sería el juego?','Ej. Una promoción en mi tienda'],['¿Dónde se jugará?',['Celular','Computadora','Ambos','Pantalla en un evento']],['¿Qué idea tienes?','Ej. Un reto de puntos con mi mascota']],
  calculo:[['¿Qué quieres calcular?','Ej. Costo de fabricación'],['¿Qué datos utilizas?','Ej. Materiales y horas de trabajo'],['¿Cómo lo haces hoy?','Ej. Una hoja de cálculo']],
  mejora:[['¿Qué programa utilizas?','Nombre del sistema'],['¿Qué necesitas cambiar?','Ej. Agregar reportes de ventas'],['¿Dónde lo utilizas?',['Computadora','Celular','Navegador web','Varios dispositivos']]],
  venta:[['¿Qué tipo de negocio tienes?','Ej. Tienda de ropa'],['¿Cuántas cajas o sucursales tienes?','Ej. 2 cajas en un local'],['¿Qué funciones necesitas?','Ej. Inventario, tickets y cortes de caja']],
  asesoria:[['¿Qué redes quieres trabajar?','Ej. Instagram y Facebook'],['¿Qué te gustaría aprender?','Ej. Cómo publicar reels'],['¿Cuándo puedes reunirte?','Ej. Martes después de las 5 pm']]
 }
 const form=document.createElement('div')
 form.id='questions'
 sel.after(form)
 const drafts=new Map()

 function update(){
  const id=sel.value
  const lines=['Hola ODA, '+(id==='general'?'necesito orientación.':'me gustaría una cotización.'),'Servicio: '+options[id]]
  if(id==='web'&&demo)lines.push('Ejemplo: '+document.querySelector('#brand').textContent)
  const answers=Array.from(form.querySelectorAll('input,select'),el=>el.value)
  drafts.set(id,{answers,note:note.value})
  answers.forEach((v,i)=>{if(v.trim())lines.push(fields[id][i][0]+' '+v.trim())})
  if(note.value.trim())lines.push('Detalles: '+note.value.trim())
  send.href=wa+encodeURIComponent(lines.join('\n'))
 }
 function renderQuestions(){
  const id=sel.value

  const previous=drafts.get(id)
  form.replaceChildren()
  fields[id].forEach(([question,config],i)=>{
   const label=document.createElement('label')
   label.textContent=question
   const input=document.createElement(Array.isArray(config)?'select':'input')
   input.id=label.htmlFor='answer'+i
   if(Array.isArray(config)){
    input.add(new Option('Elige una opción',''))
    config.forEach(v=>input.add(new Option(v,v)))
   }else{
    input.maxLength=125
    input.placeholder=config
   }
   input.value=previous?.answers[i]||''
   form.append(label,input)
  })
  note.value=previous?.note||''
  note.rows=2
  note.maxLength=240
  note.placeholder='Algo más que debamos saber'
  dialog.querySelector('.toArt').hidden=!['cuadro','figura'].includes(id)
  update()
 }
 sel.onchange=renderQuestions
 form.oninput=form.onchange=note.oninput=update
 send.insertAdjacentHTML('afterend','<p class="waHelp">Revisa el mensaje y pulsa Enviar en WhatsApp.</p>')
 send.onclick=update
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
 function openQuote(id){
  sel.value=id
  renderQuestions()
  dialog.showModal();dialog.scrollTop=0
 }
 document.querySelectorAll('[data-service]').forEach((a,i)=>a.dataset.cotiza=['auto','juego','calculo','mejora','venta'][i])
 for(const [selector,id] of Object.entries({'.mast .btn':'general','#cotizar':'web','#quote':'web','#junta .btn':'asesoria'})){
  const link=document.querySelector(selector)
  if(link)link.dataset.cotiza=id
 }
 float.dataset.cotiza=demo?'web':'general'
 document.addEventListener('click',e=>{
  const a=e.target.closest('[data-cotiza],#body a.cta')
  if(!a)return
  e.preventDefault()
  a.closest('dialog')?.close()
  openQuote(a.dataset.cotiza||'web')
 })
})()



