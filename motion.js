// One preference for the entire site. Never start motion against an OS preference.
(() => {
  const root = document.documentElement
  const control = document.querySelector('.motion')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let paused = false
  try { paused = localStorage.getItem('pause-motion') === 'yes' } catch {}
  const canvas = document.querySelector('canvas')
  let visible = true, frame = 0, last = 0, clock = 0
  function draw(now) {
    if (now - last >= 50) {
      clock += Math.min(80, now-last)
      last = now
      window.drawScene(clock / 1000)
    }
    frame = requestAnimationFrame(draw)
  }
  function sync() {
    const stopped = paused || reduce.matches
    root.classList.toggle('still',stopped)
    control.hidden = reduce.matches
    control.title = stopped ? '애니메이션 재생' : '애니메이션 일시 정지'
    control.setAttribute('aria-label',control.title)
    control.querySelector('path').setAttribute('d', stopped ? 'M6 4v16l13-8z' : 'M6 4h4v16H6zm8 0h4v16h-4z')
    cancelAnimationFrame(frame)
    if (window.drawScene && !stopped && visible && !document.hidden) frame = requestAnimationFrame(draw)
  }
  control.onclick = () => {
    paused = !paused
    try { localStorage.setItem('pause-motion',paused?'yes':'no') } catch {}
    sync()
  }
  reduce.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  if (canvas) new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(canvas)
  sync()
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrive')
      reveal.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.grid article,.skills li,.bio section').forEach(el=>reveal.observe(el))
})()
