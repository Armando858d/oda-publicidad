;(()=>{
 const root=document.documentElement,media=matchMedia('(prefers-color-scheme:dark)')
 let choice
 try{choice=localStorage.getItem('oda-publicidad-theme')}catch{}
 function apply(){
  const dark=choice?choice==='dark':media.matches
  root.dataset.theme=dark?'dark':'light'
  const meta=document.querySelector('meta[name="theme-color"]')
  if(meta)meta.content=dark?'#12111c':'#ffffff'
  const button=document.querySelector('.theme')
  if(!button)return
  button.title=dark?'Activar modo claro':'Activar modo oscuro'
  button.setAttribute('aria-label',button.title)
 }
 apply()
 media.addEventListener('change',apply)
 document.addEventListener('DOMContentLoaded',()=>{
  apply()
  document.querySelector('.theme').onclick=()=>{
   choice=root.dataset.theme==='dark'?'light':'dark'
   try{localStorage.setItem('oda-publicidad-theme',choice)}catch{}
   apply()
  }
 })
})()
