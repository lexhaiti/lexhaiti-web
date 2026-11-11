// Static route — the content is in git, so nothing is fetched.
//
// A definition list, grouped by initial, with a letter index above it.
// Not a search box: twenty-eight terms are faster to scan than to
// query, and a reader who does not yet know the word cannot spell it.
//
// `see` on an entry resolves against the six explainers rather than
// carrying its own href, so a glossary entry can never point at an
// explainer that has been renamed or removed — if the slug stops
// resolving, the link simply does not render.

import type { Metadata } from 'next'
import Link from 'next/link'

import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'
import {
  GLOSSARY,
  GLOSSARY_HT_REVIEWED,
  GLOSSARY_UPDATED,
  glossaryByLetter,
} from '@/content/glossaire'
import { getExplainer } from '@/content/comprendre'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const isFr = language === 'fr'
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/glossaire' },
    title: isFr ? 'Glossaire des termes juridiques' : 'Glosè tèm jiridik',
    description: isFr
      ? 'Abrogation, arrêté, promulgation, sommaire : les mots qu’il faut connaître pour lire un texte du corpus.'
      : 'Abwogasyon, arete, pwomilgasyon, somè : mo ou bezwen konnen pou li yon tèks nan kòpis la.',
  }
}

function formatUpdated(iso: string, isFr: boolean): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    isFr ? 'fr-FR' : 'fr-HT',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  )
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'
  const lang: 'fr' | 'ht' = isFr ? 'fr' : 'ht'
  const groups = glossaryByLetter(lang)

  return (
    <div className="min-h-screen bg-background">
      <StandardPageHeader
        title={isFr ? 'Glossaire des termes juridiques' : 'Glosè tèm jiridik'}
        subtitle={
          isFr
            ? 'Les mots qu’il faut connaître pour lire un texte du corpus — courts, et renvoyant à l’explication quand le mot en demande une.'
            : 'Mo ou bezwen konnen pou li yon tèks nan kòpis la — kout, epi yo voye w sou eksplikasyon an lè mo a mande youn.'
        }
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Glossaire' : 'Glosè' },
        ]}
      />

      <div className="container max-w-4xl py-14 lg:py-20">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          {isFr ? 'Mis à jour le' : 'Mizajou nan dat'}{' '}
          <time dateTime={GLOSSARY_UPDATED}>
            {formatUpdated(GLOSSARY_UPDATED, isFr)}
          </time>{' '}
          · {GLOSSARY.length} {isFr ? 'termes' : 'tèm'}
        </p>

        {!isFr && !GLOSSARY_HT_REVIEWED && (
          <aside className="mt-6 rounded-md border border-border bg-muted/60 px-5 py-4 text-[0.9375rem] leading-[1.65] text-foreground">
            Tradiksyon kreyòl sa a se yon bouyon: yon moun ki pale kreyòl poko
            reli l. Vèsyon fransè a se li ki referans pou kounye a.
          </aside>
        )}

        {/* Letter index. `min-h-11` because these are the smallest
            targets on the page and the most likely to be tapped on a
            phone. */}
        <nav
          aria-label={isFr ? 'Par lettre' : 'Pa lèt'}
          className="mt-8 flex flex-wrap gap-1 border-y border-border py-2"
        >
          {groups.map((g) => (
            <a
              key={g.letter}
              href={`#lettre-${g.letter}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-bold text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {g.letter}
            </a>
          ))}
        </nav>

        {groups.map((group) => (
          <section
            key={group.letter}
            id={`lettre-${group.letter}`}
            className="scroll-mt-28 pt-10"
          >
            <h2 className="flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              <span aria-hidden className="h-2.5 w-2.5 shrink-0 bg-national" />
              {group.letter}
            </h2>

            <dl className="mt-4">
              {group.entries.map((entry) => {
                const explainer = entry.see
                  ? getExplainer(entry.see)
                  : undefined
                return (
                  <div
                    key={entry.slug}
                    id={entry.slug}
                    className="scroll-mt-28 border-t border-border py-6"
                  >
                    <dt className="text-[1.0625rem] font-bold leading-6 text-foreground sm:text-[1.125rem]">
                      {entry.term[lang]}
                    </dt>
                    {/* Capped in `ch`: at the container's width these
                        definitions ran ~113 characters a line. */}
                    <dd className="mt-2 max-w-[56ch] text-[1rem] leading-[1.7] text-muted-foreground">
                      {entry.definition[lang]}
                      {explainer && (
                        <>
                          {' '}
                          <Link
                            href={`/comprendre/${explainer.slug}`}
                            className="font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {isFr ? 'Lire l’explication' : 'Li eksplikasyon an'}
                          </Link>
                        </>
                      )}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </section>
        ))}

        <p className="mt-12 max-w-[56ch] border-t border-border pt-8 text-[0.9375rem] leading-[1.7] text-muted-foreground">
          {isFr
            ? 'Ce glossaire est une aide à la lecture, pas une autorité : il décrit l’usage de ces termes dans les textes publiés ici, et ne remplace ni les textes eux-mêmes ni un avis professionnel.'
            : 'Glosè sa a se yon èd pou li, se pa yon otorite : li dekri kijan tèm sa yo itilize nan tèks ki pibliye isit yo, epi li pa ranplase ni tèks yo menm ni konsèy yon pwofesyonèl.'}{' '}
          <Link
            href="/contact"
            className="font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isFr ? 'Un terme manque ?' : 'Yon tèm manke ?'}
          </Link>
        </p>
      </div>
    </div>
  )
}
