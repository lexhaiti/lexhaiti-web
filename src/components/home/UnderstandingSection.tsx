// Server Component — no client state.
//
// "Comprendre le droit haïtien" — the orientation block, modelled on the
// pattern legislation.gov.uk uses at the foot of its landing page: two
// columns of plain links on paper, with a grey "more help" column beside
// them, all inside one bordered panel.
//
// It is deliberately the least decorated thing on the page. A reader who
// scrolls this far is not looking to be impressed; they want the answer
// to a specific question about how Haitian law is structured, and a list
// of plain links answers that faster than anything shaped like a feature
// grid.
//
// NOTE ON DESTINATIONS: the six entries of the two first columns now
// resolve to their own explainer under /comprendre. The four under
// "Plus d'aide" still point at /a-propos or /contact — that part of the
// content gap is still open, and the hrefs stay honest about it rather
// than pointing at pages that do not exist.

import Link from 'next/link'
import { getT } from '@/i18n/server'

type Entry = { key: string; href: string; fallback: string }

const COLUMN_ONE: Entry[] = [
  {
    key: 'intoForce',
    href: '/comprendre/entree-en-vigueur',
    fallback: 'Comment une loi entre en vigueur',
  },
  {
    key: 'numbering',
    href: '/comprendre/numerotation-et-citation',
    fallback: 'Comment les textes sont numérotés et cités',
  },
  {
    key: 'typesOfText',
    href: '/comprendre/constitution-lois-decrets',
    fallback: 'Constitution, lois, décrets : quelles différences',
  },
]

const COLUMN_TWO: Entry[] = [
  {
    key: 'moniteur',
    href: '/comprendre/ce-que-publie-le-moniteur',
    fallback: 'Ce que publie Le Moniteur',
  },
  {
    key: 'editorial',
    href: '/comprendre/pratique-editoriale',
    fallback: 'Notre pratique éditoriale et nos délais de mise à jour',
  },
  {
    key: 'abrogated',
    href: '/comprendre/textes-abroges-versions',
    fallback: 'Textes abrogés et versions historiques',
  },
]

const MORE_HELP: Entry[] = [
  { key: 'faq', href: '/a-propos', fallback: 'Questions fréquentes' },
  {
    key: 'glossary',
    href: '/a-propos',
    fallback: 'Glossaire des termes juridiques',
  },
  { key: 'citing', href: '/a-propos', fallback: 'Guide de citation' },
  { key: 'report', href: '/contact', fallback: 'Signaler une erreur' },
]

const LINK_CLASS =
  'block text-[15px] font-medium leading-6 text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export default async function UnderstandingSection() {
  const t = await getT()
  const label = (e: Entry) =>
    t(`home.understanding.links.${e.key}`, { fallback: e.fallback })

  return (
    <section className="w-full bg-background pb-16 lg:pb-20">
      <div className="container">
        <div className="flex flex-col overflow-hidden rounded-md border border-border lg:flex-row">
          {/* Main — two link columns on paper */}
          <div className="flex-1 bg-card px-7 py-9 sm:px-10 sm:py-11">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
              {t('home.understanding.title', {
                fallback: 'Comprendre le droit haïtien',
              })}
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                {COLUMN_ONE.map((e) => (
                  <Link key={e.key} href={e.href} className={LINK_CLASS}>
                    {label(e)}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                {COLUMN_TWO.map((e) => (
                  <Link key={e.key} href={e.href} className={LINK_CLASS}>
                    {label(e)}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Aside — the grey "more help" column */}
          <aside className="bg-muted px-7 py-9 sm:px-10 sm:py-11 lg:w-[22rem] lg:shrink-0">
            <h2 className="text-2xl font-black tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
              {t('home.understanding.moreHelp', { fallback: 'Plus d’aide' })}
            </h2>
            <div className="mt-7 flex flex-col gap-4">
              {MORE_HELP.map((e) => (
                <Link key={e.key} href={e.href} className={LINK_CLASS}>
                  {label(e)}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
