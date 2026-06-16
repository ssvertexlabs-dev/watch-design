import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let lenis = null

// Initialise Lenis smooth scrolling and bind it to GSAP ScrollTrigger.
// Call once at app start, BEFORE initScrollAnimations().
export function initLenis() {
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
  })

  // Keep ScrollTrigger in sync, and drive Lenis from GSAP's single rAF loop.
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return lenis
}

// Returns the active Lenis instance (e.g. to stop scroll behind a modal).
export function getLenis() {
  return lenis
}
