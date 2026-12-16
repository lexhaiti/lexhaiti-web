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
// NOTE ON DESTINATIONS: every link here resolves somewhere of its own.
// The aside used to be the four-entry "Plus d'aide", of which three —
// the FAQ, the glossary and the citation guide — all pointed at
// /a-propos. Three distinct promises, one page, and a reader who
// clicked two of them landed in the same place twice. The glossary does
// not exist, and the citation guide already does: it is the explainer
// in column one.
//
// It is "Plus d'aide" again, as on the reference, carrying only
// destinations that exist. "À propos", "Soutenir" and the rest moved
// out because the header and the footer already hold them, and a third
// copy on the same screen is not a third route, it is noise.
//
// The FAQ and the glossary shipped as part of the same change that put
// them back in this list, which is the only honest order to do it in:
// the link and the page it promises arrive together. The citation
// guide is still absent on purpose — it is the explainer in column
// one, and listing it twice would be the original mistake again.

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
  { key: 'faq', href: '/faq', fallback: 'Questions fréquentes' },
  {
    key: 'glossaire',
    href: '/glossaire',
    fallback: 'Glossaire des termes juridiques',
  },
  {
    key: 'advancedSearch',
    href: '/recherche/avancee',
    fallback: 'Recherche avancée',
  },
  { key: 'report', href: '/contact', fallback: 'Signaler une erreur' },
]

// The padding is not decoration. At leading-6 with none, these links
// were 24 CSS px tall: level with WCAG 2.2 AA's floor and well under
// the 44 every touch guideline asks for. 10px top and bottom makes
// the target 44, and because the gap shrinks to match, it leaves MORE
// white between the lines than the old 16px gap did. Calmer list,
// bigger targets, same ink.
const LINK_CLASS =
  'block py-2.5 text-sm font-medium leading-6 text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export default async function UnderstandingSection() {
  const t = await getT()
  const label = (e: Entry) =>
    t(`home.understanding.links.${e.key}`, { fallback: e.fallback })

  // A panel, not a section. It shares the "Actualités" band now — both
  // halves of that band answer "what should I do next", so two bands
  // put a seam through one thought. The band, its container and its
  // padding belong to ActualitesSection, which renders this.
  return (
    <div>
      <div className="flex flex-col overflow-hidden rounded-md border border-border lg:flex-row">
        {/* Main — two link columns on paper */}
        <div className="flex-1 bg-card px-7 py-9 sm:px-10 sm:py-11">
          {/* `text-balance`: at 390px this wrapped to two lines with the
              second a third as wide as the first, which the detector
              flags and the eye reads as a dangling word. The `sm:`
              variant went with it — it set 1.75rem, which is what
              `text-2xl` already is in this scale, so it restated the
              base in an arbitrary value. */}
          <h2 className="text-balance text-2xl font-black tracking-[-0.02em] text-foreground">
            {t('home.understanding.title', {
              fallback: 'Comprendre le droit haïtien',
            })}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-x-12 gap-y-1 sm:grid-cols-2">
            <div className="flex flex-col gap-0.5">
              {COLUMN_ONE.map((e) => (
                <Link key={e.key} href={e.href} className={LINK_CLASS}>
                  {label(e)}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-0.5">
              {COLUMN_TWO.map((e) => (
                <Link key={e.key} href={e.href} className={LINK_CLASS}>
                  {label(e)}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Aside — the tinted "more help" column. `--panel`, the same
            fill the "récemment ajouté ou modifié" aside uses, so the
            two asides on the page are recognisably the same kind of
            thing. Not `--band`: that is the surface underneath it now,
            and the column would dissolve into it. */}
        <aside className="bg-panel px-7 py-9 sm:px-10 sm:py-11 lg:w-[22rem] lg:shrink-0">
          {/* `text-balance`: at 390px this wrapped to two lines with the
              second a third as wide as the first, which the detector
              flags and the eye reads as a dangling word. The `sm:`
              variant went with it — it set 1.75rem, which is what
              `text-2xl` already is in this scale, so it restated the
              base in an arbitrary value. */}
          <h2 className="text-balance text-2xl font-black tracking-[-0.02em] text-foreground">
            {t('home.understanding.moreHelp', { fallback: 'Plus d’aide' })}
          </h2>
          <div className="mt-5 flex flex-col gap-0.5">
            {MORE_HELP.map((e) => (
              <Link key={e.key} href={e.href} className={LINK_CLASS}>
                {label(e)}
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
