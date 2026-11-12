// Server Component — was previously `'use client'` solely for the
// framer-motion entrance animation. Switching to tailwindcss-animate's
// `animate-in` utilities (CSS-only) lets every consumer that uses
// SectionHeading also be a server component without needing a client
// boundary.

import React from 'react'
import { cn } from '@/lib/utils'

type Props = {
  /**
   * Small uppercase label above the title (e.g., "Actualités", "Principes").
   * Hidden when not provided.
   */
  eyebrow?: string
  /** Section heading text — rendered as <h2>. */
  title: string
  /** Optional descriptive paragraph below the amber accent line. */
  subtitle?: string
  /**
   * Large headline under the section mark — the comp's treatment: the mark
   * names the section, the headline states what is in it, in the section's
   * own numbers. Prefer this over `subtitle` where the sentence is the
   * section's claim rather than a caption.
   */
  lead?: string
  /**
   * Optional right-aligned slot — typically a "see all" link or button.
   * Sits on the same row as the heading block on wide screens, wraps below
   * on small ones.
   */
  action?: React.ReactNode
  /** Override the heading's max width (default: max-w-3xl on title only). */
  titleMaxWidth?: string
  /** Extra classes for the outer container. */
  className?: string
}

/**
 * Standard heading block used across home page sections.
 *
 * Visual recipe (canonical for the LexHaïti design system):
 *   eyebrow (uppercase navy/65)
 *   h2 (extrabold navy)
 *   amber accent line (3px × 4rem)
 *   subtitle (slate-600 body)
 *
 * To change spacing, weight, or accent across all sections, edit this file
 * — every consumer follows.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  lead,
  action,
  titleMaxWidth = 'max-w-3xl',
  className,
}: Props) {
  return (
    <div
      className={cn(
        // Column on phones, one row from sm up. `flex-wrap` used to drop
        // the action onto its own line as soon as the heading block got
        // wide — in the comp the "see all" link stays on the heading row,
        // bottom-aligned with the headline.
        'mb-10 lg:mb-12 flex flex-col gap-4',
        'sm:flex-row sm:items-end sm:justify-between sm:gap-8',
        // CSS-only entrance animation; runs on mount, no client JS.
        'animate-in fade-in slide-in-from-bottom-2 duration-500',
        className,
      )}
    >
      <div className="min-w-0 sm:flex-1">
        {/* Section mark — the Drapo-red square followed by a tracked
            uppercase label. This is the "section eyebrow" component from
            the Ayiti Dijital system, used verbatim so section openings
            read the same across both properties. */}
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
        )}
        {/* Section title as the Ayiti Dijital section mark: a Drapo-red
            square followed by the label in tracked uppercase. Sections
            open with a mark rather than a display line, so the content
            underneath is the loudest thing in the band. */}
        <h2
          className={cn(
            'flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.2em] text-foreground',
            eyebrow && 'mt-4',
            titleMaxWidth,
          )}
        >
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 bg-national" />
          {title}
        </h2>
        {lead && (
          <p className="mt-4 text-[1.75rem] font-black leading-[1.3125] tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
            {lead}
          </p>
        )}
        {subtitle && (
          <p className="mt-5 text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 sm:pb-1">{action}</div>}
    </div>
  )
}
