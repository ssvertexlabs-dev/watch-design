import { gsap, ScrollTrigger } from '../animations/scroll.js'

const steps = [
  {
    n: '01',
    title: 'Movement',
    body: 'Over 250 individual components, hand-assembled by a single watchmaker across three uninterrupted days.',
    img: '/images/watch-1.jpg',
  },
  {
    n: '02',
    title: 'Case',
    body: 'Aerospace-grade titanium, CNC-machined to a tolerance of 0.01mm and finished entirely by hand.',
    img: '/images/watch-2.jpg',
  },
  {
    n: '03',
    title: 'Dial',
    body: 'Lacquered in seventeen successive layers, each one dried and inspected before the next is applied.',
    img: '/images/watch-3.jpg',
  },
  {
    n: '04',
    title: 'Testing',
    body: '192 hours of water, pressure, and timing trials — every piece must earn its release.',
    img: '/images/watch-4.jpg',
  },
]

// Craftsmanship — a sticky-left, scrolling-right experience driven by a
// scrubbed ScrollTrigger. The left visual crossfades per step.
export function initCraftsmanship() {
  const host = document.querySelector('#craftsmanship')
  if (!host) return

  host.classList.add('craft')
  host.innerHTML = `
    <div class="craft__sticky">
      <div class="craft__visual">
        ${steps
          .map(
            (s, i) =>
              `<img class="craft__img${i === 0 ? ' is-active' : ''}" src="${s.img}" alt="${s.title} detail" loading="lazy" />`
          )
          .join('')}
      </div>
      <div class="craft__hud">
        <span class="craft__num mono">01</span>
        <div class="craft__progress"><span class="craft__progress-fill"></span></div>
      </div>
    </div>

    <div class="craft__panels">
      ${steps
        .map(
          (s) => `
        <article class="craft__panel">
          <img class="craft__panel-img" src="${s.img}" alt="${s.title} detail" loading="lazy" />
          <span class="craft__panel-num mono">${s.n}</span>
          <h3 class="craft__panel-title display">${s.title}</h3>
          <p class="craft__panel-body">${s.body}</p>
        </article>`
        )
        .join('')}
    </div>
  `

  const imgs = host.querySelectorAll('.craft__img')
  const numEl = host.querySelector('.craft__num')
  const fill = host.querySelector('.craft__progress-fill')
  const panels = host.querySelectorAll('.craft__panel')

  const setStep = (step) => {
    imgs.forEach((im, i) => im.classList.toggle('is-active', i === step))
    panels.forEach((p, i) => p.classList.toggle('is-active', i === step))
    numEl.textContent = String(step + 1).padStart(2, '0')
  }
  setStep(0)

  // Only run the pinned scrub on viewports wide enough for the split layout.
  const mm = gsap.matchMedia()
  mm.add('(min-width: 641px)', () => {
    let current = -1
    const st = ScrollTrigger.create({
      trigger: host,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress
        fill.style.transform = `scaleY(${p})`
        const step = Math.min(steps.length - 1, Math.floor(p * steps.length))
        if (step !== current) {
          current = step
          setStep(step)
        }
      },
    })
    return () => st.kill()
  })
}
