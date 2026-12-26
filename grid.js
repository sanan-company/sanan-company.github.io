function enhance(hero) {
  const photos = ['concept-feeder-field.webp','solar.jpg','concept-feeder.webp']
  const stage = document.createElement('div')
  stage.className = 'panorama'
  stage.innerHTML = `
    <div class="frames" aria-hidden="true"></div>
    <div class="actions"></div>
    <div class="viewer">
      <span aria-live="polite" aria-atomic="true"></span>
      <button aria-label="Previous photograph"></button>
      <button aria-label="Next photograph"></button>
    </div>`
  const frames = stage.querySelector('.frames')
  const actions = stage.querySelector('.actions')
  const viewer = stage.querySelector('.viewer')
  let current = 0
  function show(index) {
    current = (index + photos.length) % photos.length
    const image = new Image()
    image.alt = ''
    image.src = photos[current]
    frames.replaceChildren(image)
    viewer.style.setProperty("--position", ((current + 1) / photos.length * 100) + "%")
    viewer.firstElementChild.innerHTML = `0${current+1} <i></i> 03`
  }
  viewer.querySelectorAll('button').forEach((button,i) => {
    button.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>'
    button.onclick = () => show(current + (i ? 1 : -1))
  })
  for (const selector of ['.photo-copy a','.hero-bottom a']) {
    actions.append(hero.querySelector(selector).cloneNode(true))
  }
  hero.prepend(stage)
  stage.prepend(hero.querySelector('.hero-top'),hero.querySelector('.hero-heading'))
  show(0)
  const menu = document.querySelector('.menu-toggle')
  document.addEventListener('keydown', event => {
    if(event.key === 'Escape' && document.querySelector('header nav.open')) {
      menu.click()
      menu.focus()
    }
  })
}
const observer = new MutationObserver(init)
function init(){
  const hero = document.querySelector('.hero')
  if (!hero?.querySelector('.hero-bottom a')) return
  observer.disconnect()
  enhance(hero)
}
observer.observe(document.body,{childList:true,subtree:true})
init()
