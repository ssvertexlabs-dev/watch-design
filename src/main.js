import './style.css'

// Sections
import { initNav } from './sections/nav.js'
import { initHero } from './sections/hero.js'
import { initCollection } from './sections/collection.js'
import { initStory } from './sections/story.js'
import { initCraftsmanship } from './sections/craftsmanship.js'
import { mountFooter } from './sections/footer.js'

// Animations
import { initLenis, getLenis } from './animations/lenis.js'
import initScrollAnimations from './animations/scroll.js'
import { initCursor } from './animations/cursor.js'

// Build the DOM for each section first.
initNav()
initHero()
initCollection()
initStory()
initCraftsmanship()
mountFooter(document.querySelector('[data-footer]'))

// Smooth scroll must be initialised BEFORE the ScrollTrigger wiring.
initLenis()
initScrollAnimations()
initCursor()

// Smooth anchor scrolling through Lenis.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href')
    if (!href || href.length < 2) return
    const target = document.querySelector(href)
    if (!target) return
    e.preventDefault()
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(target, { offset: 0 })
    else target.scrollIntoView({ behavior: 'smooth' })
  })
})

// Minimal preloader — fade out shortly after load.
const preloader = document.getElementById('preloader')
if (preloader) {
  window.setTimeout(() => {
    preloader.classList.add('is-hidden')
    preloader.addEventListener('transitionend', () => preloader.remove(), {
      once: true,
    })
  }, 800)
}
