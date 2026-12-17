// Server Component — one band, two feeds, modelled on the "New
// Legislation" block that opens legislation.gov.uk: the authoritative
// source in the main column, a compact list of what moved beside it.
//
// It replaces MoniteurRecentSection and ActualitesSection, which were
// two consecutive bands saying "here is what is new" in two different
// grammars — one a card grid with its exit link in the heading row, the
// other a ruled list with its exit link in the heading row AND again,
// centred, below the list on mobile. Collapsing them removes a repeated
// pattern, 400-odd pixels, and the question of why the page says it
// twice.
//
// The heading is the source line and nothing else. An explanatory
// paragraph sat here for one round and was cut: the band's job is to
// show what was published, and a reader who needs to be told what Le
// Moniteur is has an explainer waiting in the orientation panel at the
// foot of the page.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { SectionHeading } from '@/components/shared/SectionHeading'
import { MoniteurIssueCard } from '@/components/shared/MoniteurIssueCard'
import { EmptyState } from '@/components/shared/EmptyState'
import {
  listMoniteurIssues,
  listTexts,
  type MoniteurIssueRead,
  type LegalTextListItem,
} from '@/lib/api/endpoints'
import { getT } from '@/i18n/server'
import { categoryLabel } from '@/lib/legal/labels'

/**
 * `timeZone: 'UTC'`, as ActualitesSection already does — this copy was
 * missing it and drifted by a day.
 *
 * A bare `2025-08-12` parses as midnight UTC, and formatting that in
 * whatever zone the renderer happens to sit in turns it into
 * 11 August anywhere west of Greenwich. Haiti is UTC−5, so the dates
 * on this band were a day early for the readers they are written for,
 * and the number depended on where the page was rendered rather than
 * on what the issue says.
 *
 * That matters more here than almost anywhere else on the site: a
 * Moniteur issue IS its date, the scans' own filenames are already
 * unreliable, and a date that moves with the server is exactly the
 * kind of error this corpus exists to rule out.
 */
function formatDate(iso: string | null | undefined, lang: 'fr' | 'ht'): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export default async function PublieRecemmentSection() {
  const t = await getT()
  const lang = t.language

  // Two issues, not three: the main column is two thirds of the grid, so
  // a third card would either shrink all of them below the width their
  // sommaire needs or push the aside out of alignment.
  let issues: MoniteurIssueRead[] = []
  let issuesFailed = false
  try {
    // Four, not two: at the /moniteur card's own density two issues
    // fill half the column beside an aside that carries four entries,
    // and the section opens a void no content explains. Four make a
    // 2x2 block that stands level with it. The corpus holds seven
    // published issues, so four is a selection, not everything.
    const res = await listMoniteurIssues({ only_published: true, limit: 4 })
    issues = res.items
  } catch {
    issuesFailed = true
  }

  // Failure stays separate from emptiness in both feeds — an outage on a
  // slow connection used to render "0 numéros, du 19ᵉ siècle à août
  // 2025." above an empty state, i.e. the archive announcing it holds
  // nothing.
  let recent: LegalTextListItem[] = []
  let recentFailed = false
  try {
    // `recently_published`, not `recently_updated`. The owner's words
    // on 17.12.2026: "wir zeigen die 4 letzten Texte, die hinzugefügt
    // wurden". The column was sorted by `updated_at`, so correcting a
    // typo in the 1987 Constitution would have lifted it to the top of
    // "recently added" — which is not what the heading promises and
    // not what she asked for.
    //
    // Published, not created: three of the four entries live today
    // were created on 21 July and only published on 17 December. What
    // a reader means by "added to LexHaïti" is the day they could
    // first read it, not the day a row appeared in our database.
    // Four. Glory asked for the empty lavender under the last entry to
    // be used — "4 oder 5, je nachdem ob sie reinpassen" — so five was
    // tried, shipped, and measured against the LIVE corpus. It does not
    // fit, and the number here has to answer to the real titles:
    //
    //   frame            421px
    //   four entries     388px   ->  33px left over
    //   five entries     479px   ->  58px short
    //
    // The fifth did not merely fade, it left its category label — a
    // bare "DÉCRET" over nothing — which reads as a bug, not as "there
    // is more". The 122px hole that started this was measured on the
    // dev database, whose titles are short; live titles run to two
    // lines and four of them nearly fill the frame on their own.
    //
    // So: five only if the entries shrink to one line each, and that
    // would cut legal titles mid-clause. Four, and 33px of air.
    const res = await listTexts({
      limit: 4,
      offset: 0,
      sort: 'recently_published',
    })
    recent = res.items.slice(0, 4)
  } catch {
    recentFailed = true
  }

  return (
    // `--band`, which is the token built for this. It was on `--muted`
    // for one round, on the theory that the hero ends on near-black and
    // only needed a faint step after it. The hero ends on near-black in
    // DARK mode; in light mode it ends on a pale photographic wash, and
    // the step measured 1.10:1 — invisible. Measured, not looked at,
    // is how that got caught.
    //
    // The aside inside it moves to `--panel`, one step further out, so
    // both surfaces keep their edge. No border-b: between two
    // differently coloured bands the colour change is the edge, and a
    // rule on top of it is a seam.
    // Paper. The hero now owns the first tint and its search card
    // straddles the band's edge into this section, so this one
    // continues the paper the card lands on. The alternation is
    // unchanged, just shifted one step: tint, paper, tint, paper.
    <section className="relative w-full bg-background py-16 lg:py-20">
      <div className="container">
        <SectionHeading
          title={t('home.publieRecemment.eyebrow')}
          lead={t('home.publieRecemment.lead')}
          action={
            // The band's only exit, on the heading line rather than in a
            // filled button under the cards. It carries no count: the
            // number was a statistic, not a reason to click, and it read
            // as "7" on a page whose other numbers are in the thousands.
            //
            // `-my-3 py-3` buys a 44px tap target without moving the
            // baseline it is aligned to.
            <Link
              href="/moniteur"
              className="group -my-3 inline-flex items-center gap-2 py-3 text-sm font-bold uppercase tracking-wide text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('home.publieRecemment.cta')}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          }
        />

        {/* Two thirds / one third from lg, stacked below it. The aside is
            a tint rather than a bordered box: it is the same kind of
            content as the main column, published a different way, and a
            second border beside the cards would read as a second
            section. */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* The /moniteur card, at the density /moniteur uses it.
              It was running as `variant="compact"` with three sommaire
              entries — the same component with smaller padding, so the
              home page showed a thinner version of a card the visitor
              meets in full one click later. Two side by side put them
              at about 420px here against 370px on /moniteur, which is
              the width the card was drawn for; stacked full-width they
              were 870px and read as banners.

              `auto-rows-fr` keeps the two cards level with each other;
              `self-start` keeps them from stretching to the aside. The
              column used to fill the full grid height, which worked
              while it held two stacked cards and nothing else. Side by
              side they are one row, so the same rule stretched that row
              to the aside's five entries and the card's `flex-1`
              sommaire opened a hand's width of white between an
              issue's two lines and its footer. These issues carry one
              or two sommaire entries; there is nothing to fill with,
              and a card that stops where its content stops is the
              honest shape — it is what /moniteur shows. */}
          <div className="grid grid-cols-1 gap-4 self-start sm:grid-cols-2 lg:col-span-2 lg:auto-rows-fr">
            {issuesFailed ? (
              <EmptyState
                title={t('home.moniteurRecent.errorTitle')}
                description={t('home.moniteurRecent.error')}
                density="compact"
                className="col-span-full bg-card"
              />
            ) : issues.length === 0 ? (
              <EmptyState
                description={t('home.moniteurRecent.empty')}
                density="compact"
                className="col-span-full bg-card"
              />
            ) : (
              issues.map((issue) => (
                <MoniteurIssueCard
                  key={issue.id}
                  issue={issue}
                  lang={lang}
                  sommaireLimit={4}
                />
              ))
            )}
          </div>

          {/* Tinted, with no border — a fill does the work an outline
              would, and the two never need to be asked to agree. */}
          {/* Lavender, not panel. `--panel` is 232 38% 87% — a
              desaturated blue-grey that reads as grey beside four white
              cards, and grey is the one thing this page has no use for.
              `--lavender` (242 100% 93%) is the blue the law reader
              already uses to mark the row you are standing on, and the
              icon tiles in the Explorer below carry it too, so the
              colour means something by the time a reader meets it
              twice. It is also lighter, which matters: this block holds
              four entries of running text, and the darker panel was
              taking contrast away from them for no reason. */}
          {/* EQUAL HEIGHT BY CONSTRUCTION, from `lg` up.

              The band used to end on a step. The card grid carries
              `self-start` and stops where its content stops; the aside
              did not, and grew with whatever the API happened to
              return — 43px of overhang at 1512, 115px at 1024, and a
              different number tomorrow, because the step was a
              function of the data rather than of the design.

              Tuning the content was the tempting fix and the wrong
              one: capping the titles brought the step down to 19px and
              left it content-dependent. "The same height whatever the
              content" only holds if one of the two heights is DERIVED
              from the other.

              So the aside stops contributing to the row's height. Its
              content moves into an absolutely positioned child, which
              measures zero in the grid, so the row is the card
              column's own height and the aside fills it. The gazette
              sets the measure and the feed of what we touched follows
              — which is also the right way round editorially: Le
              Moniteur is the authority on this band.

              Only from `lg`. Below it the two are stacked rows of a
              single column, nothing can be level with anything, and
              the frame would be a cage for no reason. The card column
              keeps `self-start` and its cards keep their own heights,
              so nothing that the comment above defends is undone. */}
          <aside className="rounded-md bg-lavender lg:relative lg:h-full lg:overflow-hidden">
            <div className="flex flex-col px-6 py-7 sm:px-7 lg:absolute lg:inset-0">
              {/* `text-balance`: this title wraps to two lines at the
                  aside's width and left "LexHaïti" alone on the second,
                  25% of the line above it. */}
              <h2 className="text-balance text-lg font-black tracking-[-0.01em] text-foreground sm:text-xl">
                {t('home.publieRecemment.asideTitle')}
              </h2>

              {recentFailed ? (
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {t('home.actualites.error')}
                </p>
              ) : recent.length === 0 ? (
                <p className="mt-5 text-sm italic leading-relaxed text-muted-foreground">
                  {t('home.actualites.empty')}
                </p>
              ) : (
                // What the frame costs: an entry can be cut off. Two
                // things keep that rare and legible. Each title is
                // capped at two lines, so one very long title cannot
                // eat the panel — the longest in the corpus today runs
                // four lines. And what still overruns fades into the
                // lavender rather than being guillotined mid-word. The
                // fade is painted in the panel's own colour, so when
                // nothing overruns it is invisible.
                //
                // No scrollbar. A scroll area inside a page that
                // already scrolls is hostile on touch, and the link
                // below is the honest way to the rest.
                <div className="relative mt-2 min-h-0 flex-1 lg:overflow-hidden">
                  <ul>
                    {recent.map((it) => {
                      const title =
                        lang === 'ht' && it.title_ht ? it.title_ht : it.title_fr
                      // `published_at`, to match the sort. NOT
                      // `publication_date`, which is the law's own
                      // date of publication — 1948 for the Universal
                      // Declaration — and would read as a lie under a
                      // line that says "added on". `created_at` is the
                      // fallback, because a row can in principle be
                      // listed before `published_at` is filled in.
                      const date = formatDate(
                        it.published_at ?? it.created_at,
                        lang,
                      )
                      return (
                        <li key={it.slug} className="border-t border-border/70">
                          <Link
                            href={`/loi/${it.slug}`}
                            className="group block py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {/* 11px, not 10. "Loi constitutionnelle" set in
                                10px tracked caps is the smallest functional
                                text on the page and the one that tells a
                                reader what kind of text they are looking at. */}
                            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                              {categoryLabel(it.category, lang)}
                            </span>
                            {/* No `block` beside `line-clamp-2`.
                                The clamp works by switching the span to
                                `display: -webkit-box`, and `block` won
                                that fight — measured here with a 270-
                                character title, which set seven lines
                                and pushed three entries out of the
                                frame. The clamp is what keeps clipping
                                rare, so it has to actually clamp. */}
                            <span className="mt-1 line-clamp-2 text-sm font-medium leading-6 text-foreground transition-colors group-hover:text-primary">
                              {title}
                            </span>
                            {date && (
                              // Labelled, because an unlabelled 2026
                              // date beside a 1987 Constitution reads
                              // as an amendment date to a legal
                              // reader. The label now says "added",
                              // which is what the date actually is.
                              <span className="mt-0.5 block text-xs text-muted-foreground">
                                {t('home.publieRecemment.addedOn')} {date}
                              </span>
                            )}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 bg-gradient-to-t from-lavender to-transparent lg:block"
                  />
                </div>
              )}

              {/* NO EXIT LINK HERE, and that is the owner's call,
                  made on 17.12.2026 in these words: "Das brauche ich
                  nicht, wirklich nicht. Wir machen nur, was ich
                  zuletzt gefuegt habe, aber alles wollen wir nicht
                  zeigen."

                  One shipped for an hour. The reasoning was that a
                  frame which can cut an entry owes the reader a way to
                  the rest. The owner's reasoning is about what this
                  column IS: the few things she has just added, not a
                  doorway into the whole corpus. The band already has
                  one exit, to /moniteur, on its heading line; a second
                  one here would make the page argue with itself about
                  where a reader should go next.

                  What that costs, written down so nobody has to
                  rediscover it: when the card column is short — one
                  published issue, say — the frame is short too, and
                  the last entry fades out with no link to follow. The
                  entries themselves stay clickable, and the fade reads
                  as "there is more" rather than as a hard cut. The
                  guard against it is the two-line cap on the titles,
                  which keeps each entry's height bounded. */}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
