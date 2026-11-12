'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { BadgeCheck, Search, Sparkles, Unlock } from 'lucide-react'
import { ACCES_RAPIDES_ENTRIES } from '@/components/home/acces-rapides-entries'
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
        {/* Two artworks, one per shape, and never both fetched. These
            are CSS backgrounds rather than <img>: a background image
            is not requested when its element does not render, whereas
            an <img> downloads even inside a hidden parent. The phone
            fetches only the portrait file and the desk only the strip
            — art direction without a wasted byte.

            Why two rather than one: the skyline is 2000×621, a 3.22:1
            strip built for a band. A phone band is about 375×300,
            which is 1.25:1, and the strip cropped to that keeps a
            third of the drawing. The court drawing is cut to 1.25:1
            exactly, so on a phone `cover` crops nothing at all; the
            same drawing across a desk-width band would show its sky
            and little else.

            Both now show in dark mode too, as the same file and with
            no treatment of any kind — the owner's call, made against
            a preview of the alternative.

            The note here used to say they stayed light-only because
            no dark variant of either file exists. True, and the wrong
            conclusion: dark mode got an empty 312px band at every
            width. An inversion was tried in between (both files are
            monochrome blue line drawings, RGB 112-208, so
            `invert(1) hue-rotate(180deg)` turned them into pale line
            on dark without wrecking them) and rejected. The drawing
            is the drawing; it keeps its own field colour in both
            themes and reads as a plate laid on the dark band. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 select-none"
        >
          {/* No `dark:hidden` and no filter. The mask below stays a
              sibling rather than a child: it was moved out when this
              wrapper briefly carried a filter, and it belongs out
              here anyway — a mask is not part of the artwork. */}
          <div>
            {/* Phone: the Cour de cassation with Justitia before it.
                The box is 80vw so the drawing grows with the viewport,
                capped at 19rem so it cannot run away on a 600–767px
                tablet where 80vw would be 490px of band.
                The file is 950×760, cut to the band's own 1.25:1 and
                large enough that a 375px phone at 2x (750×600) is
                served without upscaling.
                It is cropped close on purpose. The full drawing is a
                wide architectural scene, and at 204px of visible band
                — what is left once the card covers its lower half —
                the building and the figure were thumbnails. This crop
                drops the outer palms, most of the sky and the
                lettering beneath the drawing, and brings the portico
                and the figure up to a size that reads at arm's
                length. */}
            {/* `bg-top`, not `bg-center`. At 375px the band and the
                file share the same 1.25:1, so nothing is cropped and
                the choice does not show. It shows from about 400px up,
                where the band grows wider than the file and `cover`
                has to trim 40px of height: centred, it took 20 of
                those off the top and cut into her raised arm and the
                scales. Anchored to the top it takes them all off the
                bottom instead — which the card covers anyway. */}
            <div className="h-[min(80vw,19rem)] w-full bg-[url('/hero-justice.webp')] bg-cover bg-top bg-no-repeat md:hidden" />
            {/* Desk. 31.05vw is the strip's own ratio, so the box
                matches the artwork and `cover` crops nothing below the
                35rem cap. */}
            <div className="hidden h-[min(31.05vw,35rem)] w-full bg-[url('/hero-skyline.webp')] bg-cover bg-bottom bg-no-repeat md:block" />
          </div>
          {/* Each artwork carries its own field colour, so its top
              edge would otherwise cut a line across the band. It
              earns its keep twice over in dark mode, where that edge
              is pale artwork meeting a near-black band: the fade
              from `--band` is what keeps it from reading as a hard
              rule across the hero. */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-band to-transparent" />
        </div>

        {/* The band's bottom padding is what makes room for the
            artwork: the art is anchored to the band's floor, so the
            padding has to equal its height. Below md that is
            Justitia's box less 12px, from md the strip's own. */}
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
            Between md and lg the strip shows but the lg padding has
            not kicked in, so that range keeps the old fixed 12rem. */}
        <div className="container relative z-10 pb-[calc(min(80vw,19rem)-0.75rem)] pt-6 md:pb-[12rem] md:pt-16 lg:pb-[calc(min(31.05vw,35rem)+1.75rem)] lg:pt-8">
          {/* The h1, carried by assistive tech only — the restore the
              note below predicted, taken after an audit found the page
              had no `h1` at all and its outline opened on the `h2` of
              Accès rapides. `sr-only` costs nothing visually: the
              owner's decision was about the headline's pixels, and
              those are unchanged. A screen-reader user and a search
              engine get the page's subject; a sighted reader sees the
              band exactly as before. */}
          <h1 className="sr-only">
            {t('home.hero.tagline', {
              fallback: 'Le droit haïtien, en accès libre.',
            })}
          </h1>
          {/* No visible headline. The owner's call, after Legifrance: the band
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
        {/* Half the card sits on the artwork — the owner's rule — and
            that is two numbers because the card is two heights. Below
            md it holds the field and the claims and measures 190px on
            a 375px phone (216px at 320, where the claims wrap), so
            96px is the half. From md the Accès-rapides row is back
            inside it and it measures 256px, so 128px is.

            THE NUMBERS ARE FIXED AND THE CARD IS NOT. Re-measure both
            whenever its contents change. They have drifted twice
            already: moving the link and claims inside grew the card by
            8px, and taking the Accès-rapides row out shrank it from
            256px to 188px — which silently turned `-mt-32` into 68% of
            the card rather than the half it was written to be.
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
        <div className="relative z-10 mx-auto -mt-24 max-w-[61.75rem] xl:max-w-[85.69%] rounded-md border border-border bg-card px-5 py-5 sm:px-10 sm:py-8 md:-mt-32">
          {/* One row at every width. It used to stack below sm, which
              put a full-width button under the field and cost 56px of
              a phone hero for a word the magnifier already says. */}
          <form
            onSubmit={onSubmit}
            className="flex flex-row items-stretch overflow-hidden rounded-md border border-foreground/45 bg-card transition-shadow focus-within:ring-2 focus-within:ring-ring"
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
              className="h-14 min-w-0 flex-1 bg-transparent px-5 text-base text-foreground outline-none placeholder:text-muted-foreground sm:h-[60px] sm:text-[1rem]"
            />
            <button
              type="submit"
              // `ring-primary-foreground`: --ring is byte-identical to
              // --primary, so an inset ring in it measured 1.00:1
              // against this button's own fill.
              //
              // A 56px square below sm, the word from sm up. The
              // square is above the 44px touch minimum, and the word
              // is kept rather than dropped: a magnifier is one of the
              // few icons a reader does not have to learn, but it
              // tells a screen reader nothing, so `sr-only` carries
              // the label where the glyph stands alone.
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center border-l border-foreground/20 bg-primary text-sm font-bold uppercase tracking-[0.09em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground sm:h-[60px] sm:w-auto sm:px-7"
            >
              {/* Two spans rather than `sr-only sm:not-sr-only`. That
                  pair was tried and measured: `not-sr-only` did not
                  win over `sr-only`, so from sm up the icon was hidden
                  AND the label stayed off-screen, leaving an empty
                  57px box where the primary action should be. */}
              <Search className="size-5 shrink-0 sm:hidden" aria-hidden />
              <span className="sr-only sm:hidden">
                {t('home.hero.searchButton', { fallback: 'Rechercher' })}
              </span>
              <span className="hidden sm:inline">
                {t('home.hero.searchButton', { fallback: 'Rechercher' })}
              </span>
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
              <span className="inline-flex items-center gap-2 text-[0.75rem] font-medium text-muted-foreground">
                <Unlock className="h-4 w-4 shrink-0" aria-hidden />
                {t('home.hero.badgeOpen', { fallback: 'Accès libre' })}
              </span>
              <span className="inline-flex items-center gap-2 text-[0.75rem] font-medium text-muted-foreground">
                <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden />
                {t('home.hero.badgeVerified', {
                  fallback: 'Sources vérifiées',
                })}
              </span>
            </div>
          </div>

          {/* Accès rapides, from md up only.
              On a desk this row is fine and stays exactly as it was:
              a label and four links on one line inside the card. On a
              phone it wrapped into a centred 1/2/1 pyramid — four
              links, four different widths, no shared edge, 269px of
              content in a 335px card — and it cost 182px, which is
              30% of the hero. Below md it therefore renders as
              `AccesRapidesSection` instead, from the same list.
              `hidden md:flex`, matching the artwork's breakpoint, so
              the phone layout is one story and not two. */}
          <nav
            aria-label={t('home.hero.entriesLead', {
              fallback: 'Accès rapides',
            })}
            className="mt-5 hidden flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:mt-6 md:flex"
          >
            <span className="text-sm text-muted-foreground">
              {t('home.hero.entriesLead', { fallback: 'Accès rapides' })}
            </span>
            {ACCES_RAPIDES_ENTRIES.map((entry) => (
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
