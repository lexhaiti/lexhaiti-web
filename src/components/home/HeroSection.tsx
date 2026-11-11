'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { BadgeCheck, Sparkles, Unlock } from 'lucide-react'
import { useT } from '@/i18n/useT'

/**
 * Landing hero.
 *
 * A tinted band carrying line art, with the search card straddling its
 * lower edge — the structure Legilux uses on the Luxembourg Journal
 * officiel, which is the only one of the four reference gazettes
 * (Legilux, legislation.gov.uk, Normattiva, EUR-Lex) that has a
 * designed hero at all. The other three open on a search strip.
 *
 * Two of those borrowed ideas are load-bearing, and both are answers to
 * a failure this hero actually had:
 *
 *   • LINE ART, NOT A PHOTOGRAPH. The previous backdrop was a
 *     dark-ground image at 26% over white, which rendered as two grey
 *     vertical slabs with cropped fragments in them — read by a visitor
 *     as "the image failed to load". Flat strokes have no ground to
 *     show through, so they cannot do that at any opacity or crop.
 *
 *   • AN OPAQUE CARD. The old wash was fully opaque only across
 *     17–83% of the viewport, so at 768px the label, the advanced link
 *     and the right-hand trust chip sat on bare photograph; composited
 *     and measured, one chip came out at 3.66:1 against a 4.5:1
 *     requirement. A card makes that impossible by construction rather
 *     than by tuning gradient stops.
 *
 * What is deliberately NOT borrowed: Legilux's navy rule and downward
 * chevron under the card, its fully-rounded pills, and its quick-access
 * row of categories. Ours carries four named documents instead, because
 * the categories — Constitution, Codes, Lois, Moniteur, Jurisprudence —
 * are the header navigation word for word, and a shortcut that repeats
 * the navigation is not a shortcut.
 */

/** Four named texts, not the five categories the header already lists.
 *  Only the Constitution is a single document; the three codes are
 *  bodies of law, so they resolve to their filtered list. */
const ENTRIES = [
  {
    key: 'constitution',
    href: '/loi/constitution-1987',
    fallback: 'Constitution de 1987',
  },
  {
    key: 'civil',
    href: '/lois?category=code&code_subcategory=code_civil',
    fallback: 'Code civil',
  },
  {
    key: 'penal',
    href: '/lois?category=code&code_subcategory=code_penal',
    fallback: 'Code pénal',
  },
  {
    key: 'travail',
    href: '/lois?category=code&code_subcategory=code_travail',
    fallback: 'Code du travail',
  },
]

export default function HeroSection() {
  const { t } = useT()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [showHint, setShowHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const goSearch = (raw: string) => {
    const q = raw.trim()
    if (!q) {
      // Submitting empty used to `return` in silence, so the page's
      // primary control did nothing and said nothing.
      setShowHint(true)
      inputRef.current?.focus()
      return
    }
    router.push(`/recherche?q=${encodeURIComponent(q)}`)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    goSearch(query)
  }

  return (
    <section className="relative w-full bg-background pt-20">
      {/* ── Tinted band ──
          Its bottom padding is deeper than the card's pull-up, so the
          band's edge lands near the card's midline and the card sits
          half on tint, half on paper. */}
      <div className="relative overflow-hidden bg-band">
        {/* A CSS background, not an <img>: the layer is `display:none`
            below md, and a background-image is never fetched when its
            element does not render, whereas an <img> downloads even
            inside a hidden parent. Phones get none of this file. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden select-none md:block"
        >
          <div className="dark:hidden">
            <div className="h-[min(31.05vw,35rem)] w-full bg-[url('/hero-skyline.webp')] bg-cover bg-bottom bg-no-repeat" />
            {/* The artwork carries its own field colour, so its top
                edge would otherwise cut a line across the band. */}
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-band to-transparent" />
          </div>
        </div>

        {/* Mobile padding is much tighter than the desktop figure: the
            skyline is hidden below md, so the band only has to clear
            the title plus the card's pull-up. Left at the desktop
            values the hero measured 110% of a 812px viewport and put
            the Moniteur band 80px below the fold. */}
        {/* The bottom padding tracks the artwork instead of being a
            fixed figure. The strip is 2000×621 and spans the full
            width, so its height is always 31.05vw — a fixed rem value
            worked at 1440 and let the drawing run 80px through the
            headline at 1920, because the art grows with the viewport
            and rem does not. `calc(31.05vw + 1.75rem)` keeps a 28px gap
            at every width.
            Capped at 35rem from ~1803px up. Uncapped it reached
            790px on a 2560px display and swallowed the page. Past the
            cap the box is wider than the artwork's own ratio, so the
            fill is `cover` + `bg-bottom` rather than `100% 100%`: the
            sky is cropped, the street line stays put. Below the cap
            the box matches 2000×621 exactly and `cover` crops nothing.
            BOTH numbers come from the asset: this one and the height
            of the box below. Swap the artwork and both have to be
            recomputed from its real dimensions — the previous strip
            was 2000×496 and used 24.8vw.
            Below lg the artwork is hidden, so those paddings stay
            tight. */}
        <div className="container relative z-10 pb-[6.5rem] pt-6 sm:pb-[12rem] sm:pt-16 lg:pb-[calc(min(31.05vw,35rem)+1.75rem)] lg:pt-8">
          {/* No headline. The owner's call, after Legifrance: the band
              carries the artwork, and the search field states the
              purpose better than a sentence above it does. Dropping it
              takes another ~73px off the hero at desktop and ~76px on
              a phone. `home.hero.tagline` stays in both catalogues.

              The cost is real and worth writing down: this page now
              has no `h1`, so the heading outline starts at the `h2` of
              `Publié récemment` and a search engine picks the page's
              title itself. If indexing weakens, the first thing to try
              is putting the `h1` back with `sr-only` — same pixels,
              same look, heading restored. */}
          {/* No subline. It listed the four shelves — Constitution,
              codes, lois, Moniteur — which the Accès rapides links
              directly below name as actual documents, so it was a
              table of contents written twice. Dropping it takes ~49px
              off the hero at desktop and ~42px on a phone, which is
              the whole reason it went: the band was reading as tall
              rather than as an index. The string stays in both
              catalogues as `home.hero.heroSubline`. */}
        </div>
      </div>

      {/* ── The card, straddling the band's edge ── */}
      <div className="container">
        {/* `lg:-mt-32` is half the card's rendered height (256px), which
            is what puts the band's edge on its midline. The pull is a
            fixed value, so it has to be re-checked whenever the card's
            contents change — moving the link and claims inside grew it
            by 8px and the straddle drifted to 101/155. On phones the
            card is far taller and a true midline would drag it over the
            headline, so the smaller overlap there is deliberate.
            From xl up the card is a share of the page rather than a
            width: 85.69% of the container's content box — the
            container minus its own padding, not its border box. The
            figure is calibrated, not chosen: at 1280 the content box
            is 1153px wide and 85.69% of it is 988px, the width the
            owner set by hand. It was 82.25% while the gutter was
            32px; widening the gutter to 56px narrowed the content box
            and took the card down to 948, so the percentage had to be
            re-derived. Change the gutter again and this number needs
            the same treatment.
            It is deliberately inset from the gutter that the logo,
            the navigation and the footer sit on. Flush was tried and
            rejected: edge-to-edge the card covered the drawing's
            bottom third across the full width, leaving 64px of it at
            each side, and the search field stopped reading as an
            object sitting on the band. The inset is what lets the
            artwork frame it. */}
        <div className="relative z-10 mx-auto -mt-20 max-w-[61.75rem] xl:max-w-[85.69%] rounded-md border border-border bg-card px-5 py-5 sm:-mt-24 sm:px-10 sm:py-8 lg:-mt-32">
          <form
            onSubmit={onSubmit}
            className="flex flex-col overflow-hidden rounded-md border border-foreground/45 bg-card transition-shadow focus-within:ring-2 focus-within:ring-ring sm:flex-row sm:items-stretch"
          >
            <label htmlFor="hero-search" className="sr-only">
              {t('home.hero.corpusLabel', {
                fallback: 'Rechercher dans le corpus',
              })}
            </label>
            <input
              ref={inputRef}
              id="hero-search"
              type="search"
              aria-describedby={showHint ? 'hero-search-hint' : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                if (showHint) setShowHint(false)
              }}
              placeholder={t('home.hero.corpusPlaceholder', {
                fallback: 'Article 1382 · Code civil',
              })}
              className="h-14 w-full min-w-0 bg-transparent px-5 text-base text-foreground outline-none placeholder:text-muted-foreground sm:h-[60px] sm:flex-1 sm:text-[1.0625rem]"
            />
            <button
              type="submit"
              // `ring-primary-foreground`: --ring is byte-identical to
              // --primary, so an inset ring in it measured 1.00:1
              // against this button's own fill.
              className="inline-flex h-14 w-full shrink-0 items-center justify-center border-t border-foreground/20 bg-primary px-7 text-sm font-bold uppercase tracking-[0.09em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground sm:h-[60px] sm:w-auto sm:border-l sm:border-t-0"
            >
              {t('home.hero.searchButton', { fallback: 'Rechercher' })}
            </button>
          </form>

          {showHint && (
            <p
              id="hero-search-hint"
              role="status"
              className="mt-2.5 text-sm text-muted-foreground"
            >
              {t('home.hero.emptyHint', {
                fallback:
                  'Entrez un mot, un numéro d’article ou une référence du Moniteur.',
              })}
            </p>
          )}

          {/* The power-user route and the two claims, inside the card
              and on one line. Both are plain text now: as a bordered
              button directly above two muted labels, the link made the
              claims read as a second row of controls — and "Sources
              vérifiées" is the product's whole differentiator, so
              having it look like a disabled button was backwards. */}
          {/* Centred, not space-between. The hero is centred on every
              other line, and at 980px wide a space-between row put the
              link and the claims ~700px apart — far enough that they
              stopped reading as one row and the claims started reading
              as a status bar. The weight and colour difference (navy
              bold against muted) is what separates the action from the
              facts; it does not need distance to do it.
              `gap-9` outside against the claims' own `gap-x-6` inside,
              so the grouping is legible: the pair binds tighter to
              each other than either does to the link. */}
          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-9">
            <Link
              href="/recherche/avancee"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-md text-sm font-bold text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="sm:hidden">
                {t('home.hero.advancedSwitchShort', {
                  fallback: 'Recherche avancée',
                })}
              </span>
              <span className="hidden sm:inline">
                {t('home.hero.advancedSwitch', {
                  fallback: 'Passer en recherche avancée',
                })}
              </span>
              {/* The IA mark, icon only at the owner's call. The word
                  is kept for assistive tech rather than dropped: the
                  sparkle tells a sighted visitor this route is the AI
                  one and tells a screen-reader user nothing at all, so
                  `search.aiShort` stays in the accessible name.
                  `size-4`, not `h-4 w-4`, out of habit from the
                  specificity trap this codebase has hit twice. */}
              <Sparkles className="size-4 shrink-0" aria-hidden />
              <span className="sr-only">
                {t('search.aiShort', { fallback: 'IA' })}
              </span>
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-muted-foreground">
                <Unlock className="h-4 w-4 shrink-0" aria-hidden />
                {t('home.hero.badgeOpen', { fallback: 'Accès libre' })}
              </span>
              <span className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-muted-foreground">
                <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
                {t('home.hero.badgeVerified', {
                  fallback: 'Sources vérifiées',
                })}
              </span>
            </div>
          </div>

          <nav
            aria-label={t('home.hero.entriesLead', {
              fallback: 'Accès rapides',
            })}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:mt-6"
          >
            <span className="text-sm text-muted-foreground">
              {t('home.hero.entriesLead', { fallback: 'Accès rapides' })}
            </span>
            {ENTRIES.map((entry) => (
              <Link
                key={entry.key}
                href={entry.href}
                className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:bg-lavender hover:text-lavender-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t(`home.hero.entries.${entry.key}`, {
                  fallback: entry.fallback,
                })}
              </Link>
            ))}
          </nav>
        </div>

        {/* The card is the last thing in the hero now; this is just the
            band's floor before the next section.
            Half of what it was. Every section on this page sits in an
            80px rhythm, so this floor plus the next section's own top
            padding put 160px between the search field and "Publie
            recemment" — the gap was being paid twice. The card is a
            free-standing object, not a section of its own, and does not
            need the full interval on both sides. 120px now. */}
        <div aria-hidden className="pb-6 sm:pb-10" />
      </div>
    </section>
  )
}
