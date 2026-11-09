// Server Component — no client state.
//
// Rebuilt as a typographic index rather than a grid of icon tiles.
//
// The previous version gave each entry a ~176px gradient block with a
// centred line icon and a number badge. Four of them stacked roughly
// 700px of decoration directly above the only parts of this page that
// carry evidence — the Moniteur issues and the recent texts. A landing
// page for a legal corpus is persuasive in proportion to how much
// corpus it shows, and an icon of a bank is not corpus.
//
// So: hairline-ruled rows, numbers in tabular figures instead of icons,
// and a hover state that reuses the reader's own active-row language
// (Lavender surface + 2px Electric left rule) so the homepage and the
// law reader read as one system.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getT } from '@/i18n/server'

const ENTRIES = [
  {
    key: 'constitutions' as const,
    href: '/lois?category=constitution',
    number: '01',
  },
  { key: 'codes' as const, href: '/lois?category=code', number: '02' },
  { key: 'lois' as const, href: '/lois?category=loi', number: '03' },
  { key: 'aide' as const, href: '/a-propos', number: '04' },
]

export default async function ExplorerSection() {
  const t = await getT()

  return (
    <section className="relative w-full bg-background py-16 lg:py-20 border-t border-border">
      <div className="container">
        <SectionHeading title={t('home.explorer.eyebrow')} />

        {/* One rule above the first row, then one under each: the list
            reads as a table of contents, not a set of cards. */}
        <div className="border-t border-border">
          {ENTRIES.map((entry) => (
            <Link
              key={entry.key}
              href={entry.href}
              className={cn(
                'group relative flex items-baseline gap-5 sm:gap-8',
                'border-b border-border border-l-2 border-l-transparent',
                'py-5 sm:py-6 pl-4 pr-3 sm:pr-4',
                'transition-colors hover:bg-lavender hover:border-l-primary',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              <span className="shrink-0 tabular-nums text-sm font-bold tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                {entry.number}
              </span>

              <span className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8">
                <span className="sm:w-[15rem] sm:shrink-0 text-base lg:text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {t(`home.explorer.cards.${entry.key}.title`)}
                </span>
                <span className="flex-1 text-sm leading-6 text-muted-foreground">
                  {t(`home.explorer.cards.${entry.key}.description`)}
                </span>
              </span>

              <ArrowRight
                aria-hidden
                className="shrink-0 self-center w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
