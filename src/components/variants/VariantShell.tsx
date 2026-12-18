'use client'

// The hero workshop. DEVELOPMENT ONLY — rendered by /variantes.
//
// Deliberately undesigned: it is development chrome sitting on top of
// the thing being judged, so it stays a plain dark bar at the foot of
// the window and takes as little of the screen as it can.
//
// ONE DESIGN IS LEFT. Variants 1 to 7 — the live page, Le Corpus and
// its veiled, tuned and glazed cuts, and L'affiche — were the field
// this choice was made in; the choice fell on 'Le seuil' and they are
// gone, at the owner's call. What remains is the skin itself
// (`data-variant='corpus-overlap'`) and the knobs that are still open
// questions: how tall the band, how hard its foot, how much white
// lies over it and what the line work's colour does.
//
// The drawing is no longer one of them. Three files were tried here
// side by side; the owner kept the third and had the other two taken
// out of `public/`, so the list below holds one entry and the bar
// offers no choice to make.
//
// WHAT IS SKINNED IS THE WHOLE PAGE, not just the hero. `children` is
// the production page's own sections — Server Components with their
// own fetches, rendered once and handed in, never forked — and the
// root carries `data-variant` while variants.css restates the design
// tokens those sections already read. So the sections here are the
// sections that ship.

import { useEffect, useRef, useState } from 'react'
import CorpusHero from './CorpusHero'

/* The drawing, and the paper it ends on.

   The paper is the colour of the file's own bottom row, and the hero
   is painted in it, so the picture stops being a picture instead of
   stopping at a seam. The ink is where its last line falls, as a
   share of the page's width; the band's height is built from that
   figure, so a drawing that stops higher or lower brings its own
   number and the stylesheet does not move.

   `band-3` is the one the owner chose. It arrived already in the
   house's own blue — measured at hue 230 to 235 against the site's 229
   to 232 — so unlike the two before it, nothing was recoloured: this
   is the file as it was drawn. Its line work reads at 9.99:1 on white
   where the first drawing's read at 4.48, which is the whole
   difference between an illustration and a drawing.

   It is darker than the title in 0.81% of its area, and that was
   measured rather than assumed before leaving it alone: at that size
   the deep pixels are the flag's band and a few shadows, and the body
   of the line work sits well under the title's 16.85:1.

   A list of one, and not a bare constant: the two it beat were real
   candidates and a third may yet arrive. Appending an entry here is
   all it takes — the bar draws its buttons again as soon as there is
   more than one. */
/* The three heroes the bar switches between, and the only thing that
   changes when it does. Everything under the fold, everything inside
   the field and every destination the pastilles point at stays put;
   the header and the navigation are not touched at all.

   They exist side by side because the owner means to put them in
   front of other people and be told which one works. Two of the three
   come from a comparison board she brought — its recommended option
   and the one it argues against — and the third is the page as it
   stands today, so the comparison has the incumbent in it rather than
   two newcomers. `data-hero` on the root is the whole mechanism;
   variants.css does the rest. */
const HEROES = [
  {
    id: 'seuil',
    name: 'Le seuil',
    note: 'Le dessin en bandeau, le titre à gauche — la page telle qu’elle est aujourd’hui',
  },
  {
    id: 'panorama',
    name: 'Le panorama',
    note: 'Titre centré, le dessin couché au pied de l’écran — l’option recommandée',
  },
  {
    id: 'frame',
    name: 'L’encadrement',
    note: 'Titre centré dans un coin ornementé, la Cour et le Marron aux deux pieds',
  },
] as const

type HeroId = (typeof HEROES)[number]['id']

const DRAWINGS = [
  {
    id: 'panorama',
    name: 'Dessin 1',
    file: '/hero-panorama.webp',
    paper: '#ffffff',
    // 72.11% of the file, times 42.85vw: where its ground line falls.
    ink: '30.90vw',
    note: 'Le panorama livré par la propriétaire — Cour de Cassation, ville, Marron Inconnu',
  },
] as const

export default function VariantShell({
  children,
  chrome = true,
}: {
  children: React.ReactNode
  /**
   * The switcher bar at the foot of the window. `false` on the live
   * landing page, which wears this skin but is not a workshop: no bar,
   * no hero to choose, no footer clearance to reserve for a bar that
   * is not there. One component serves both so the page people see and
   * the page being tuned cannot drift apart.
   */
  chrome?: boolean
}) {
  const [drawing, setDrawing] = useState<string>(DRAWINGS[0].id)
  const current = DRAWINGS.find((d) => d.id === drawing) ?? DRAWINGS[0]

  /* Which of the three the page is wearing. `panorama` since
     16.12.2026, at the owner's word — "Le panorama make it the per
     default version... it just normally goes to navigate to le
     panorama".

     It opened on `seuil` while this was still a comparison, so that
     the page would not start from an answer. It has an answer now, and
     the bar's other two entries stay for checking it, not for making
     it. */
  const [hero, setHero] = useState<HeroId>('panorama')

  // The footer lives in SiteShell, OUTSIDE the variant root, so the
  // root's own bottom padding never protected it: the fixed bar would
  // lie across the last links. The clearance belongs on the footer
  // itself, where the extra band carries the footer's own colour
  // instead of the body's.
  //
  // Measured, not guessed, because the bar has no fixed height: its
  // two rows wrap differently on a phone and on a desk. The base
  // padding is re-read on every pass, so a breakpoint change is picked
  // up and nothing accumulates.
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = barRef.current
    const foot = document.querySelector('footer')
    if (!bar || !foot) return
    const apply = () => {
      foot.style.removeProperty('padding-bottom')
      const base = parseFloat(getComputedStyle(foot).paddingBottom) || 0
      const h = Math.ceil(bar.getBoundingClientRect().height)
      foot.style.paddingBottom = `${base + h + 32}px`
    }
    apply()
    // Watches the bar, never the footer, so changing the footer cannot
    // feed back into another measurement.
    const observer = new ResizeObserver(apply)
    observer.observe(bar)
    window.addEventListener('resize', apply)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', apply)
      foot.style.removeProperty('padding-bottom')
    }
  }, [])

  // THE DARK LATCH IS GONE. 18.12.2026, the owner: "Make sure you haben
  // einen Dunkelmodus auch Landingpage."
  //
  // What stood here: an effect that stripped `.dark` from the document
  // and a MutationObserver that stripped it again every time the
  // header's theme control wrote it back. It was not stubbornness —
  // this skin had no dark values at all, so a reader who asked for
  // dark got a dark header and footer around a white hero, with the
  // field's rule at 1.31:1 against its own ground. Holding the page
  // light was the lesser fault.
  //
  // It is no longer the lesser fault, because the skin now has a dark
  // half: `variants.css` carries a `.dark [data-variant='corpus…']`
  // block derived from the site's own dark palette in `globals.css`,
  // and the skyline switches from `multiply` to `screen` there, which
  // is what the note above the drawing in CorpusHero always said it
  // would do. So the class is left alone, next-themes drives this page
  // like every other, and nothing here touches the document any more.

  // Who is driving. A text input matches `:focus-visible` even when it
  // was clicked, because the browser assumes typing follows either way —
  // correct for the button, wrong for a field that then draws a ring
  // around itself under the mouse. So the keyboard announces itself: the
  // first Tab marks the document, the next pointer press unmarks it, and
  // the field's ring hangs off that mark. Nothing else reads it.
  useEffect(() => {
    const root = document.documentElement
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Tab') root.setAttribute('data-kbd', '')
    }
    const onPointer = () => root.removeAttribute('data-kbd')
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onPointer, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
      window.removeEventListener('pointerdown', onPointer, true)
      root.removeAttribute('data-kbd')
    }
  }, [])

  return (
    <>
      {/* No bottom padding and no pale ground, 16.12.2026: "es gibt so
          einen Graubereich bevor dem Footer auch entfernen. Du kannst
          komplett entfernen."

          `pb-24` was 96px of the root's own `--background` showing
          below the last section — invisible while the sections carried
          that same colour, and a grey strip across the page the moment
          they went white. It is gone, and the ground with it: `--card`
          is white, so no part of the root can show through a section
          again.

          What it costs: the switcher bar is `position: fixed`, and
          that padding was the room it had under the content. Scrolled
          to the foot, the bar now lies over the last stretch of the
          footer. It is a development bar over a 570px footer, and the
          alternative was a grey strip on every screen. `pb-24` here is
          the one line that gives the room back. */}
      <div
        className="variant-root bg-card"
        data-variant="corpus-overlap"
        data-corpus=""
        data-hero={hero}
        style={
          {
            /* Written for every drawing, not only for the second one.
               While the first entry's values matched the stylesheet's
               own defaults, writing nothing was the same as writing
               them; it stopped being the same the moment the list's
               first entry changed. The stylesheet keeps its values as
               a fallback for anyone rendering the variant without this
               bar. */
            '--photo-image': `url('${current.file}')`,
            /* The drawing's own paper, under its own name. It used to
               be written straight into `--corpus-paper`, which the
               hero is painted in — and an inline style beats every
               rule in the stylesheet, so the dark skin could not
               repaint the hero however specific it made itself. The
               colour is a property of the picture, not of the theme,
               so it keeps being written here; `variants.css` now
               decides whether the hero uses it (light, where the seam
               between drawing and page must disappear) or the card
               colour (dark, where the drawing is screened and there
               is no white row to match). */
            '--corpus-drawing-paper': current.paper,
            /* And the ink, which is the one of the three the layout
               reads: the band's height is built from it, so a drawing
               that stops higher or lower moves the band with it and
               the welcome still hangs off its ground line. */
            '--corpus-ink': current.ink,
          } as React.CSSProperties
        }
      >
        <CorpusHero />
        {children}
      </div>

      {chrome && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-4">
          <div
            ref={barRef}
            className="pointer-events-auto max-w-full rounded-md bg-ground/95 p-1 shadow-elevated backdrop-blur-sm"
          >
            {/* Three buttons and nothing else.

              There was a second row under this one: five sliders for
              the band's height, its fade, its veil, its hue and its
              saturation, and a button to put them all back. They were
              a workshop — the owner set the band's height by eye on
              two screens with them, and the numbers they found are in
              the stylesheet now, written down with the reasoning that
              produced them. A workshop left standing after the work
              is done is just another thing on the screen to read
              past, and this bar is shown to people who are being
              asked one question. So it asks it and nothing more.

              The sliders wrote inline values over the stylesheet's
              own; at rest they wrote nothing, which is what every
              hero has been rendering with for some time. Taking them
              out changes no pixel. */}
            <div className="flex max-w-full flex-wrap items-stretch justify-center gap-1">
              {DRAWINGS.length > 1 && (
                <div
                  role="group"
                  aria-label="Dessin du hero"
                  className="flex flex-wrap items-stretch gap-1"
                >
                  {DRAWINGS.map((item) => {
                    const isActive = current.id === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setDrawing(item.id)}
                        title={item.note}
                        className={`flex items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-ondark ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'text-white/60 hover:bg-white/10 hover:text-white/90'
                        }`}
                      >
                        <span className="font-medium">{item.name}</span>
                      </button>
                    )
                  })}
                </div>
              )}
              {/* The question this round is put up to settle. Three
                buttons and no default beyond the incumbent: the
                owner shows the page to someone, switches, and is
                told which of the three they would rather use. */}
              <div
                role="group"
                aria-label="Hero de la page"
                className="flex flex-wrap items-stretch gap-1"
              >
                {HEROES.map((item) => {
                  const isActive = hero === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setHero(item.id)}
                      title={item.note}
                      className={`flex items-center gap-2 rounded-sm px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-ondark ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'text-white/60 hover:bg-white/10 hover:text-white/90'
                      }`}
                    >
                      <span className="font-medium">{item.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
