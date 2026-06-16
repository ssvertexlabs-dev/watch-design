import gsap from 'gsap'

// Hero — full-viewport, cinematic. Entrance choreographed with GSAP.
export function initHero() {
  const host = document.querySelector('#hero')
  if (!host) return

  host.classList.add('hero')
  host.innerHTML = `
    <div class="hero__media">
      <img
        class="hero__media-fill"
        src="/images/hero-watch.jpg"
        alt="Maison Hêver signature timepiece"
      />
      <video
        class="hero__media-fill hero__video"
        poster="/images/hero-watch.jpg"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </div>
    <div class="hero__overlay"></div>
    <div class="hero__content">
      <p class="eyebrow hero__eyebrow">Est. 1947 · Geneva</p>
      <h1 class="hero__title display">Maison&nbsp;Hêver</h1>
      <p class="hero__tagline">Precision. Heritage. Time.</p>
    </div>
    <div class="hero__scroll-indicator" aria-hidden="true">
      <div class="hero__scroll-line"></div>
    </div>
  `

  const video = host.querySelector('.hero__video')
  const eyebrow = host.querySelector('.hero__eyebrow')
  const title = host.querySelector('.hero__title')
  const tagline = host.querySelector('.hero__tagline')
  const scrollLine = host.querySelector('.hero__scroll-line')

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // If the video can't be loaded (missing file, decode error), drop it so the
  // image fallback beneath stays visible.
  video.addEventListener('error', () => video.remove(), { once: true })

  if (reduce) {
    // No motion: hold the still image, never play the loop.
    video.removeAttribute('autoplay')
    video.pause()
    video.remove()
    gsap.set([eyebrow, title, tagline], { opacity: 1, y: 0 })
    return
  }

  // Autoplay reliability: browsers only allow muted autoplay, and they check the
  // muted *property* (not just the attribute). The first play() often fires
  // before the first frame is decoded and silently fails, leaving the video
  // frozen — so retry on the load events too.
  video.muted = true
  video.defaultMuted = true
  const tryPlay = () => {
    const p = video.play()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }
  tryPlay()
  video.addEventListener('loadeddata', tryPlay, { once: true })
  video.addEventListener('canplay', tryPlay, { once: true })
  // If the tab was backgrounded during load, resume when it returns.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && video.paused) tryPlay()
  })
  // Last resort: if the browser blocked muted autoplay, start on the first
  // user interaction of any kind. Each listener self-removes after one fire.
  ;['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll'].forEach((evt) =>
    window.addEventListener(evt, tryPlay, { once: true, passive: true })
  )

  // Initial state: hidden + nudged down.
  gsap.set([eyebrow, title, tagline], { opacity: 0, y: 30 })

  // Push-in applies to the poster image ONLY — never the playing <video>.
  // Animating a transform on a decoding video forces the compositor to
  // re-rasterize every frame, which stutters playback. The video has its
  // own motion, so it stays transform-static for buttery-smooth playback.
  const poster = host.querySelector('img.hero__media-fill')
  if (poster) {
    gsap.fromTo(poster, { scale: 1.05 }, { scale: 1, duration: 5, ease: 'power2.out' })
  }

  // Staggered entrance: eyebrow 0.3s, title 0.5s, tagline 0.7s.
  const tl = gsap.timeline({ defaults: { duration: 1.1, ease: 'power3.out' } })
  tl.to(eyebrow, { opacity: 1, y: 0 }, 0.3)
    .to(title, { opacity: 1, y: 0 }, 0.5)
    .to(tagline, { opacity: 1, y: 0 }, 0.7)

  // Scroll indicator: a thin line sweeping downward, looping forever.
  gsap
    .timeline({ repeat: -1, delay: 1.4 })
    .fromTo(
      scrollLine,
      { scaleY: 0, transformOrigin: 'top center' },
      { scaleY: 1, duration: 1, ease: 'power1.inOut' }
    )
    .to(scrollLine, {
      scaleY: 0,
      transformOrigin: 'bottom center',
      duration: 1,
      ease: 'power1.inOut',
    })
}
