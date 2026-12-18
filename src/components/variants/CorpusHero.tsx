'use client'

// VARIANTS 3, 6 AND 7 — LE CORPUS. Development only.
//
// An instrument rather than a shop window. The premise: a reader who
// comes back a second time is not being persuaded any more, they are
// working, and the page should behave like the tool they came for. So
// the field is the largest object on the page by a wide margin, and
// nothing is rounded, filled or shaded that does not have to be.
//
// Two skins share this component. Variant 3 is the light one — cool
// near-white rather than the warm paper of L'Imprimé, because this is a
// working surface and not a printed sheet. Variant 7 is the dark
// original, kept one key away for comparison.
//
// Gold appears exactly once, on the rule under the field, and it means
// "this is the live, published corpus" — the brand's own rule that gold
// is status and never decoration.
//
// There is deliberately nothing under the field but the second door to
// advanced search. A row of named texts used to sit there; it said the
// same thing as AccesRapidesSection and ExplorerSection immediately
// below, and a hero that repeats the next section makes the reader read
// the same offer twice.

import Link from 'next/link'
import { Search } from 'lucide-react'

import { useT } from '@/i18n/useT'
import { RACCOURCIS } from './raccourcis'
import { useHeroSearch } from './useHeroSearch'

/* Four cells across and four down, a bracket rather than a block.
   Each cell holds a rosette: a ring and four petals on the axes,
   which is the simplest figure that still reads as ornament rather
   than as a grid. One stroke weight throughout — the craft floor's
   rule for an icon set holds for this too. */
function CornerOrnament() {
  const zellen: Array<[number, number]> = []
  for (let x = 0; x < 4; x += 1) zellen.push([x, 0])
  for (let y = 1; y < 4; y += 1) zellen.push([0, y])
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden focusable="false">
      {zellen.map(([x, y]) => {
        const cx = x * 40 + 20
        const cy = y * 40 + 20
        return (
          <g key={`${x}-${y}`} stroke="currentColor" strokeWidth="1.4">
            {/* Edge to edge, so neighbouring cells share a line and
                the bracket reads as one band rather than as a row of
                separate tiles. */}
            <rect x={x * 40} y={y * 40} width="40" height="40" />
            <circle cx={cx} cy={cy} r="6" />
            <path
              d={`M${cx} ${cy - 17}a8.5 8.5 0 0 1 0 17a8.5 8.5 0 0 1 0 -17`}
            />
            <path
              d={`M${cx} ${cy + 17}a8.5 8.5 0 0 0 0 -17a8.5 8.5 0 0 0 0 17`}
            />
            <path
              d={`M${cx - 17} ${cy}a8.5 8.5 0 0 0 17 0a8.5 8.5 0 0 0 -17 0`}
            />
            <path
              d={`M${cx + 17} ${cy}a8.5 8.5 0 0 1 -17 0a8.5 8.5 0 0 1 17 0`}
            />
          </g>
        )
      })}
    </svg>
  )
}

export default function CorpusHero() {
  const { t } = useT()
  const { query, hint, inputRef, submit, change } = useHeroSearch()

  // The short placeholder at every width, now that the field is 768px
  // rather than the window. The long one needs 610px of the 36px type
  // and 799px with the magnifier and the button beside it, so it no
  // longer fits anywhere; the short one needs 573px and leaves 195px.
  // This retired a `narrow` state, an effect and a matchMedia listener
  // whose only job was choosing between the two — and with it the
  // hydration dance of answering long from the server and swapping
  // after mount. The long string is still the live page's, in
  // HeroSection.

  return (
    <section className="corpus-hero relative w-full overflow-hidden pt-20">
      {/* ── The skyline ──
          The same drawing the production hero carries, as a horizon
          under the working surface — Port-au-Prince behind the desk. On
          the light skin it is blended with `multiply` so the strokes
          sit in the paper; on the dark skin with `screen` so they glow.
          It is the only thing in this variant that is there to be
          looked at rather than used, so it is hidden from the reader
          who is listening. */}
      <div aria-hidden className="corpus-skyline" />

      <div className="container relative z-10 pb-20 pt-14 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
        {/* A plain block box in every variant but 6, where it becomes
            the frosted plate. It carries no styles of its own and no
            margins, so the layout variants 3, 5 and 7 were measured
            with is the layout they still have. */}
        <div className="corpus-plate">
          {/* THE CORNER, and only the framed hero draws it. Two
              brackets of cells, the left one authored and the right
              one the same drawing turned over.

              Said plainly: this ornament has no source in the brand.
              The owner's comparison board shows a tile pattern in
              these corners and the pattern on it was invented by
              whatever drew the board; nothing in LexHaïti's own
              material carries it. It is drawn here rather than copied
              — a bracket of four cells by four, a rosette inside
              each, one stroke weight, the house blue at a third of
              its strength — and it is the one element in these three
              heroes that answers to nothing but the picture she
              showed. The framed hero is the one put up to be turned
              down; if it survives, the ornament is the first thing
              that should be drawn properly.

              `aria-hidden`: it says nothing a reader needs. */}
          <span aria-hidden className="corpus-corner corpus-corner-start">
            <CornerOrnament />
          </span>
          <span aria-hidden className="corpus-corner corpus-corner-end">
            <CornerOrnament />
          </span>

          {/* The welcome, in one piece or in two.

              The band hero sets it as the single sentence it has
              always been. The two centred heroes cut it at its comma
              — the welcome over a line of its own, the description
              under it — because that is what the owner's board shows,
              and because a centred line of 60 characters reads badly
              where a left-aligned one reads well. The halves are the
              sentence's own words; `corpusTitleShort` and
              `corpusSubtitle` were cut from it, not written.

              Both are rendered and CSS shows one. Hidden with
              `display: none`, so the reader on a screen reader hears
              the welcome once and not twice. */}
          <h1 className="corpus-title text-balance">
            <span className="corpus-title-long">
              {t('home.hero.corpusTitle')}
            </span>
            <span className="corpus-title-short">
              {t('home.hero.corpusTitleShort', {
                fallback: 'Bienvenue sur LexHaïti',
              })}
            </span>
          </h1>
          <p className="corpus-subtitle">
            {t('home.hero.corpusSubtitle', {
              fallback: 'Bibliothèque numérique du droit haïtien',
            })}
          </p>

          <form onSubmit={submit} className="corpus-form" role="search">
            {/* Visible, and still the field's accessible name: a label
              that only screen readers can see is a label the sighted
              reader has to guess at from a placeholder that vanishes
              the moment they type.

              It used to read RECHERCHER DANS LE CORPUS in tracked
              capitals — the third time in 90px that the page said the
              word "rechercher", after the heading and before the
              button. A sentence in the ordinary alphabet says
              something the other two do not: what may be typed in
              here. */}
            <label htmlFor="corpus-search" className="corpus-field-label">
              {/* Two sentences, one shown. The band hero says what may
                be typed; the two centred heroes name the house over
                the bar, the way the board the owner showed does. The
                stylesheet picks, and the one it does not pick is
                `display: none` — out of the page and out of the
                accessible name both. */}
              <span className="corpus-label-lead">
                {t('home.hero.corpusLabelLead')}
              </span>
              <span className="corpus-label-site">
                {t('home.hero.corpusLabelSite', {
                  fallback: 'Rechercher sur LexHaïti',
                })}
              </span>
            </label>

            <div className="corpus-field">
              {/* The magnifier used to stand at the head of the line as
                decoration, and it already stepped aside on a narrow
                frame — where it reappeared inside the button, "the
                control rather than an ornament beside it". That is now
                true at every width: one magnifier, on the thing that
                does the searching. Légifrance's bar does the same, and
                it is the reason their line reads as one object. */}
              <input
                ref={inputRef}
                id="corpus-search"
                type="search"
                value={query}
                onChange={change}
                placeholder={t('home.hero.corpusPlaceholderExamples', {
                  fallback: 'Exemple : article 1382, Code civil',
                })}
                autoComplete="off"
                aria-describedby={hint ? 'corpus-hint' : undefined}
                className="corpus-input"
              />
              {/* Magnifier first, then the word — the reading order of
                every search button that has both, Légifrance's
                included. Below 640px the word is there for the screen
                reader only and the icon is the whole button, which is
                why it keeps its own 44px floor. */}
              <button type="submit" className="corpus-submit">
                <Search aria-hidden className="size-5" />
                {/* Two spans and not one `sm:not-sr-only`: that utility
                  generates no rule in this build, so the word stayed
                  clipped at 1512 and the button was a magnifier in a
                  navy square. Measured, not assumed — the span was
                  1x1px with `clip: rect(0,0,0,0)`. */}
                <span className="sr-only sm:hidden">
                  {t('home.hero.searchButton')}
                </span>
                <span className="hidden sm:inline">
                  {t('home.hero.searchButton')}
                </span>
              </button>
            </div>

            {hint && (
              <p id="corpus-hint" role="alert" className="corpus-hint">
                {t('home.hero.emptyHint')}
              </p>
            )}
          </form>

          {/* The second door, and the only other thing on the line.

              The link lost two words and an arrow. "Passer en recherche
              avancée" named the mechanism — passing from one search to
              another — where "Recherche avancée" names the place; the
              short string was already in both catalogues, unused. The
              arrow said nothing a link does not already say.

              A line of status stood beside it for one round — the
              newest Moniteur date, with the page's only gold — and the
              owner took it out. The plumbing went with it: no fetch on
              the page, no prop through the shell, no string in the
              catalogues. */}
          <div className="corpus-facts">
            {/* The doors get a name, 16.12.2026: "maybe you have like
                quick access as title for the 4 button".

                The string was already here and already said it — the
                nav has carried `entriesLead` as its `aria-label` all
                along, which is the same words read out to a screen
                reader and shown to nobody else. It is a heading now,
                and the nav is named BY it rather than carrying a
                second copy of it. */}
            <p id="corpus-doors-title" className="corpus-doors-title">
              {t('home.hero.entriesLead', { fallback: 'Accès rapides' })}
            </p>
            {/* The five named texts, as pastilles. They sit on the
                line the field leaves behind instead of under it, so
                the hero's height does not move at all — the row was
                already there, carrying one link and a great deal of
                white. */}
            {/* Back where it stood, 16.12.2026: "keep the button under
                the search as they were.. i told you only correct it for
                the mobile version". It spent one round inside the bar at
                every width; on a wide screen that was a change nobody
                asked for, so the bar is as it was and only the phone
                moves it. */}
            <Link href="/recherche/avancee" className="corpus-advanced">
              {t('home.hero.advancedSwitchShort')}
            </Link>
            <nav
              aria-labelledby="corpus-doors-title"
              className="corpus-pastilles"
            >
              {RACCOURCIS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  data-role={'role' in item ? item.role : undefined}
                  className="corpus-pastille"
                >
                  {/* The quotation carries two wordings and every
                      other door one. A narrow plate cannot hold the
                      whole sentence — it used to break off inside
                      « dignité » — so the phone reads a copy that
                      stops after « égaux », and the desk, which has
                      the room, still reads it whole.

                      Both are in the markup and `variants.css` hides
                      one of them with `display: none`, which takes it
                      away from a screen reader too: whichever width
                      this is, exactly one sentence is read out. A
                      `useMediaQuery` would have had the server render
                      one wording and the browser swap it, which is a
                      flash of the wrong line on every first paint. */}
                  {'fallbackShort' in item ? (
                    <>
                      <span className="corpus-pastille-long">
                        {t(`home.hero.entries.${item.key}`, {
                          fallback: item.fallback,
                        })}
                      </span>
                      <span className="corpus-pastille-short">
                        {t(`home.hero.entries.${item.key}Court`, {
                          fallback: item.fallbackShort,
                        })}
                      </span>
                      {/* And a third, for the desk: the whole article,
                          both sentences. 18.12.2026 — "I want the whole
                          article premier". It only fits where the
                          citation has a line of its own, which is
                          ≥1024px, so `variants.css` shows it there and
                          hides the other two. One of the three is read
                          out at any width, never two. */}
                      <span className="corpus-pastille-full">
                        {t(`home.hero.entries.${item.key}Entier`, {
                          fallback: item.fallbackFull,
                        })}
                      </span>
                    </>
                  ) : (
                    t(`home.hero.entries.${item.key}`, {
                      fallback: item.fallback,
                    })
                  )}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
