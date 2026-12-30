(() => {
 const root=document.querySelector('.showcase'),deck=root.querySelector('.deck')
 const cards=[...deck.children], [prev,next,toggle]=root.querySelectorAll('.show-nav button')
 let current=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches, timer, start
 function update(step=0){
   current=(current+step+cards.length)%cards.length
   cards.forEach((card,i)=>{
     const offset=(i-current+cards.length+1)%cards.length-1
     if(offset<=1) card.dataset.pos=offset
     else delete card.dataset.pos
     card.inert=offset>1
   })
   root.querySelector('span').textContent=cards[current].querySelector('img').alt
   toggle.textContent=paused?'▶':'Ⅱ'
   toggle.setAttribute('aria-label',paused?'Reproducir carrusel':'Pausar carrusel')
   clearInterval(timer)
   if(!paused)timer=setInterval(()=>{
     if(!document.hidden && !document.querySelector('dialog[open]') && deck.getBoundingClientRect().bottom>0 && !deck.matches(':focus-within'))update(1)
   },4100)
 }
 prev.onclick=()=>update(-1)
 next.onclick=()=>update(1)
 toggle.onclick=()=>{paused=!paused;update()}
 deck.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 deck.addEventListener('touchend',e=>{
   if(!start)return
   const end=e.changedTouches[0],dx=end.clientX-start.clientX
   if(Math.abs(dx)>Math.max(42,Math.abs(end.clientY-start.clientY))){
     if(e.cancelable)e.preventDefault()
     update(dx<0?1:-1)
   }
   start=null
 },{passive:false})
 update()
})()
