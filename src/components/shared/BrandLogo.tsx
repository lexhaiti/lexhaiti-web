'use client'

import Link from 'next/link'
import { useT } from '@/i18n/useT'
import { smoothScrollToTop } from '@/lib/scroll-to-top'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  href?: string

  /** Wrapper text styles (header: text-foreground, footer: text-white, ...) */
  titleClassName?: string
  taglineClassName?: string

  /**
   * Classes applied to the logo image itself — size, rounding, shadow,
   * etc. Default is a 40×40 contained box, matching the previous
   * gradient-card icon size. Pass a different size (``w-12 h-12``) or
   * drop the rounded background if the parent surface already provides
   * contrast.
   */
  iconWrapperClassName?: string

  /**
   * @deprecated kept for backward compat with old call-sites that pass
   * a Lucide-icon classname. The new logo is a self-contained emblem;
   * style the surrounding box via ``iconWrapperClassName`` instead.
   */
  iconClassName?: string

  /** show tagline (you might want hidden on mobile in header etc.) */
  showTagline?: boolean

  /** optional override if you want different tagline key */
  taglineKey?: string

  /**
   * Fired when the logo is followed, before the scroll-to-top below.
   * The mobile drawer needs it: its header carries this logo, and a
   * Link alone left the drawer open over the page it had just
   * navigated to.
   */
  onClick?: () => void
}

export default function BrandLogo({
  href = '/',
  titleClassName = 'text-foreground',
  taglineClassName = 'text-muted-foreground',
  iconWrapperClassName,
  showTagline = true,
  taglineKey = 'nav.logoTagline',
  onClick,
}: BrandLogoProps) {
  const { t } = useT()

  // The brand mark takes you home, and home means the top of it.
  //
  // Unconditionally, and that is deliberate. Two separate cases need
  // it and only one of them is obvious:
  //
  //   * Already on `/`. Tapping the logo is a navigation to the route
  //     you are on, so nothing happens at all — no navigation, no
  //     scroll — and a reader far down the page taps the mark and
  //     watches the page ignore them.
  //
  //   * On another route. This SHOULD be Next's job: the App Router
  //     scrolls to the top when it pushes a new route. It is not
  //     happening in this app. Measured at 375px: from /a-propos at
  //     y=1200, the logo lands on / still at y=1200, and an ordinary
  //     footer link to /moniteur lands at y=1110. Every link in the
  //     app drops the reader half-way down the page they asked for.
  //     The cause looks like `scroll-behavior: smooth` on <html> in
  //     globals.css, which turns the router's own instant scroll into
  //     an animation that the render then interrupts — see the note
  //     in lib/scroll-to-top.ts, which already works around the same
  //     CSS. That is a site-wide fix and a separate decision; this
  //     line fixes the control the owner asked about.
  //
  // `smoothScrollToTop` eases from the current position each frame
  // rather than toward a fixed target, so it survives the navigation
  // and the layout shifts that come with it, and it is the same
  // easing the footer rail and the floating button use — one way of
  // going up, reduced-motion rule included, rather than three.
  const handleClick = () => {
    onClick?.()
    smoothScrollToTop()
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="group flex items-center gap-2 cursor-pointer min-h-[44px] -my-0.5"
      aria-label="LexHaiti"
    >
      {/* Logo strategy: a 192px PNG rasterized once from the 2000×2000
          master (``public/lexhaiti-logo.png``) covers every header /
          footer display size at 3× DPR. We serve WebP first (~22KB,
          all evergreen browsers + Safari 14+) with a PNG fallback
          (~53KB, ancient Safari & Edge). Plain ``<img>`` / ``<source>``
          so next/image's optimiser can't rasterise the asset again —
          on iPhone Retina that round-trip blurred the engraved
          detail. Master SVG + 2000px PNG stay around for share-card
          / print contexts.

          Sizing: 48px up to 1440px, 56px from there. The step was at
          ``sm`` (640px) and made a tablet carry the emblem a desk
          does — measured at 820x1180, the header held a 209px
          lockup, a 48px menu button and 483px of empty bar between
          them, so the logo was the only thing in the row and read as
          oversized. It moved to ``xl`` (1280px) next, which still
          missed the device that prompted this: an iPad Pro in
          landscape is 1366px wide. 1440 is a raw value on purpose —
          no named breakpoint sits between the largest tablet and the
          smallest desk, and inventing one would imply a layout step
          that nothing else here takes. Header / Footer can still
          grow further via ``iconWrapperClassName``. */}
      <picture className="contents">
        <source srcSet="/lexhaiti-logo-192.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/lexhaiti-logo-192.png"
          // Empty on purpose. The emblem sits inside a link whose own
          // text already reads "LexHaïti — Portail juridique", so a
          // filled `alt` made a screen reader announce the name twice
          // in a row. An image that repeats its neighbour's text is
          // decorative by definition.
          alt=""
          loading="eager"
          decoding="async"
          // Pixels, not rem: the emblem is decoration, not type, and
          // the reader who enlarges text is asking for larger words,
          // not a larger badge. In rem it doubled to 96px at 200% and
          // was half the reason the header no longer fitted a 375px
          // phone. Same pixels as the old h-12 / sm:h-14 at the
          // default font size.
          className={cn(
            'h-[48px] w-[48px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.05] min-[1440px]:h-[56px] min-[1440px]:w-[56px]',
            iconWrapperClassName,
          )}
        />
      </picture>

      {/* No `min-w-0` here, and that is a decision, not an omission.
          It was added to let the column shrink at 200% text zoom and
          removed again the same hour: letting it shrink made the
          wordmark overflow its own box by 89px at normal size, which
          the detector caught. A flex child that refuses to go below
          its content is the correct behaviour for a brand lockup —
          the gutter and the emblem are where the zoom headroom comes
          from, and both are now in pixels. */}
      <div className="flex flex-col">
        {/* cn, not a template string — the same reason the tagline
            below gives, and this is the line that got missed. The
            header passes `font-black text-2xl tracking-tighter`
            and the footer `font-black text-2xl tracking-tight`,
            so a raw string left two sizes, two weights and two
            trackings on one element. Order in the attribute decides
            nothing; stylesheet order does, and it was picking the
            base — the wordmark rendered at 20px while both call sites
            asked for 28px. twMerge drops the loser instead. */}
        <span
          className={cn('text-xl font-bold tracking-tight', titleClassName)}
        >
          Lex<span className="text-national-text">Haïti</span>
        </span>

        {showTagline && (
          // cn, not a template string: the mobile drawer passes
          // taglineClassName="hidden" to opt out, and `block` vs `hidden`
          // in a raw string resolves by stylesheet order rather than by
          // intent. tailwind-merge lets the caller's display class win.
          <span className={cn('block text-xs', taglineClassName)}>
            {t(taglineKey)}
          </span>
        )}
      </div>
    </Link>
  )
}
