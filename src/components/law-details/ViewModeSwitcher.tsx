'use client'

/**
 * 3-segment toggle for the law-detail page: Tous / Par chapitre / Un
 * article. Renders only the segments listed in ``available`` — flat
 * legal texts get just Tous + Article, fully-chaptered texts get all
 * three.
 *
 * Visual: a single rounded track with internal segment dividers, sized
 * to match the existing TocSidebar's filter pills. The active segment
 * has a navy fill; inactive ones are slate-on-cream with hover lift.
 * Icons are deliberately quiet glyphs (Layers / BookOpen / FileText)
 * — the labels carry the load.
 */

import { useRef } from 'react'
import { BookOpen, FileText, Layers } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ViewMode } from '@/lib/legal/shape'

interface Props {
  mode: ViewMode
  available: ViewMode[]
  onChange: (next: ViewMode) => void
  /** ``fr`` / ``ht`` — labels translate. */
  lang: 'fr' | 'ht'
  /** Override for the "Par chapitre" segment label, derived from the
   *  law's highest heading level (e.g. "Par titre", "Par livre"). When
   *  omitted, falls back to the generic "Par chapitre". */
  chapitreLabel?: { fr: string; ht: string }
  className?: string
}

const LABELS: Record<ViewMode, { fr: string; ht: string; Icon: typeof Layers }> = {
  tous: { fr: 'Tous', ht: 'Tout', Icon: Layers },
  // ``chapitre`` label is almost always overridden by ``chapitreLabel``
  // (resolved from the law's highest heading level — Titre, Livre,
  // Loi, …). The defaults here only kick in for texts with no headings
  // at all. Stripped of the "Par " preposition to match the
  // single-noun rhythm of "Tous" and "Article".
  chapitre: { fr: 'Chapitre', ht: 'Chapit', Icon: BookOpen },
  article: { fr: 'Article', ht: 'Atik', Icon: FileText },
}

export function ViewModeSwitcher({
  mode,
  available,
  onChange,
  lang,
  chapitreLabel,
  className,
}: Props) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // `role="tab"` promises arrow-key navigation; without it the ARIA
  // pattern lies to anyone using a screen reader. MANUAL activation
  // (arrows move focus, Enter/Space picks) rather than the automatic
  // kind: switching to "Tous" renders every article, and
  // ArticleAccordions.tsx:233 already guards that path as expensive on
  // a 500-article law. Arrowing past it must not trigger it.
  function moveFocus(event: React.KeyboardEvent, index: number) {
    const last = available.length - 1
    let next: number
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return
    event.preventDefault()
    tabRefs.current[next]?.focus()
  }

  if (available.length < 2) return null
  return (
    <div
      role="tablist"
      aria-label={
        lang === 'fr' ? 'Mode de lecture' : 'Mòd lekti'
      }
      className={cn(
        // On mobile the switcher fills the SearchPanel's full-width
        // row (one control per row pattern); on sm+ it goes back to
        // ``inline-flex`` for the desktop right-cluster's natural
        // width.
                // `h-11` below `sm`, `h-9` from there up. 36px of track left
        // each segment 30px tall — above the WCAG 2.2 floor of 24, well
        // under the 44 both Apple and Google ask of a thumb. The desktop
        // track keeps its old height, where a pointer does the work.
        // `backdrop-blur-sm` is gone: the page behind this bar is opaque,
        // so it blurred nothing and bought a compositing layer for it.
        'flex w-full sm:inline-flex sm:w-auto items-center h-11 sm:h-9 rounded-md border border-border bg-white/80 dark:bg-slate-800/80 p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]',
        className,
      )}
    >
      {available.map((m, index) => {
        const { fr, ht, Icon } = LABELS[m]
        // The chapitre segment label follows the law's highest heading
        // level ("Par titre" / "Par livre" / …) when the parent passes
        // an override; otherwise the generic "Par chapitre".
        const segFr = m === 'chapitre' && chapitreLabel ? chapitreLabel.fr : fr
        const segHt = m === 'chapitre' && chapitreLabel ? chapitreLabel.ht : ht
        const label = lang === 'fr' ? segFr : segHt
        const isActive = m === mode
        return (
          <button
            key={m}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            // Roving tabindex: Tab reaches the group once and lands on
            // the chosen segment, arrows move inside it. Three stops in
            // the page's tab order for one control is what the ARIA
            // pattern exists to avoid.
            tabIndex={isActive ? 0 : -1}
            onKeyDown={(event) => moveFocus(event, index)}
            onClick={() => onChange(m)}
            className={cn(
              // On mobile, each segment grows equally (``flex-1
              // justify-center``) so the full-width switcher
              // distributes the row evenly across Tous / Titre /
              // Article. At sm+ they go back to their natural
              // content widths inside the inline-flex pill.
                            // `rounded-[3px]` inside the track's 6px, not another 6:
              // an inner corner has to be tighter than the one it sits
              // in or the two read as mitred against each other.
              // 14px label on a phone, 12 from `sm` — 12 is the smallest
              // step in the scale and too small to spend on the control
              // that decides what the reader sees.
              'group inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-[3px] px-4 sm:px-3 h-9 sm:h-7 text-sm sm:text-[0.75rem] font-semibold transition',
              isActive
                ? 'bg-primary dark:bg-slate-700 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-100',
            )}
          >
            {/* The glyph costs ~20px of a 100px segment and says nothing
                the word beside it does not. Dropping it on a phone is
                what buys the 14px label its room. */}
            <Icon className="hidden sm:block w-3.5 h-3.5" aria-hidden />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
