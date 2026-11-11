// Server Component — fetches recent Moniteur issues at request time.
// Was previously `'use client'` with a useEffect + skeleton fallback;
// now the cards arrive in the SSR HTML, no first-paint placeholder.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { MoniteurIssueCard } from '@/components/shared/MoniteurIssueCard'
import { EmptyState } from '@/components/shared/EmptyState'
import {
  listMoniteurIssues,
  type MoniteurIssueRead,
} from '@/lib/api/endpoints'
import { getT } from '@/i18n/server'

// Copy lives at `home.moniteurRecent.*` in i18n/{fr,ht}.ts.

export default async function MoniteurRecentSection() {
  const t = await getT()
  const lang = t.language

  // Three issues: enough to read as a real run of the journal without
  // the section competing with Explorer above it. The /moniteur listing
  // page handles deeper browsing.
  let issues: MoniteurIssueRead[] = []
  let total = 0
  // `failed` is tracked apart from `total === 0` because the two used to
  // collapse into one branch, and the collapse was visible: on a timeout
  // the headline still rendered its count, so the section announced
  // "0 numéros, du 19ᵉ siècle à août 2025." above an empty state. On the
  // slow mobile connections much of this audience reads on, that is not
  // an edge case, and it says the archive is empty rather than that the
  // request did not arrive.
  let failed = false
  try {
    const res = await listMoniteurIssues({ only_published: true, limit: 3 })
    issues = res.items
    total = res.total
  } catch {
    failed = true
  }

  const hasIssues = issues.length > 0

  return (
    <section className="relative w-full bg-band pb-16 lg:pb-20">
      <div className="container">
        {/* The comp's heading: mark, then the corpus stated in its own
            numbers, with the only route to /moniteur sitting on that same
            row at the right. The count is live; the period after it is
            editorial copy in i18n. */}
        <SectionHeading
          title={t('home.moniteurRecent.eyebrow')}
          // The count sentence is the corpus stating its own size, so it
          // appears only when there is a size to state. A failed request
          // and a genuine zero both suppress it rather than printing one.
          lead={
            !failed && total > 0
              ? `${total.toLocaleString(lang === 'ht' ? 'fr-HT' : 'fr-FR')} ${t('home.moniteurRecent.leadSuffix')}`
              : undefined
          }
          action={
            <Link
              href="/moniteur"
              className="-my-3 inline-flex items-center gap-2 py-3 text-sm font-bold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('home.moniteurRecent.cta')}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />

        {failed ? (
          // Names the problem and leaves a way out, which the shared
          // empty state never did: /moniteur is server-rendered from the
          // same API but a separate request, so it is worth the click.
          <EmptyState
            title={t('home.moniteurRecent.errorTitle')}
            description={t('home.moniteurRecent.error')}
            density="compact"
            className="bg-white dark:bg-slate-900"
            actions={
              <Link
                href="/moniteur"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t('home.moniteurRecent.cta')}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            }
          />
        ) : !hasIssues ? (
          <EmptyState
            description={t('home.moniteurRecent.empty')}
            density="compact"
            className="bg-white dark:bg-slate-900"
          />
        ) : (
          // The track count follows the issue count, so no card is left
          // stranded in half a band: one column while the cards need the
          // width, three abreast from lg where each still holds its
          // sommaire without wrapping.
          <div className="grid grid-cols-1 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500 lg:grid-cols-3">
            {issues.map((issue, i) => (
              // Two cards, not three, until the grid actually goes
              // three-abreast. Below lg they stack, so the third was a
              // full extra screen of scrolling to see one more issue of
              // the same run — "Tous les numéros" in the heading row is
              // the better route to the rest. The request still asks
              // for three so lg+ is unaffected.
              <div
                key={issue.id}
                className={i === 2 ? 'hidden h-full lg:block' : 'h-full'}
              >
                <MoniteurIssueCard
                  issue={issue}
                  lang={lang}
                  variant="compact"
                  sommaireLimit={3}
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
