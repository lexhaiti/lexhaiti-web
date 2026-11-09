'use client'

/**
 * Floating "back to top" button — appears in the bottom-right
 * corner once the user has scrolled past one viewport height,
 * smooth-scrolls back to y=0 on click.
 *
 * It stands down once the footer comes into view: the footer carries
 * its own docked "Retour en haut" control, so a floating button
 * hovering over it would be the same action offered twice, one of them
 * covering the footer's own content. Previously the button was lifted
 * above the footer instead, which left it floating against the page
 * for the whole length of the footer.
 *
 * Mounted globally via SiteShell so every page gets it without
 * per-page wiring. Uses ``passive: true`` on the scroll listener
 * so it doesn't fight against page scroll on iOS.
 */

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useReaderChrome } from '@/components/layout/ReaderChromeContext'
import { smoothScrollToTop } from '@/lib/scroll-to-top'

export function ScrollToTop() {
  const [scrolledFar, setScrolledFar] = useState(false)
  const [footerInView, setFooterInView] = useState(false)
  // On the law-detail reader the button appears as soon as the reader
  // enters the body (in sync with the floating Sommaire toggle).
  // Elsewhere it falls back to the classic "scrolled past one viewport".
  const { stickyActive } = useReaderChrome()
  const visible = (stickyActive || scrolledFar) && !footerInView

  useEffect(() => {
    if (typeof window === 'undefined') return
    // The footer is queried on every pass rather than once: it mounts
    // inside SiteShell and this effect can run before it exists.
    let footerEl: HTMLElement | null = null
    const onScroll = () => {
      setScrolledFar(window.scrollY > window.innerHeight)
      if (!footerEl) footerEl = document.querySelector('footer')
      const top = footerEl?.getBoundingClientRect().top
      setFooterInView(top !== undefined && top < window.innerHeight)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleClick = () => smoothScrollToTop()

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Retour en haut"
      title="Retour en haut"
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed z-40 bottom-6 right-6 sm:bottom-8 sm:right-8',
        'inline-flex items-center justify-center',
        // Square like every other control. The shadow stays: this one
        // floats over arbitrary page content and needs the separation.
        'h-11 w-11 rounded-md',
        'bg-primary dark:bg-slate-800 text-white shadow-lg shadow-primary/30 dark:shadow-black/40',
        'hover:bg-primary/90 dark:hover:bg-slate-700 hover:shadow-primary/40',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2',
        'transition-opacity duration-200',
        visible
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none',
      )}
    >
      <ArrowUp className="w-5 h-5" aria-hidden />
    </button>
  )
}
