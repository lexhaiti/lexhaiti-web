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

// The left column used to hold 01–04. A sequence number only earns its
// place when the order carries information, and these are four parallel
// categories, not steps. The slot now holds the size of each shelf —
// the most useful thing a reader can know before clicking.
const ENTRIES = [
  {
    key: 'constitutions' as const,
    href: '/lois?category=constitution',
    count: '498 articles',
  },
  {
    key: 'codes' as const,
    href: '/lois?category=code',
    count: '2 047 articles',
  },
  { key: 'lois' as const, href: '/lois?category=loi', count: '1 288 textes' },
  // There was a fourth row, "Aide & glossaire", described as "Foire aux
  // questions, glossaire des termes juridiques, conseils de recherche et
  // notice d'utilisation" and pointing at /a-propos — four promises, one
  // page, none of which that page kept. It is gone rather than
  // re-pointed: this list is the corpus index, and the shelves it names
  // are things you can count. Help is not a shelf; it lives in the
  // orientation panel at the foot of the page, where the FAQ and the
  // glossary now have pages of their own.
]

export default async function ExplorerSection() {
  const t = await getT()

  return (
    // White, because the two bands either side of it are tinted now.
    // The page alternates below the hero — band, paper, band, paper —
    // so each section is bounded by a change of surface rather than by
    // a rule, and this ruled list reads cleanest on paper.
    <section className="relative w-full bg-band py-16 lg:py-20">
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
                'group relative flex min-h-[5.25rem] items-center gap-5 sm:gap-8',
                'border-b border-border',
                'py-5 sm:py-6 pl-4 pr-3 sm:pr-4',
                // Hover is the Lavender surface alone. A coloured
                // left-stripe on a list row is one of the most saturated
                // patterns going, and the fill already carries the state.
                'transition-colors hover:bg-lavender',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              {/* Two shapes, because a phone and a desk want different
                  rows. Below sm this is a 2x2 grid: title and count
                  share the first line, and the description gets the
                  full width of the row beneath them. It used to sit in
                  a ~157px stub beside the count, where even two lines
                  held about six words. From sm it unfolds into the
                  three-track row the list was designed as — title,
                  description, count — with `order` putting the count
                  back on the right. Source order is title, count,
                  description because that is the grid's order; the
                  flex row reorders, the grid does not. */}
              <span className="grid min-w-0 flex-1 grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 sm:flex sm:items-center sm:gap-8">
                <span className="text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:order-1 sm:w-[15rem] sm:shrink-0 lg:text-lg">
                  {t(`home.explorer.cards.${entry.key}.title`)}
                </span>

                <span className="shrink-0 text-right text-sm font-bold tabular-nums text-foreground transition-colors group-hover:text-primary sm:order-3 sm:w-28">
                  {entry.count}
                </span>
                {/* `truncate` clipped this at every width below 1440px
                    — 3 of 4 rows at 1440 itself, and 4 of 4 in Kreyòl,
                    measured. These four sentences are the only place on
                    the landing page where the Haitian legal taxonomy is
                    explained, so the reader who most needs them (the one
                    who does not already know what a décret-loi is) was
                    the one getting the ellipsis, and worst in the
                    language least likely to know. Two lines, and the
                    count column gives back the 48px it was not using. */}
                {/* No clamp at all any more. `sm:line-clamp-2` held at
                    normal size but cut these three sentences off at 200%
                    text zoom — content loss under WCAG 1.4.4, and on the
                    one part of the landing page that explains what a
                    décret-loi is. A row that grows by a line is cheaper
                    than an explanation that disappears for the reader who
                    enlarged the type because they needed to. */}
                {/* No clamp on a phone. Two lines of 247px still cut these at
                    about 80 of 139 characters, and this sentence is the
                    only explanation of the taxonomy the landing page
                    offers — the reader who needs it is the one who does
                    not already know what a décret-loi is. Four rows grow
                    by ~70px each on a page that just lost 890. From sm
                    the three-track row has the width for two lines. */}
                <span className="col-span-2 text-sm leading-6 text-muted-foreground sm:order-2 sm:flex-1">
                  {t(`home.explorer.cards.${entry.key}.description`)}
                </span>
              </span>

              <ArrowRight
                aria-hidden
                className="shrink-0 self-center w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
