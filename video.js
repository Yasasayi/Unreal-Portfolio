const dialog=document.querySelector('dialog'), player=dialog.querySelector('.player')
for(const link of document.querySelectorAll('.cover')){
 link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||!dialog.showModal)return
 e.preventDefault()
 const title=link.closest('article').querySelector('h2,h3').textContent
 dialog.querySelector('strong').textContent=title
 dialog.querySelector('a').href=link.href
 const frame=document.createElement('iframe')
 frame.title=title+' 시연 영상'
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://www.youtube-nocookie.com/embed/'+link.pathname.slice(1)+'?autoplay=1&rel=0'
 player.replaceChildren(frame)
 dialog.showModal()
 }
}
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()}
dialog.onclose=()=>player.replaceChildren()

// Keep the project menu in sync when visitors scroll between games.
const menu = document.querySelector('.jump')
if (menu) {
  const links = [...menu.querySelectorAll('a')]
  const cases = links.map(link => document.querySelector(link.hash))
  function updateMenu() {
    const current = cases.filter(item => item.getBoundingClientRect().top <= innerHeight * .35).length - 1
    links.forEach((link,index) => {
      if (index === Math.max(0,current)) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    })
  }
  addEventListener('scroll',updateMenu,{passive:true})
  addEventListener('resize',updateMenu)
  updateMenu()
}
