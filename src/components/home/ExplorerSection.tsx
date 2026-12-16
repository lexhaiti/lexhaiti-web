// Server Component — no client state.
//
// Rebuilt as a typographic index rather than a grid of icon tiles.
//
// The previous version gave each entry a ~176px gradient block with a
// centred line icon and a number badge. Four of them stacked roughly
// 700px of decoration directly above the only parts of this page that
// carry evidence — the Moniteur issues and the recent texts. A landing
// page for a legal corpus is persuasive in proportion to how much
// corpus it shows, and an icon of a bank is not corpus.
//
// That removal was right about the decoration and wrong about the
// form. Four 176px gradient blocks with centred line icons and number
// badges were 700px of nothing; three plain cards are not. /lois — the
// page every one of these entries opens — presents its corpus as white
// cards on paper with a tinted icon tile at the top left. A visitor who
// clicks "Textes constitutionnels" here should land somewhere that
// looks like where they clicked from, and a ruled list handing off to a
// card grid breaks that mid-step.
//
// So: the house card, stripped to what it needs. The tile and the icon
// are /lois's own; the radius, the hairline border and the hover are
// the ones the Moniteur and Actualités cards on this page already use.
// No gradient wash, no number badge, no shadow, no lift — the parent
// session was right that those were the problem.
//
// ── No numbers on this page ──
//
// The three counts that used to sit in the right column ("498
// articles", "2 047 articles", "1 288 textes") are gone, not
// corrected. Two of them were real — 2 047 is the Code civil's own
// article count, which its page states — but as the label for a shelf
// they said something the corpus does not support, and a landing page
// that argues with figures is a landing page that is selling. The
// counts live where the house already puts them: "34 textes trouvés"
// at the top of /lois, "CONTENU · 2 047 articles" on the text itself.
// One click away, in their own place.

import Link from 'next/link'
import { ArrowRight, BookOpen, FileText, Landmark } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getT } from '@/i18n/server'

// The left column used to hold 01–04. A sequence number only earns its
// place when the order carries information, and these are three
// parallel categories, not steps. The slot holds the size of each shelf
// — the most useful thing a reader can know before clicking.
// The icons are the ones `src/lib/law-ui/icons.ts` hands every card on
// /lois for these categories, so the tile a visitor clicks here is the
// tile that greets them on the other side. They are named here rather
// than taken from `iconForLaw`, which keys off a whole text (category
// plus code subcategory); these are shelves, not texts.
const ENTRIES = [
  {
    key: 'constitutions' as const,
    href: '/lois?category=constitution',
    Icon: Landmark,
  },
  { key: 'codes' as const, href: '/lois?category=code', Icon: BookOpen },
  { key: 'lois' as const, href: '/lois?category=loi', Icon: FileText },
  // There was a fourth row, "Aide & glossaire", described as "Foire aux
  // questions, glossaire des termes juridiques, conseils de recherche et
  // notice d'utilisation" and pointing at /a-propos — four promises, one
  // page, none of which that page kept. It is gone rather than
  // re-pointed: this list is the corpus index, and the shelves it names
  // are things you can count. Help is not a shelf; it lives in the
  // orientation panel at the foot of the page, where the FAQ and the
  // glossary now have pages of their own.
]

export default async function ExplorerSection() {
  const t = await getT()

  return (
    // White, because the two bands either side of it are tinted now.
    // The page alternates below the hero — band, paper, band, paper —
    // so each section is bounded by a change of surface rather than by
    // a rule, and this ruled list reads cleanest on paper.
    <section className="relative w-full bg-band py-16 lg:py-20">
      <div className="container">
        <SectionHeading title={t('home.explorer.eyebrow')} />

        {/* Three cards, one per shelf, in the grid /lois uses for the
            texts they open onto. */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ENTRIES.map((entry) => (
            <Link
              key={entry.key}
              href={entry.href}
              className={cn(
                // `min-w-0`, or the card refuses to shrink below the
                // longest word it holds. A grid item's default
                // `min-width: auto` is its min-content, and at 200%
                // text zoom "constitutionnelles" is 324px wide against
                // a 326px column — measured: the track computed to
                // 395px inside a 326px container and pushed 37px of
                // the page off the right edge. With the floor removed
                // the card fits the column and `break-words` lets the
                // word itself give way, which it must on a phone at
                // 200% in a language with words this long.
                'group flex min-w-0 flex-col rounded-md border border-border bg-card',
                'px-6 py-6',
                'transition-colors hover:border-primary/40',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              <span className="mb-5 flex items-start justify-between gap-4">
                {/* Lavender, which is the surface this project already
                    uses to mark an active row in the law reader, and
                    navy for the glyph: the tile says "a place you can
                    go", which is what navy means here. The icon is
                    decorative — the title beside it names the shelf —
                    so it carries no label of its own. */}
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lavender">
                  <entry.Icon aria-hidden className="h-6 w-6 text-primary" />
                </span>

                <ArrowRight
                  aria-hidden
                  className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </span>

              <span className="break-words text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                {t(`home.explorer.cards.${entry.key}.title`)}
              </span>

              {/* No clamp at any width. `line-clamp-2` held at normal
                  size but cut these sentences off at 200% text zoom —
                  content loss under WCAG 1.4.4, on the one part of the
                  landing page that explains the taxonomy. A card that
                  grows by a line is cheaper than an explanation that
                  disappears for the reader who enlarged the type
                  because they needed to. */}
              <span className="mt-2 break-words text-sm leading-6 text-muted-foreground">
                {t(`home.explorer.cards.${entry.key}.description`)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
