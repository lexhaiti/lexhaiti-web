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
  try {
    const res = await listMoniteurIssues({ only_published: true, limit: 3 })
    issues = res.items
    total = res.total
  } catch {
    // Soft fail — homepage stays usable even if this section's API is down.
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
          lead={`${total.toLocaleString(lang === 'ht' ? 'fr-HT' : 'fr-FR')} ${t('home.moniteurRecent.leadSuffix')}`}
          action={
            <Link
              href="/moniteur"
              className="inline-flex items-center gap-2 py-0.5 text-sm font-bold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t('home.moniteurRecent.cta')}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />

        {!hasIssues ? (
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
            {issues.map((issue) => (
              <div key={issue.id} className="h-full">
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
