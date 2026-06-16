import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Re-export the registered instances so sections can build their own
// scroll-driven animations without re-registering the plugin.
export { gsap, ScrollTrigger }

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ============================================================
   1. fadeUpStagger — opacity 0→1, y 40→0, staggered
   ============================================================ */
export function fadeUpStagger(elements, options = {}) {
  const els = gsap.utils.toArray(elements)
  if (!els.length || prefersReduced()) return
  const { y = 40, stagger = 0.12, duration = 0.9, start = 'top 80%' } = options
  return gsap.from(els, {
    opacity: 0,
    y,
    duration,
    ease: 'power3.out',
    stagger,
    scrollTrigger: { trigger: els[0], start },
  })
}

/* ============================================================
   2. fadeInLeft — opacity 0→1, x -60→0
   (accepts a single element or a list; staggers if multiple)
   ============================================================ */
export function fadeInLeft(element, options = {}) {
  const els = gsap.utils.toArray(element)
  if (!els.length || prefersReduced()) return
  const { distance = 60, duration = 1, start = 'top 80%' } = options
  return gsap.from(els, {
    opacity: 0,
    x: -distance,
    duration,
    ease: 'power3.out',
    stagger: els.length > 1 ? 0.12 : 0,
    scrollTrigger: { trigger: els[0], start },
  })
}

/* ============================================================
   3. fadeInRight — opacity 0→1, x 60→0
   (accepts a single element or a list; staggers if multiple)
   ============================================================ */
export function fadeInRight(element, options = {}) {
  const els = gsap.utils.toArray(element)
  if (!els.length || prefersReduced()) return
  const { distance = 60, duration = 1, start = 'top 80%' } = options
  return gsap.from(els, {
    opacity: 0,
    x: distance,
    duration,
    ease: 'power3.out',
    stagger: els.length > 1 ? 0.12 : 0,
    scrollTrigger: { trigger: els[0], start },
  })
}

/* ============================================================
   4. counterUp — animate a number 0→target when in view
   options: { suffix, prefix, decimals, duration }
   ============================================================ */
export function counterUp(element, target, options = {}) {
  if (!element) return
  const { suffix = '', prefix = '', decimals = 0, duration = 2 } = options

  const render = (value) => {
    element.textContent = prefix + value.toFixed(decimals) + suffix
  }

  if (prefersReduced()) {
    render(target)
    return
  }

  const proxy = { value: 0 }
  render(0)
  return gsap.to(proxy, {
    value: target,
    duration,
    ease: 'power2.out',
    scrollTrigger: { trigger: element, start: 'top 85%' },
    onUpdate: () => render(proxy.value),
  })
}

/* ============================================================
   5. revealSection — clip from bottom as the section enters
   ============================================================ */
export function revealSection(section) {
  if (!section || prefersReduced()) return
  return gsap.fromTo(
    section,
    { clipPath: 'inset(100% 0 0 0)' },
    {
      clipPath: 'inset(0% 0 0 0)',
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 85%' },
    }
  )
}

/* ============================================================
   6. initScrollAnimations — the global wiring
   - syncs ScrollTrigger to Lenis (pass the lenis instance)
   - hero image parallax (~0.4× scroll speed)
   - generic [data-reveal] fades for anything not owned by a section
   - refreshes ScrollTrigger once content/images have loaded
   ============================================================ */
export default function initScrollAnimations() {
  // Lenis ↔ ScrollTrigger sync is wired in animations/lenis.js (single rAF loop).
  if (!prefersReduced()) {
    // Hero parallax — the media wrapper drifts up slower than the scroll.
    const heroMedia = document.querySelector('.hero__media')
    if (heroMedia) {
      gsap.to(heroMedia, {
        yPercent: -33,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    // Generic reveals for elements that opt in but aren't section-owned.
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    })
  }

  // Positions shift as fonts and images load — recompute triggers.
  ScrollTrigger.refresh()
  window.addEventListener('load', () => ScrollTrigger.refresh())
  document.querySelectorAll('img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
    }
  })
}
