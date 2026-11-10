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
   * Optional breadcrumb path. When provided, rendered above the h1 in the
   * dark variant. The last item should be the current page (no href).
   */
  breadcrumbs?: BreadcrumbItem[]
  children?: React.ReactNode
}

// Note on the dropped `icon` prop: it was accepted but never rendered.
// The dead prop also broke RSC ↔ Client serialization (LucideIcon
// components can't cross the server/client boundary as plain values),
// so server-component pages — /thematiques, /legal, /privacy,
// /a-propos, /contact — would crash at hydration. Removing the prop
// fixes both the dead code AND the cross-boundary error.

// Keeps the engraved plate out of the band the type occupies: fully
// transparent to 64%, then ramping in across the right margin.
// Authored once here so the mask and its -webkit- twin cannot drift
// apart.
//
// The stops are viewport-relative while the text is container-relative,
// so the two only stay clear of each other because the headline and
// subtitle below are held to a measure. At 2560 the container ends at
// 77% and a full-width h1 would have run straight into the plate.
const MARGIN_MASK =
  'linear-gradient(to right, transparent 0%, transparent 64%, rgba(0,0,0,0.5) 82%, rgba(0,0,0,1) 100%)'

export function StandardPageHeader({
  title,
  subtitle,
  breadcrumbs,
  children,
}: StandardPageHeaderProps) {
  return (
    <div className="relative bg-header text-white overflow-hidden border-b border-white/5 dark:border-slate-800 [--ring:0_0%_100%]">
      {/* The same engraved plate the landing hero carries, inverted for
          a Ground surface. What stood here before — two 500px
          `blur-[120px]` colour discs and a 32px rule grid — was
          decoration with no source in the design: the grid belongs to no
          part of the brand, and the discs put soft Electric and Drapo
          Red glows behind text that needs a flat field. The engraving is
          the one image LexHaïti already owns, so the page headers now
          read as the hero's darker sibling.

          The plate is masked away from the left half rather than merely
          dimmed. A flat 12% wash across the whole band measured fine
          against Ground but put the engraving's lightest passages
          directly behind the h1, and white-on-engraving is white on
          nothing. Text keeps an untextured field; the plate reads as a
          watermark in the margin the type never reaches. Below md the
          copy runs the full width, so it is dropped entirely. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden select-none overflow-hidden md:block"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.16]"
          style={{
            backgroundImage: 'url(/hero-bg.webp)',
            maskImage: MARGIN_MASK,
            WebkitMaskImage: MARGIN_MASK,
          }}
        />
        {/* Feathers the plate into the Ground field at the bottom so it
            has no visible crop edge against the page below. */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-header to-transparent" />
      </div>

      {/* Spacer reserving the fixed menu nav's height (h-20). Decoupling
          this from the inner padding lets us use balanced py-* values
          below so the breadcrumb and the last element each sit the same
          visual distance from the dark band's edges. */}
      <div aria-hidden className="h-20" />
      <div className="relative z-10 container py-12 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb className="mb-6" items={breadcrumbs} />
        )}

        {/* Held to a measure: a 60px headline running the full 1400px
            container is unreadable as a line and would also collide with
            the plate at wide viewports. */}
        <h1 className="animate-in fade-in slide-in-from-top-3 duration-500 delay-100 fill-mode-both max-w-4xl text-4xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="animate-in fade-in duration-500 delay-200 fill-mode-both max-w-3xl text-slate-300 text-lg lg:text-xl leading-relaxed">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </div>
  )
}
