import { gsap, ScrollTrigger } from '../animations/scroll.js'

const watches = [
  { id: 1, name: 'Chronos I', series: 'Origin Series', price: '₹8,50,000', image: '/images/watch-1.jpg' },
  { id: 2, name: 'Meridian', series: 'Prestige Series', price: '₹12,00,000', image: '/images/watch-2.jpg' },
  { id: 3, name: 'Aevum', series: 'Limited Edition', price: '₹24,00,000', image: '/images/watch-3.jpg' },
  { id: 4, name: 'Solstice', series: 'Field Series', price: '₹9,75,000', image: '/images/watch-4.jpg' },
]

// Collection grid. Injects markup, then reveals cards on scroll with GSAP.
export function initCollection() {
  const host = document.querySelector('#collection')
  if (!host) return

  host.classList.add('collection')
  host.innerHTML = `
    <div class="container">
      <header class="collection__head">
        <p class="eyebrow">The Collection</p>
        <h2 class="collection__title display">Masterpieces of Time</h2>
      </header>

      <div class="collection__grid">
        ${watches
          .map(
            (w) => `
          <article class="card watch-card magnetic">
            <div class="card__media">
              <img src="${w.image}" alt="${w.name} — ${w.series}" loading="lazy" />
              <div class="card__overlay">
                <p class="card__series">${w.series}</p>
                <h3 class="card__name display">${w.name}</h3>
                <p class="card__price mono">From ${w.price}</p>
                <a href="#enquire" class="card__link" data-cursor-target>Explore →</a>
              </div>
            </div>
          </article>`
          )
          .join('')}
      </div>
    </div>
  `

  // Hover (zoom + overlay) is handled purely in CSS for jank-free transitions.

  /* ---- Scroll-triggered staggered entrance ---- */
  const cards = host.querySelectorAll('.card')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduce) {
    gsap.set(cards, { opacity: 1, y: 0 })
    return
  }

  gsap.set(cards, { opacity: 0, y: 40 })
  gsap.to(cards, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: host,
      start: 'top 75%',
    },
  })

  // Recalculate positions once images have loaded (heights shift the page).
  host.querySelectorAll('img').forEach((img) => {
    if (!img.complete) img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
  })
}
