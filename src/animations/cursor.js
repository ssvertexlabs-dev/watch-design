// Custom magnetic cursor — pure JS + CSS, no libraries.
const MAGNETIC_STRENGTH = 0.3
const RING_LERP = 0.12

export function initCursor() {
  const isTouch =
    window.matchMedia('(hover: none)').matches || 'ontouchstart' in window
  if (isTouch) return

  const dot = document.getElementById('cursor-dot')
  const ring = document.getElementById('cursor-ring')
  if (!dot || !ring) return

  let mouseX = window.innerWidth / 2
  let mouseY = window.innerHeight / 2
  let ringX = mouseX
  let ringY = mouseY
  let dotScale = 1

  let lastDotScale = 1
  let dotDirty = true

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dotDirty = true
    },
    { passive: true }
  )

  // Click feedback — dot dips to 0.8 while pressed.
  window.addEventListener('mousedown', () => (dotScale = 0.8))
  window.addEventListener('mouseup', () => (dotScale = 1))

  // Dot follows exactly; ring follows with lerp lag. To avoid compositing the
  // cursor layers on top of the hero video every idle frame, only write to the
  // DOM when something actually changed.
  const render = () => {
    const dx = mouseX - ringX
    const dy = mouseY - ringY
    const ringMoving = Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1

    if (dotDirty || dotScale !== lastDotScale) {
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(${dotScale})`
      lastDotScale = dotScale
      dotDirty = false
    }
    if (ringMoving) {
      ringX += dx * RING_LERP
      ringY += dy * RING_LERP
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`
    }
    requestAnimationFrame(render)
  }
  requestAnimationFrame(render)

  // Watch cards: expand ring + reveal "Explore".
  document.querySelectorAll('.watch-card').forEach((card) => {
    card.addEventListener('mouseenter', () => ring.classList.add('is-card'))
    card.addEventListener('mouseleave', () => ring.classList.remove('is-card'))
  })

  // Links & buttons: fill ring with accent.
  document.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-link'))
    el.addEventListener('mouseleave', () => ring.classList.remove('is-link'))
  })

  // Magnetic pull on tagged elements.
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect()
      const relX = e.clientX - (r.left + r.width / 2)
      const relY = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${relX * MAGNETIC_STRENGTH}px, ${relY * MAGNETIC_STRENGTH}px)`
    })
    el.addEventListener('mouseleave', () => {
      el.style.transform = ''
    })
  })
}
