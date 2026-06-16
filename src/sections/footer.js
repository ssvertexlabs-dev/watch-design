// Footer — dark, minimal, three columns + bottom bar.
const instagramIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>`

const xIcon = `
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817-5.97 6.817H1.68l7.73-8.835L1.254 2.25h6.83l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>`

export function mountFooter(root) {
  if (!root) return

  root.classList.add('footer')
  root.innerHTML = `
    <div class="container footer__inner">
      <div class="footer__col footer__brand-col">
        <a href="#hero" class="footer__brand display magnetic">Maison Hêver</a>
        <p class="footer__desc">
          Mechanical timepieces, hand-assembled in Geneva since 1947.
        </p>
      </div>

      <nav class="footer__col footer__nav" aria-label="Footer">
        <a href="#collection" class="magnetic">Collection</a>
        <a href="#heritage" class="magnetic">Heritage</a>
        <a href="#craftsmanship" class="magnetic">Craftsmanship</a>
        <a href="#enquire" class="magnetic">Enquire</a>
      </nav>

      <div class="footer__col footer__social">
        <div class="footer__icons">
          <a href="#" class="magnetic" aria-label="Instagram">${instagramIcon}</a>
          <a href="#" class="magnetic" aria-label="X (Twitter)">${xIcon}</a>
        </div>
        <p class="footer__follow">Follow our story</p>
      </div>
    </div>

    <div class="footer__bottom container">
      <p>© ${new Date().getFullYear()} Maison Hêver. All rights reserved.</p>
      <p>Designed with precision.</p>
    </div>
  `
}
