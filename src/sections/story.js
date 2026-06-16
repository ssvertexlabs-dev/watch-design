import { fadeInLeft, fadeInRight, counterUp } from '../animations/scroll.js'

// Heritage / Story — split layout, scroll-revealed, with counting stats.
export function initStory() {
  const host = document.querySelector('#heritage')
  if (!host) return

  host.classList.add('story')
  host.innerHTML = `
    <div class="container story__inner">
      <div class="story__media">
        <img src="/images/watch-2.jpg" alt="A Maison Hêver watchmaker at the bench" loading="lazy" />
      </div>

      <div class="story__text">
        <p class="eyebrow">Our Heritage</p>
        <h2 class="story__title display">Seven Decades<br>of Precision</h2>
        <p class="story__body">
          Founded in a small Geneva atelier in 1947, Maison Hêver has spent
          three generations refining a single conviction: that a timepiece
          should be measured not in years, but in lifetimes. Every movement
          we produce is conceived, regulated, and finished entirely by hand.
        </p>
        <p class="story__body">
          Our Swiss-made calibres are assembled in-house from raw brass and
          steel, then tested across five positions before they earn the
          Hêver seal. It is slow, deliberate work — and it is the only way
          we have ever known.
        </p>

        <div class="story__stats">
          <div class="stat">
            <span class="stat__num mono" data-count="70" data-suffix="+">0</span>
            <span class="stat__label">Years of mastery</span>
          </div>
          <div class="stat">
            <span class="stat__num mono" data-count="12">0</span>
            <span class="stat__label">Master watchmakers</span>
          </div>
          <div class="stat">
            <span class="stat__num mono" data-count="100" data-suffix="%">0</span>
            <span class="stat__label">Hand-assembled</span>
          </div>
        </div>
      </div>
    </div>
  `

  const media = host.querySelector('.story__media')
  const textChildren = host.querySelectorAll('.story__text > *')
  const counters = host.querySelectorAll('[data-count]')

  // Image slides in from the left; text staggers in from the right.
  fadeInLeft(media)
  fadeInRight(textChildren)

  // Stats count up when they enter the viewport.
  counters.forEach((el) =>
    counterUp(el, Number(el.dataset.count), { suffix: el.dataset.suffix || '' })
  )
}
