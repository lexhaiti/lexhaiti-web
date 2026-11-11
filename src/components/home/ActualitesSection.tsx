// Server Component — no fetching, no client state.
//
// The announcement row, modelled on the "actualités" block Légifrance
// runs under its index: four bordered cards, a badge naming the kind of
// announcement, the announcement itself as the link, and its date on
// the bottom edge.
//
// It sits between the corpus index and the orientation panel, which is
// where a reader has finished asking "what is in here" and has not yet
// asked "how do I read it". On white, not on the band tint: the
// orientation panel directly below carries a grey aside of its own, and
// two adjacent greys argue over which one is the surface.
//
// The band renders nothing when its newest entry is past the staleness
// horizon — see STALE_AFTER_MONTHS in the content file for why.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { SectionHeading } from '@/components/shared/SectionHeading'
import UnderstandingPanel from '@/components/home/UnderstandingSection'
import { getT } from '@/i18n/server'
import { recentActualites } from '@/content/actualites'

// No badge. Légifrance needs one because its announcements arrive from
// genuinely different places — the gazette, the editor, the ministry —
// and the reader has to know which before reading. Ours say it in the
// sentence itself ("Les numéros du Moniteur…", "La recherche avancée…"),
// so a pill above every card restated the first three words of the card
// in smaller type. Four cards, two labels, nothing sorted or filtered by
// them: it was decoration wearing a taxonomy's clothes.

function formatDate(iso: string, lang: 'fr' | 'ht'): string {
  const d = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export default async function ActualitesSection() {
  const t = await getT()
  const lang = t.language
  // No early return any more. The orientation panel shares this band,
  // and it must not disappear because the announcements went stale —
  // that would take "Comprendre le droit haïtien" off the page along
  // with them. Only the news block is conditional.
  const items = recentActualites()

  return (
    // One band, two blocks: what changed, then where to go next. They
    // used to be two sections with a hairline between them, which drew
    // a line directly above "Comprendre le droit haïtien" and split one
    // thought in half.
    //
    // `--band`, the section token. The asides moved to `--panel` so
    // this one could go back to the colour it is named for; on
    // `--muted` the band measured 1.10:1 against the paper beside it.
    <section className="w-full bg-background py-16 lg:py-20">
      <div className="container">
        {items.length > 0 && (
          <>
            <SectionHeading
              title={t('home.actualites.eyebrow')}
              lead={t('home.actualites.lead')}
            />

            {/* Four items in a four-column grid is one row, and a grid row
            stretches its items by default — so `h-full` on the card is
            all it takes for the dates to sit on one line whatever the
            title length. No `auto-rows-fr` needed here; the two-card
            column in PublieRecemmentSection is the case that does need
            it, because there the cards are two separate rows. */}
            {/* The gap to the panel below lives here, not on the panel:
                when the announcements go stale the whole block drops
                out, and a margin that belonged to the panel would leave
                its space behind. */}
            <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mb-14 lg:grid-cols-4">
              {items.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group flex h-full flex-col justify-between rounded-md border border-border bg-card px-6 py-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="block text-[1.0625rem] font-bold leading-6 text-primary underline-offset-4 group-hover:underline">
                    {item.title[lang]}
                  </span>

                  <span className="mt-6 flex items-center justify-between gap-3 text-[0.8125rem] text-muted-foreground">
                    <time dateTime={item.date}>
                      {formatDate(item.date, lang)}
                    </time>
                    <ArrowRight
                      aria-hidden
                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* The second half of the band: six ways into understanding the
            corpus, and the four help destinations beside them. */}
        <UnderstandingPanel />
      </div>
    </section>
  )
}
