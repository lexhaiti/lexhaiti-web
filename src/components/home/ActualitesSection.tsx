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

import { SectionHeading } from '@/components/shared/SectionHeading'
import UnderstandingPanel from '@/components/home/UnderstandingSection'
import { getT } from '@/i18n/server'
import { cn } from '@/lib/utils'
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

            {/* A changelog, not four boxes.

                These are four dated notes about what the site did —
                "Les numéros du Moniteur de 2024 et 2025 sont transcrits
                et indexés". They were four bordered cards in a row,
                which is the same object the Explorer above and the
                Moniteur above that already use, so three consecutive
                sections said "card" about three unrelated kinds of
                thing and the word stopped meaning anything. A card is
                for something you go and look at. A dated line about a
                change is a log entry, and a log is a list.

                The date leads because that is how a reader scans a
                changelog: when, then what. It sits in a fixed column on
                a desk so the titles align, and stacks above the title
                on a phone, where a 9rem gutter would leave the sentence
                a stub.

                One panel, not four free-standing rules. Rules with
                nothing holding them are a broadsheet device, and this
                page is not a broadsheet: everything else on it — the
                gazette issues, the three shelves, the orientation block
                below — is an object with an edge and the house's one
                radius. The log is an object too, so it gets the edge
                and the radius, and the rules move inside it where they
                are dividers between entries instead of four lines
                ruled across the page. It stays one object and does not
                become four cards.

                The gap to the panel below lives on this block, not on
                the panel: when the announcements go stale the whole
                thing drops out, and a margin that belonged to the panel
                would leave its space behind. */}
            <ul className="mb-12 overflow-hidden rounded-md border border-border bg-card lg:mb-14">
              {items.map((item, idx) => (
                <li
                  key={item.slug}
                  className={cn(idx > 0 && 'border-t border-border')}
                >
                  <Link
                    href={item.href}
                    className="group flex flex-col gap-1 px-5 py-5 transition-colors hover:bg-band focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:-outline-offset-2 sm:flex-row sm:items-baseline sm:gap-8 sm:px-7"
                  >
                    <time
                      dateTime={item.date}
                      className="shrink-0 text-xs text-muted-foreground sm:w-[9rem]"
                    >
                      {formatDate(item.date, lang)}
                    </time>

                    {/* No arrow. On a card it marks the whole tile as
                        a destination; on a row 1200px wide it ends up
                        stranded 600px past the sentence it belongs to,
                        pointing at the margin. The title is navy,
                        underlines on hover, and the row takes a fill —
                        three signals for one link is already two more
                        than it needs. */}
                    <span className="flex-1 text-base font-bold leading-6 text-primary underline-offset-4 group-hover:underline">
                      {item.title[lang]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {/* The second half of the band: six ways into understanding the
            corpus, and the four help destinations beside them. */}
        <UnderstandingPanel />
      </div>
    </section>
  )
}
