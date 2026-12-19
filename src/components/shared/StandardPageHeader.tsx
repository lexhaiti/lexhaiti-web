'use client'

import { Breadcrumb, type BreadcrumbItem } from '@/components/shared/Breadcrumb'

interface StandardPageHeaderProps {
  /**
   * ReactNode, not string: /lois prefixes the active search term with a
   * magnifier, and that was the only reason it kept its own copy of
   * this header rather than using this one.
   */
  title: React.ReactNode
  subtitle?: React.ReactNode
  /**
   * Optional line above the h1. The Moniteur's masthead carries its
   * wordmark there, and that wordmark is the one reason that page kept
   * a header of its own. Rendering it outside the h1 keeps the
   * heading's accessible name to the issue number alone. Every other
   * page leaves this unset, which is why it is a prop and not a change
   * to the component.
   */
  eyebrow?: React.ReactNode
  /**
   * Optional breadcrumb path. When provided, rendered above the h1 in the
   * dark variant. The last item should be the current page (no href).
   */
  breadcrumbs?: BreadcrumbItem[]
  /**
   * Holds the title and subtitle to a measure instead of letting them
   * run the container's full width. Full width is the default since
   * 19.12.2026, at the owner's word — "make sure that the description
   * is full width" — after she was shown what it costs: at 1600px the
   * subtitle becomes a single line of about 155 characters. She chose
   * it anyway, so the prop stayed, inverted, for any page that later
   * wants the measure back. No page passes it today.
   */
  fullWidth?: boolean
  children?: React.ReactNode
}

// Note on the dropped `icon` prop: it was accepted but never rendered.
// The dead prop also broke RSC ↔ Client serialization (LucideIcon
// components can't cross the server/client boundary as plain values),
// so server-component pages — /thematiques, /legal, /privacy,
// /a-propos, /contact — would crash at hydration. Removing the prop
// fixes both the dead code AND the cross-boundary error.

// The engraved plate that used to sit in this header's right margin is
// gone, and with it the MARGIN_MASK that held it clear of the type. It
// read as a texture rather than as an image — on every sub-page at
// once, which is where a watermark stops being a signature and becomes
// a pattern. The band is flat Ground now. The hero still carries the
// engraving, where it is large enough to be the photograph it is.

export function StandardPageHeader({
  title,
  subtitle,
  breadcrumbs,
  eyebrow,
  fullWidth = true,
  children,
}: StandardPageHeaderProps) {
  return (
    <div className="relative bg-header text-white overflow-hidden border-b border-white/5 dark:border-slate-800 [--ring:0_0%_100%]">
      {/* Flat Ground. The engraved plate that used to sit in the right
          margin, and the gradient that feathered its bottom edge, are
          both gone — see the note above the component. A page header is
          a label for the page under it, and it does that better with
          nothing behind the type. */}

      {/* Spacer reserving the fixed menu nav's height (h-20). Decoupling
          this from the inner padding lets us use balanced py-* values
          below so the breadcrumb and the last element each sit the same
          visual distance from the dark band's edges. */}
      <div aria-hidden className="h-20" />
      <div className="relative z-10 container py-12 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb className="mb-6" items={breadcrumbs} />
        )}

        {eyebrow && (
          <div className="animate-in fade-in duration-500 mb-6">{eyebrow}</div>
        )}

        {/* Full width. The old measure (max-w-4xl, 896px) never bit:
            the longest title in the house is 44 characters, every other
            one at most 31, so none of them reached it. Lifting it is
            therefore invisible today and only matters if a long title
            ever appears — which should be shortened, not re-capped. */}
        <h1
          className={`animate-in fade-in slide-in-from-top-3 duration-500 delay-100 fill-mode-both ${fullWidth ? '' : 'max-w-4xl'} text-balance text-4xl lg:text-6xl font-black mb-6 leading-tight tracking-tight`}
        >
          {title}
        </h1>

        {/* The subtitle runs full width too. This one is visible: on
            Soutenir, Thematiques, Glossaire, Comprendre and FAQ it drops
            a line, and at 1600px the remaining line runs to about 155
            characters — long for comfortable reading. The owner was
            shown the measurement and asked for full width regardless. */}
        {subtitle && (
          <p
            className={`animate-in fade-in duration-500 delay-200 fill-mode-both ${fullWidth ? '' : 'max-w-3xl'} text-slate-300 text-lg lg:text-xl leading-relaxed`}
          >
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </div>
  )
}
