// Server Component — fetches recent texts at request time and renders
// the cards server-side. Uses the typed `listTexts()` API client (with
// the new `recently_updated` server sort) so the previous bare fetch
// against `/api/v1/legal-texts?sort=recently_updated` is gone.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { listTexts, type LegalTextListItem } from '@/lib/api/endpoints'
import { getT } from '@/i18n/server'
import { categoryLabel } from '@/lib/legal/labels'

// Copy centralised under `home.actualites.*` in i18n/{fr,ht}.ts.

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

export default async function ActualitesSection() {
  const t = await getT()
  const lang = t.language

  let items: LegalTextListItem[] = []
  try {
    const res = await listTexts({
      limit: 4,
      offset: 0,
      sort: 'recently_updated',
    })
    items = res.items.slice(0, 4)
  } catch {
    // Soft fail — homepage stays usable even if the API hiccups.
  }

  return (
    <section className="relative w-full bg-background py-16 lg:py-20 border-t border-border">
      <div className="container">
        {/* No eyebrow: a tracked label above the section mark is the
            kicker pattern, and the mark already names the section. The
            sentence under it carries the claim, as in the other bands. */}
        <SectionHeading
          title={t('home.actualites.title')}
          lead={t('home.actualites.lead')}
          action={
            <Link
              href="/lois"
              className="hidden sm:inline-flex items-center gap-1.5 py-0.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
            >
              {t('home.actualites.seeAll')}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        {/* A list, not a grid. These are dated records of what changed
            in the corpus — a reader scans them top-to-bottom for a date
            and a title, which is exactly what a ruled list is for. */}
        {items.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">{t('home.actualites.empty')}</p>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 border-t border-border duration-500">
            {items.map((it) => {
              const title =
                lang === 'ht' && it.title_ht ? it.title_ht : it.title_fr
              return (
                <Link
                  key={it.slug}
                  href={`/loi/${it.slug}`}
                  className="group flex items-center gap-4 border-b border-border py-4 pl-4 pr-3 transition-colors hover:bg-lavender sm:gap-6 sm:pr-4"
                >
                  <span className="inline-flex shrink-0 items-center rounded-md bg-lavender px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-lavender-foreground">
                    {categoryLabel(it.category, lang)}
                  </span>

                  <span className="min-w-0 flex-1 truncate text-[15px] font-medium leading-6 text-foreground transition-colors group-hover:text-primary">
                    {title}
                  </span>

                  {(it.updated_at || it.publication_date) && (
                    <span className="hidden shrink-0 text-right text-[13px] font-medium tabular-nums text-muted-foreground sm:block sm:w-32">
                      {formatDate(it.updated_at ?? it.publication_date, lang)}
                    </span>
                  )}

                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </Link>
              )
            })}
          </div>
        )}

        {/* Mobile "see all" link */}
        <div className="mt-8 sm:hidden text-center">
          <Link
            href="/lois"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {t('home.actualites.seeAll')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
