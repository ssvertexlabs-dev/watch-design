// Fixed navigation. Pure JS + CSS transitions — no libraries.
export function initNav() {
  const host = document.querySelector('#nav')
  if (!host) return

  host.classList.add('nav')
  host.innerHTML = `
    <div class="container nav__inner">
      <a href="#hero" class="nav__logo display" data-cursor-target>Maison Hêver</a>

      <nav class="nav__links" aria-label="Primary">
        <a href="#collection" class="nav__link magnetic">Collection</a>
        <a href="#heritage" class="nav__link magnetic">Heritage</a>
        <a href="#craftsmanship" class="nav__link magnetic">Craftsmanship</a>
        <a href="#enquire" class="nav__link nav__link--enquire magnetic">Enquire</a>
      </nav>

      <button class="nav__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-overlay">
        <span></span>
        <span></span>
      </button>
    </div>

    <div class="nav__overlay" id="nav-overlay">
      <nav class="nav__overlay-links" aria-label="Mobile">
        <a href="#collection" data-cursor-target>Collection</a>
        <a href="#heritage" data-cursor-target>Heritage</a>
        <a href="#craftsmanship" data-cursor-target>Craftsmanship</a>
        <a href="#enquire" data-cursor-target>Enquire</a>
      </nav>
    </div>
  `

  /* ---- Scroll: background after 100px + hide on down / show on up ---- */
  let lastY = window.scrollY
  let ticking = false

  const update = () => {
    const y = window.scrollY

    host.classList.toggle('nav--scrolled', y > 100)

    // Don't hide while the mobile menu is open.
    if (!host.classList.contains('nav--open')) {
      if (y > lastY && y > 200) {
        host.classList.add('nav--hidden')
      } else {
        host.classList.remove('nav--hidden')
      }
    }

    lastY = y
    ticking = false
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    },
    { passive: true }
  )

  /* ---- Mobile menu toggle ---- */
  const toggle = host.querySelector('.nav__toggle')

  const setMenu = (open) => {
    host.classList.toggle('nav--open', open)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) host.classList.remove('nav--hidden')
  }

  toggle.addEventListener('click', () => {
    setMenu(!host.classList.contains('nav--open'))
  })

  // Close the overlay after navigating.
  host.querySelectorAll('.nav__overlay-links a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false))
  })

  // Esc closes the overlay.
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false)
  })
}
