import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Quote } from 'lucide-react'

import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'
import { EXPLAINERS, getExplainer, type Block } from '@/content/comprendre'

type Params = { params: Promise<{ slug: string }> }

/** Six known slugs, so the route is fully static. */
export function generateStaticParams() {
  return EXPLAINERS.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const e = getExplainer(slug)
  if (!e) return {}
  const language = await getServerLanguage()
  const lang = language === 'fr' ? 'fr' : 'ht'
  return {
    alternates: { canonical: `https://www.lexhaiti.org/comprendre/${e.slug}` },
    title: e.title[lang],
    description: e.summary[lang],
  }
}

function formatUpdated(iso: string, isFr: boolean): string {
  const d = new Date(`${iso}T00:00:00Z`)
  return d.toLocaleDateString(isFr ? 'fr-FR' : 'fr-HT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function BlockView({ block, lang }: { block: Block; lang: 'fr' | 'ht' }) {
  switch (block.kind) {
    case 'h2':
      return (
        <h2 className="mt-11 flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-foreground sm:mt-12 sm:text-[0.8125rem] sm:tracking-[0.2em]">
          <span aria-hidden className="h-2.5 w-2.5 shrink-0 bg-national" />
          {block[lang]}
        </h2>
      )
    case 'p':
      return (
        <p className="mt-5 text-[1rem] leading-[1.75] text-foreground sm:text-[1.0625rem] sm:leading-[1.7]">
          {block[lang]}
        </p>
      )
    case 'list':
      return (
        <ul className="mt-5 space-y-3">
          {block[lang].map((item, i) => (
            <li
              key={i}
              className="relative pl-6 text-[1rem] leading-[1.75] text-foreground sm:text-[1.0625rem] sm:leading-[1.7]"
            >
              <span
                aria-hidden
                className="absolute left-0 top-[0.7em] h-1.5 w-1.5 bg-primary"
              />
              {item}
            </li>
          ))}
        </ul>
      )
    case 'cite':
      // The quotation is the evidence for the paragraph above it, so it
      // links into the corpus rather than merely naming the article.
      // The tint carries the block on its own — no left rule.
      return (
        <figure className="mt-7 bg-lavender/60 px-5 py-5 sm:px-7 sm:py-6">
          <Quote aria-hidden className="h-4 w-4 text-primary" />
          <blockquote className="mt-3 font-serif text-[1rem] italic leading-[1.65] text-foreground sm:text-[1.0625rem]">
            « {block[lang]} »
          </blockquote>
          <figcaption className="mt-3 text-sm">
            <Link
              href={block.href}
              className="font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {block.ref}
            </Link>
          </figcaption>
        </figure>
      )
    case 'note':
      return (
        <aside className="mt-7 border border-border bg-muted/60 px-5 py-4 text-[0.9375rem] leading-[1.65] text-foreground">
          {block[lang]}
        </aside>
      )
  }
}

export default async function Page({ params }: Params) {
  const { slug } = await params
  const explainer = getExplainer(slug)
  if (!explainer) notFound()

  const t = await getT()
  const isFr = t.language === 'fr'
  const lang: 'fr' | 'ht' = isFr ? 'fr' : 'ht'
  const related = explainer.related
    .map((s) => getExplainer(s))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))

  return (
    <div className="min-h-screen bg-background">
      <StandardPageHeader
        title={explainer.title[lang]}
        subtitle={explainer.summary[lang]}
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Comprendre' : 'Konprann', href: '/comprendre' },
          { label: explainer.title[lang] },
        ]}
      />

      {/* Near the full content column, as asked. Worth knowing what it
          costs: at 17px a 1100px line runs about 130 characters, where
          the eye tracks roughly 65–75 comfortably, so the return sweep
          gets harder on long paragraphs. Narrow this one value back to
          max-w-3xl to trade the width for the measure. */}
      <article className="container max-w-6xl py-14 lg:py-20">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          {isFr ? 'Mis à jour le' : 'Mizajou nan dat'}{' '}
          <time dateTime={explainer.updated}>
            {formatUpdated(explainer.updated, isFr)}
          </time>
        </p>

        {/* Said in Kreyòl only, because it is the Kreyòl reader who needs
            to know. Passing an unreviewed translation off as settled on a
            legal corpus would be worse than the inconvenience of saying so. */}
        {!isFr && !explainer.htReviewed && (
          <aside className="mt-6 border border-border bg-muted/60 px-5 py-4 text-[0.9375rem] leading-[1.65] text-foreground">
            Tradiksyon kreyòl sa a se yon bouyon: yon moun ki pale kreyòl poko
            reli l. Vèsyon fransè a se li ki referans pou kounye a.
          </aside>
        )}

        <div className="mt-8">
          {explainer.body.map((block, i) => (
            <BlockView key={i} block={block} lang={lang} />
          ))}
        </div>

        {related.length > 0 && (
          <nav
            aria-label={isFr ? 'À lire ensuite' : 'Pou li apre'}
            className="mt-16 border-t border-border pt-8"
          >
            <h2 className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {isFr ? 'À lire ensuite' : 'Pou li apre'}
            </h2>
            <ul className="mt-5 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/comprendre/${r.slug}`}
                    className="group inline-flex items-baseline gap-2 text-[1.0625rem] font-semibold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {r.title[lang]}
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </div>
  )
}
