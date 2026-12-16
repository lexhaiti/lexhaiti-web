'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen, Calendar, FileText } from 'lucide-react'
import { moniteurIssueSlug, type MoniteurIssueRead } from '@/lib/api/endpoints'
import { cn } from '@/lib/utils'
import { HighlightText } from '@/lib/text/highlight'
import { formatLongDate } from '@/lib/format/date'
import { smartIssueNumber } from '@/lib/format/moniteur'
import { categoryLabel } from '@/lib/legal/labels'

// There used to be a `titleCase()` here, sentence-casing every sommaire
// entry. The corpus does not need it and never did: the ingested titles
// are already cased the way the gazette set them — "Arrêté nommant le
// citoyen Alix Didier Fils-Aimé Premier Ministre", "les Départements de
// l'Ouest, de l'Artibonite", "(PNPPS)". Lowercasing the tail of the
// string turned the Prime Minister, three Departments and an acronym
// into mush on the one surface whose job is to show that the corpus is
// transcribed faithfully. The source's casing is the authority.

/**
 * Single canonical card for a Moniteur issue. Used on:
 *
 *   - the /moniteur listing page
 *   - the home page's PublieRecemmentSection
 *   - any future surface that lists Moniteur issues (e.g. an editor
 *     dashboard preview)
 *
 * Layout invariants — all cards in a grid have **the same width** (from
 * the parent grid) and **the same height** (from the `h-full` + flex
 * column with `mt-auto` on the footer + a capped sommaire body):
 *
 *   • Header band — fixed height. Le Moniteur eyebrow + big issue
 *     number + date + edition badge.
 *   • Sommaire — capped at `sommaireLimit` items (default 4). When
 *     there are more, a "+N de plus" hint replaces the overflow so the
 *     card height stays bounded. Each item title truncates with line-
 *     clamp-2 to avoid runaway height when one entry has a long title.
 *   • Footer — fixed height, pushed to the bottom with `mt-auto`. Text
 *     count + page count.
 *
 * `variant` controls the visual density:
 *   - "default" (used on the /moniteur listing) — full sommaire detail.
 *   - "compact" (used on the homepage recents) — same shape, smaller
 *     padding so the card reads as a teaser instead of a full preview.
 */
export function MoniteurIssueCard({
  issue,
  href,
  lang,
  variant = 'default',
  sommaireLimit = 4,
  className,
  query,
}: {
  issue: MoniteurIssueRead
  href?: string
  lang: 'fr' | 'ht'
  variant?: 'default' | 'compact'
  sommaireLimit?: number
  className?: string
  /** When set, query matches inside the issue number, edition label,
   *  and sommaire titles/numbers are wrapped in `<mark>`. Used by the
   *  cross-entity /recherche page so visitors see why the issue card
   *  surfaced for their query. */
  query?: string
}) {
  const target = href ?? `/moniteur/${moniteurIssueSlug(issue)}`
  const numberDisplay = smartIssueNumber(issue.number)
  const sommaire = issue.sommaire ?? []
  const visible = sommaire.slice(0, sommaireLimit)
  const overflow = Math.max(0, sommaire.length - visible.length)

  const isCompact = variant === 'compact'

  return (
    <Link
      href={target}
      className={cn(
        // Square and hairline-bordered, as in the comp. The drop shadow
        // was the card system's depth cue; on a flat band the border
        // carries the edge and the hover lifts the border, not the box.
        'group flex flex-col rounded-md border border-border bg-card',
        'hover:border-primary/40',
        // This card had no focus style at all — the only link on the
        // landing page falling back to the user agent's outline while
        // everything around it used the project's ring. On the
        // /moniteur grid that was every card on the page.
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'transition-colors duration-200 overflow-hidden h-full',
        className,
      )}
    >
      {/* Header band — navy in light, dark slate in dark with subtle
          diagonal sheen so the band still reads as a distinct frame. */}
      <div
        className={cn(
          'relative bg-card text-foreground overflow-hidden border-b border-border',
          isCompact ? 'px-5 py-4' : 'px-6 py-5',
        )}
      >
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-national dark:text-national-ondark mb-0.5">
              Le Moniteur
            </p>
            <p
              className={cn(
                'font-black tracking-tight leading-tight truncate',
                isCompact ? 'text-lg' : 'text-xl',
              )}
            >
              <HighlightText text={numberDisplay} query={query} />
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2 text-muted-foreground text-xs">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatLongDate(issue.publication_date, lang, '—')}
              </span>
              {issue.edition_label && (
                <>
                  <span aria-hidden className="text-muted-foreground/70">
                    ·
                  </span>
                  <span>
                    <HighlightText text={issue.edition_label} query={query} />
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="p-2 bg-white/10 group-hover:bg-white/20 transition-colors flex-shrink-0">
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition" />
          </div>
        </div>
      </div>

      {/* Sommaire body — capped at sommaireLimit + "+N" overflow row.
          Always renders so the card height stays consistent across the
          grid even when an issue has zero entries. */}
      <div
        className={cn('flex-1 min-h-0', isCompact ? 'px-5 py-3' : 'px-6 py-4')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground mb-2">
          {lang === 'fr' ? 'Sommaire' : 'Somè'}
        </p>
        {visible.length > 0 ? (
          <ul className="space-y-1.5">
            {visible.map((s, idx) => (
              <li key={idx} className="text-sm leading-snug">
                <span className="line-clamp-2">
                  {s.category && (
                    <span className="font-bold text-foreground text-xs uppercase tracking-wide mr-1">
                      {categoryLabel(s.category, lang)}
                    </span>
                  )}
                  {s.number && (
                    <span className="font-mono text-xs text-muted-foreground mr-1">
                      N° <HighlightText text={s.number} query={query} />
                    </span>
                  )}
                  {/* Source Serif 4, which this site reserves for legal
                      text and nowhere else. These lines are the gazette's
                      own titles, transcribed — the one place on the home
                      page where a visitor reads law rather than a
                      description of it, so it is set as law. The category
                      and the number beside it stay in the interface face:
                      they are labels about the text, not the text.

                      `text-foreground-secondary` rather than
                      `text-slate-600`: the design system names three text
                      weights and asks for the token, and the token is the
                      darker of the two (10.6:1 on the light card against
                      slate-600's lighter grey).

                      The family is written as an arbitrary value, not as
                      `font-serif`, because `font-serif` generates no rule
                      at all in this build — measured: zero matching rules
                      in the document's stylesheets, and an element given
                      the class keeps the body's Albert Sans. The law
                      reader hit the same wall and solved it this way;
                      this is its line, copied. */}
                  <span className="font-[family-name:var(--font-source-serif-4)] text-foreground-secondary">
                    <HighlightText
                      text={
                        s.title ?? (lang === 'fr' ? 'Sans titre' : 'San tit')
                      }
                      query={query}
                    />
                  </span>
                </span>
              </li>
            ))}
            {overflow > 0 && (
              <li className="text-xs italic text-muted-foreground pl-3">
                {lang === 'fr'
                  ? `+ ${overflow} de plus…`
                  : `+ ${overflow} ankò…`}
              </li>
            )}
          </ul>
        ) : (
          <p className="text-xs italic text-muted-foreground">
            {lang === 'fr' ? 'Sommaire non indexé.' : 'Somè pa endekse.'}
          </p>
        )}
      </div>

      {/* Footer — pinned to bottom via mt-auto on the wrapper above so
          all cards in the grid line up regardless of sommaire length. */}
      <div
        className={cn(
          'border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 mt-auto flex items-center gap-5 text-xs text-muted-foreground',
          isCompact ? 'px-5 py-2.5' : 'px-6 py-3',
        )}
      >
        {sommaire.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            {sommaire.length}{' '}
            {sommaire.length === 1
              ? lang === 'fr'
                ? 'texte'
                : 'tèks'
              : lang === 'fr'
                ? 'textes'
                : 'tèks'}
          </span>
        )}
        {issue.page_count && (
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            {issue.page_count} pages
          </span>
        )}
      </div>
    </Link>
  )
}
