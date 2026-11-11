import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'
import { EXPLAINERS } from '@/content/comprendre'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const isFr = language === 'fr'
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/comprendre' },
    title: isFr ? 'Comprendre le droit haïtien' : 'Konprann dwa ayisyen an',
    description: isFr
      ? 'Six repères pour lire le corpus : entrée en vigueur, hiérarchie des textes, citation, Journal officiel, pratique éditoriale, textes abrogés.'
      : 'Sis repè pou li korpis la : antre an vigè, yerachi tèks yo, sitasyon, Jounal ofisyèl, pratik editoryal, tèks abwoje.',
  }
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'

  return (
    <div className="min-h-screen bg-background">
      <StandardPageHeader
        title={isFr ? 'Comprendre le droit haïtien' : 'Konprann dwa ayisyen an'}
        subtitle={
          isFr
            ? "Avant de chercher un texte, il aide de savoir ce qui le rend obligatoire, qui l'a pris et où il a paru."
            : 'Anvan ou chèche yon tèks, li itil pou w konnen sa ki rann li obligatwa, kiyès ki pran l ak ki kote li parèt.'
        }
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Comprendre' : 'Konprann' },
        ]}
      />

      {/* A numbered list, not a card grid: these are meant to be read in
          order, and the numbers say so without a sentence of instruction. */}
      <div className="container max-w-4xl py-16 lg:py-20">
        <ol className="divide-y divide-border border-y border-border">
          {EXPLAINERS.map((e, i) => (
            <li key={e.slug}>
              <Link
                href={`/comprendre/${e.slug}`}
                className="group flex items-baseline gap-5 py-6 transition-colors hover:bg-lavender/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-8 sm:px-3"
              >
                <span
                  aria-hidden
                  className="shrink-0 text-[0.6875rem] font-bold tabular-nums tracking-widest text-muted-foreground"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-xl">
                    {e.title[isFr ? 'fr' : 'ht']}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                    {e.summary[isFr ? 'fr' : 'ht']}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="mt-1 hidden h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                />
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
          {isFr
            ? "Ces pages expliquent comment lire le corpus. Elles ne constituent pas un conseil juridique, et en cas de divergence avec Le Moniteur, c'est Le Moniteur qui fait foi."
            : 'Paj sa yo eksplike kijan pou li korpis la. Yo pa konstitye yon konsèy jiridik, e si gen yon diferans ak Le Moniteur, se Le Moniteur ki fè fwa.'}
        </p>
      </div>
    </div>
  )
}
