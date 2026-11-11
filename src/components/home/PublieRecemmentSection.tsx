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
// It also leads the page now, and the lead sentence is doing work the
// old band left undone: a first-time visitor met a 13px eyebrow and
// three cards full of "Spécial 51" and "SOMMAIRE" with nothing saying
// why the gazette matters. "Le droit nouveau paraît d'abord au
// Moniteur" is both the explanation and the reason this band is first.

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

function formatDate(iso: string | null | undefined, lang: 'fr' | 'ht'): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default async function PublieRecemmentSection() {
  const t = await getT()
  const lang = t.language

  // Two issues, not three: the main column is two thirds of the grid, so
  // a third card would either shrink all of them below the width their
  // sommaire needs or push the aside out of alignment. The CTA under
  // them is the route to the rest.
  let issues: MoniteurIssueRead[] = []
  let total = 0
  let issuesFailed = false
  try {
    const res = await listMoniteurIssues({ only_published: true, limit: 2 })
    issues = res.items
    total = res.total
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
    const res = await listTexts({ limit: 4, offset: 0, sort: 'recently_updated' })
    recent = res.items.slice(0, 4)
  } catch {
    recentFailed = true
  }

  return (
    <section className="relative w-full border-b border-border bg-background py-16 lg:py-20">
      <div className="container">
        <SectionHeading
          title={t('home.publieRecemment.eyebrow')}
          lead={t('home.publieRecemment.lead')}
        />

        {/* Two thirds / one third from lg, stacked below it. The aside is
            a tint rather than a bordered box: it is the same kind of
            content as the main column, published a different way, and a
            second border beside the cards would read as a second
            section. */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* A grid with `auto-rows-min`, not a flex column. The card
              carries `h-full` so it can fill a grid row, and in a flex
              column stretched by the grid that resolved to a height
              shorter than its own content — the card clips its overflow,
              so the sommaire's last line bled under the footer row by
              9px. Content-sized rows give `h-full` the right thing to
              be 100% of. */}
          <div className="grid auto-rows-min grid-cols-1 gap-4 lg:col-span-2">
            {issuesFailed ? (
              <EmptyState
                title={t('home.moniteurRecent.errorTitle')}
                description={t('home.moniteurRecent.error')}
                density="compact"
                className="bg-white dark:bg-slate-900"
              />
            ) : issues.length === 0 ? (
              <EmptyState
                description={t('home.moniteurRecent.empty')}
                density="compact"
                className="bg-white dark:bg-slate-900"
              />
            ) : (
              issues.map((issue) => (
                <MoniteurIssueCard
                  key={issue.id}
                  issue={issue}
                  lang={lang}
                  variant="compact"
                  sommaireLimit={3}
                />
              ))
            )}

            {/* The one filled button on the page below the hero search.
                It carries the count, so the number is a reason to click
                rather than a statistic parked in the headline — and it
                only claims a number when there is one to claim. */}
            <Link
              href="/moniteur"
              className="group mt-1 inline-flex h-12 w-full items-center justify-center gap-3 rounded-md bg-primary px-6 sm:w-auto sm:justify-self-start text-sm font-bold uppercase tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {!issuesFailed && total > 0
                ? `${t('home.publieRecemment.cta')} · ${total.toLocaleString(
                    lang === 'ht' ? 'fr-HT' : 'fr-FR',
                  )}`
                : t('home.publieRecemment.cta')}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <aside className="bg-band px-6 py-7 dark:bg-slate-900 sm:px-7">
            <h2 className="text-lg font-black tracking-[-0.01em] text-foreground sm:text-xl">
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
              <ul className="mt-2">
                {recent.map((it) => {
                  const title =
                    lang === 'ht' && it.title_ht ? it.title_ht : it.title_fr
                  const date = formatDate(
                    it.updated_at ?? it.publication_date,
                    lang,
                  )
                  return (
                    <li key={it.slug} className="border-t border-border/70">
                      <Link
                        href={`/loi/${it.slug}`}
                        className="group block py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          {categoryLabel(it.category, lang)}
                        </span>
                        <span className="mt-1 block text-[15px] font-medium leading-6 text-foreground transition-colors group-hover:text-primary">
                          {title}
                        </span>
                        {date && (
                          // Labelled, because an unlabelled 2026 date
                          // beside a 1987 Constitution reads as an
                          // amendment date to a legal reader.
                          <span className="mt-0.5 block text-[13px] text-muted-foreground">
                            {t('home.publieRecemment.updatedOn')} {date}
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}

            <div className="border-t border-border/70 pt-4">
              <Link
                href="/lois"
                className="group -mb-2 inline-flex items-center gap-2 py-3 text-sm font-bold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t('home.publieRecemment.asideCta')}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
