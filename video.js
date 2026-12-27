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

// Keep shared links and browser history in sync with the selected project.
const menu = document.querySelector('.jump')
if (menu) {
  const tabs = [...menu.querySelectorAll('a')]
  const panels = tabs.map(tab => document.querySelector(tab.hash))
  menu.setAttribute('role','tablist')

  function selectProject() {
    const active = Math.max(0,tabs.findIndex(tab => tab.hash === location.hash))
    if (dialog.open) dialog.close()
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-selected',String(i === active))
      tab.tabIndex = i === active ? 0 : -1
      panels[i].hidden = i !== active
    })
  }

  tabs.forEach((tab,i) => {
    const panel = panels[i]
    tab.id = 'tab-' + panel.id
    tab.setAttribute('role','tab')
    tab.setAttribute('aria-controls',panel.id)
    panel.setAttribute('role','tabpanel')
    panel.setAttribute('aria-labelledby',tab.id)
    tab.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (location.hash !== tab.hash) history.pushState(null,'',tab.hash)
      selectProject()
      if (menu.getBoundingClientRect().top <= 0) panel.scrollIntoView()
    })
    tab.addEventListener('keydown',event => {
      const next = {
        ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length,
        Home:0, End:tabs.length-1, ' ':i
      }[event.key]
      if (next === undefined) return
      event.preventDefault()
      tabs[next].focus({preventScroll:true})
      tabs[next].click()
    })
  })
  document.querySelector('footer a[href="#top"]').addEventListener('click',event => {
    event.preventDefault()
    window.scrollTo(0,0)
    document.querySelector('header a').focus({preventScroll:true})
  })
  window.addEventListener('popstate',selectProject)
  window.addEventListener('hashchange',selectProject)
  selectProject()
}
