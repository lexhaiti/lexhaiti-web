/**
 * Smooth-scroll the window back to the top.
 *
 * Extracted from ScrollToTop so the floating button and the footer's
 * docked control share one behaviour — there is no second, subtly
 * different scroll on the page.
 *
 * We drive the scroll ourselves rather than leaning on
 * `behavior: 'smooth'`: the law reader puts `content-visibility: auto`
 * on hundreds of article cards whose real heights replace their
 * estimates as they scroll into view, shifting the layout above the
 * viewport. A browser smooth-scroll animates toward a *fixed* target Y
 * and stalls when that target moves. Easing from the **current**
 * position toward 0 each frame stays smooth no matter how the height
 * shifts — and y=0 is always reachable.
 *
 * `behavior: 'instant'` is essential: plain `'auto'` resolves to the CSS
 * `scroll-behavior` (which is `smooth` on <html>), so each per-frame set
 * would itself animate and the loop would crawl ~1px/frame. `'instant'`
 * forces a true jump. The deadline is a safety net so a misbehaving page
 * can't loop forever.
 */
export function smoothScrollToTop() {
  if (typeof window === 'undefined') return
  if (window.scrollY <= 0) return

  // Respect reduced-motion: jump instantly.
  const reduce = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  )?.matches
  if (reduce) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }

  const deadline = performance.now() + 1200
  const step = () => {
    const cur = window.scrollY
    if (cur <= 2 || performance.now() > deadline) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    window.scrollTo({ top: Math.floor(cur * 0.78), behavior: 'instant' })
    requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
