/**
 * Hero frame switcher shared by Chrono Bee and Vole.
 *
 * Autoplay stops while the pointer or keyboard focus is inside, and while
 * the tab is hidden, so a backgrounded page does not advance the frame.
 */
export function initHeroCarousel(root = document) {
  const carousel = root.querySelector('[data-hero-carousel]')
  if (!carousel) return
  const slides = [...carousel.querySelectorAll('[data-hero-slide]')]
  const dots = [...carousel.querySelectorAll('[data-hero-dot]')]
  if (slides.length < 2) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let index = 0
  let timer = 0
  let paused = false

  function show(n) {
    index = (n + slides.length) % slides.length
    slides.forEach((el, idx) => el.classList.toggle('is-active', idx === index))
    dots.forEach((el, idx) => {
      const on = idx === index
      el.classList.toggle('is-active', on)
      el.setAttribute('aria-selected', on ? 'true' : 'false')
    })
  }

  function stop() {
    clearInterval(timer)
    timer = 0
  }

  function play() {
    if (reduce || paused || document.hidden) return
    stop()
    timer = setInterval(() => show(index + 1), 4000)
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      show(idx)
      play()
    })
  })
  carousel.addEventListener('mouseenter', () => {
    paused = true
    stop()
  })
  carousel.addEventListener('mouseleave', () => {
    paused = false
    play()
  })
  carousel.addEventListener('focusin', () => {
    paused = true
    stop()
  })
  carousel.addEventListener('focusout', (event) => {
    if (carousel.contains(event.relatedTarget)) return
    paused = false
    play()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
    else play()
  })
  play()
}

export function renderHeroCarouselScript() {
  return `((${initHeroCarousel.toString()})(document));`
}
