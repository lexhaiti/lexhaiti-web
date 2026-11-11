// Static route — the content is in git, so nothing is fetched.
//
// Linked from "Plus d'aide" on the home page. It exists because that
// list promised it: the link and the page arrived in the same change.
//
// Questions, not headings. A FAQ whose entries read "Officialité",
// "Exhaustivité", "Licence" is a table of contents pretending to be an
// answer; a reader scanning for their own question recognises it in
// their own words or not at all.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'
import { FAQ, FAQ_HT_REVIEWED, FAQ_UPDATED } from '@/content/faq'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const isFr = language === 'fr'
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/faq' },
    title: isFr ? 'Questions fréquentes' : 'Kesyon moun poze souvan',
    description: isFr
      ? 'Ce que vaut ce corpus, d’où viennent les textes, comment les citer et comment signaler une erreur.'
      : 'Sa kòpis sa a vo, ki kote tèks yo soti, kijan pou site yo ak kijan pou siyale yon erè.',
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

  return (
    <div className="min-h-screen bg-background">
      <StandardPageHeader
        title={isFr ? 'Questions fréquentes' : 'Kesyon moun poze souvan'}
        subtitle={
          isFr
            ? 'Ce que vaut ce corpus, d’où viennent les textes, comment les citer et comment signaler une erreur.'
            : 'Sa kòpis sa a vo, ki kote tèks yo soti, kijan pou site yo ak kijan pou siyale yon erè.'
        }
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Questions fréquentes' : 'Kesyon moun poze souvan' },
        ]}
      />

      <div className="container max-w-4xl py-14 lg:py-20">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          {isFr ? 'Mis à jour le' : 'Mizajou nan dat'}{' '}
          <time dateTime={FAQ_UPDATED}>{formatUpdated(FAQ_UPDATED, isFr)}</time>
        </p>

        {/* Said in Kreyòl only, because it is the Kreyòl reader who needs
            to know — the same notice the explainers carry. */}
        {!isFr && !FAQ_HT_REVIEWED && (
          <aside className="mt-6 rounded-md border border-border bg-muted/60 px-5 py-4 text-[0.9375rem] leading-[1.65] text-foreground">
            Tradiksyon kreyòl sa a se yon bouyon: yon moun ki pale kreyòl poko
            reli l. Vèsyon fransè a se li ki referans pou kounye a.
          </aside>
        )}

        {/* The questions, listed before they are answered. Eleven
            answers is more than fits on a screen, and a reader who
            arrived with one of them should not have to read the other
            ten to find it. */}
        <nav
          aria-label={isFr ? 'Les questions' : 'Kesyon yo'}
          className="mt-8 rounded-md border border-border bg-card px-5 py-3 sm:px-7 sm:py-4"
        >
          <ul>
            {FAQ.map((entry) => (
              <li key={entry.slug}>
                <a
                  href={`#${entry.slug}`}
                  className="block py-2.5 text-[0.9375rem] font-medium leading-6 text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {entry.question[lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-4">
          {FAQ.map((entry) => (
            <section
              key={entry.slug}
              id={entry.slug}
              className="scroll-mt-28 border-t border-border py-9"
            >
              <h2 className="text-[1.25rem] font-black leading-7 tracking-[-0.01em] text-foreground sm:text-[1.4375rem] sm:leading-8">
                {entry.question[lang]}
              </h2>

              {entry.answer[lang].map((para, i) => (
                <p
                  key={i}
                  // Capped in `ch`, not by the container: at the
                  // container's own width these answers ran ~107
                  // characters a line, which is where the eye starts
                  // losing the return sweep.
                  className="mt-4 max-w-[56ch] text-[1rem] leading-[1.75] text-foreground sm:text-[1.0625rem] sm:leading-[1.7]"
                >
                  {para}
                </p>
              ))}

              {entry.see && entry.see.length > 0 && (
                <ul className="mt-5 flex flex-col gap-1">
                  {entry.see.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-baseline gap-2 py-1.5 text-[0.9375rem] font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label[lang]}
                        <ArrowRight
                          aria-hidden
                          className="size-4 shrink-0 translate-y-0.5 transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <p className="max-w-[56ch] border-t border-border pt-8 text-[0.9375rem] leading-[1.7] text-muted-foreground">
          {isFr
            ? 'Une question qui n’est pas ici ?'
            : 'Yon kesyon ki pa isit la ?'}{' '}
          <Link
            href="/contact"
            className="font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isFr ? 'Écrivez-nous.' : 'Ekri nou.'}
          </Link>
        </p>
      </div>
    </div>
  )
}
