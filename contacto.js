;(()=>{
 const options={
  general:'Orientación general',plan:'Publicidad mensual · $900 MXN',redes:'Diseño y videos para redes',web:'Página web',cuadro:'Cuadro para mi negocio',figura:'Figura 3D',auto:'Automatización',juego:'Videojuego',calculo:'Herramienta de cálculo',mejora:'Mejoras de software',venta:'Sistema de venta',asesoria:'Asesoría en redes'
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
 function update(){
  const id=sel.value
  const service=id==='general'?'Necesito orientación para mi negocio.':'Me interesa cotizar el servicio de '+options[id]+'.'
  const extra=id==='web'&&demo?' Me gustó el ejemplo de '+document.querySelector('#brand').textContent+'.':''
  send.href=wa+encodeURIComponent('Hola ODA. '+service+extra+(note.value.trim()?'\n'+note.value.trim():''))
  dialog.querySelector('.toArt').hidden=!['cuadro','figura'].includes(id)
  note.placeholder=['cuadro','figura'].includes(id)?'Idea, tamaño y cantidad aproximada':'Cuéntanos tu idea'
 }
 sel.onchange=note.oninput=update
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
 function openQuote(id){
  sel.value=id
  update()
  dialog.showModal()
 }
 document.querySelectorAll('[data-service]').forEach((a,i)=>a.dataset.cotiza=['auto','juego','calculo','mejora','venta'][i])
 for(const [selector,id] of Object.entries({'.mast .btn':'general','.pitch .btn':'plan','#plan .btn':'plan','#cotizar':'web','#quote':'web'})){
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

