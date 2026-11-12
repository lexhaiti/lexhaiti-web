import Link from 'next/link'
import { ACCES_RAPIDES_ENTRIES } from '@/components/home/acces-rapides-entries'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getT } from '@/i18n/server'

/**
 * Accès rapides — the phone presentation of the hero's four links.
 *
 * THIS SECTION ONLY EXISTS BELOW md. From md up the same four links
 * render where they always have, as a row inside the hero's search
 * card, and this section is hidden. That split is the owner's call:
 * the inline row reads perfectly well on a desk and should not change
 * there, but on a phone it wrapped into a centred 1/2/1 pyramid —
 * four links, four different widths, no shared edge, 269px of content
 * inside a 335px card — and cost 182px of a 600px hero.
 *
 * As a section the links get what the card could not give them: one
 * left edge, one width, one rule under each. That is
 * ExplorerSection's idiom, used deliberately — the two lists are
 * neighbours in kind, so they should not be two different shapes.
 *
 * Both presentations read `ACCES_RAPIDES_ENTRIES`, so there is one
 * list and no chance of the phone and the desk offering different
 * links.
 *
 * The heading runs without an eyebrow on purpose. A tracked uppercase
 * label sitting above a heading is the `kicker-above-heading` pattern
 * the detector bans outright, and the site already has to answer for
 * it on /soutenir and /a-propos. `SectionHeading`'s title is itself
 * an `h2` carrying the house red square, so the outline is intact.
 */
export default async function AccesRapidesSection() {
  const t = await getT()
  const title = t('home.hero.entriesLead', { fallback: 'Accès rapides' })

  return (
    <section className="relative w-full bg-background py-16 md:hidden lg:py-20">
      <div className="container">
        <SectionHeading title={title} />

        {/* Two by two, at the owner's call. Four equal cards beat the
            four-row list here: the labels are short, two columns put
            all four in one glance instead of one scroll, and every
            card is the same size, which is the whole point after the
            pyramid they made inside the search card.

            Icon beside the label, not stacked above it. A small
            rounded tile over a heading is the `icon-tile-stack`
            pattern the detector bans — it already fires three times
            on /soutenir — and side by side is the fix its own note
            recommends. It also buys the label a second line, which
            "Constitution de 1987" needs at this width. */}
        <nav aria-label={title} className="grid grid-cols-2 gap-3 sm:gap-4">
          {ACCES_RAPIDES_ENTRIES.map((entry) => (
            <Link
              key={entry.key}
              href={entry.href}
              className="group flex min-h-[5rem] items-center gap-3 rounded-md border border-border bg-card p-4 transition-colors hover:border-primary hover:bg-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {/* `items-center`, and no nudge on the icon. Top-aligned
                  with a `mt-0.5` fudge it sat level with the first
                  line, which looked right on the two one-line cards
                  and wrong on the two that wrap — the icon drifted to
                  the upper corner while the label filled the box.
                  Centred, all four read the same whether the label
                  takes one line or two. */}
              <entry.icon
                className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden
              />
              <span className="min-w-0 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                {t(`home.hero.entries.${entry.key}`, {
                  fallback: entry.fallback,
                })}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
