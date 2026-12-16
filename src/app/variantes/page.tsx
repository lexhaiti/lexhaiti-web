// /variantes — LE SEUIL, THE HERO THAT WAS CHOSEN.
//
// DEVELOPMENT ONLY. This route returns notFound() outside development, so
// it cannot be reached on Vercel even if the folder ships.
//
// It began as a field of eight designs. Seven are gone, at the owner's
// call; what is left is 'Le seuil' and the knobs that are still open
// questions about it — which drawing, how tall the band, how hard its
// foot, how much white lies over it. VariantShell holds them.
//
// The body below the hero is NOT a rebuild. It is the production page's
// own sections, imported from src/components/home/* and rendered
// unchanged, in the order src/app/page.tsx renders them. Nothing in
// src/app/page.tsx, src/components/home/* or src/components/layout/* is
// touched.
//
// What differs from the live page is the world the sections stand in:
// the root sets `data-variant` and variants.css restates the design
// tokens those same sections already read (--background, --band,
// --card, --panel, --border, --radius). So every section is present and
// identical in markup and in content, and the page around it is the new
// design.

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import VariantShell from '@/components/variants/VariantShell'
import '@/components/variants/variants.css'

// The production sections, untouched.
//
// Two of them are no longer rendered here: AccesRapides and Explorer.
// The hero now carries four named texts under its field, and both of
// those sections offered the reader the same thing a screen lower —
// AccesRapides the same four shortcuts, Explorer three shelves whose
// first two are the Constitution and the codes. The owner's call: the
// shortcut belongs at the field, so the duplicates below it go.
//
// They are still imported by src/app/page.tsx, which is untouched: the
// live page keeps both until this hero is the live hero. Neither file
// is orphaned.
import PublieRecemmentSection from '@/components/home/PublieRecemmentSection'
import UnderstandingSection from '@/components/home/UnderstandingSection'
import { HomePrefetch } from '@/components/home/HomePrefetch'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Variantes — page d’accueil',
  robots: { index: false, follow: false },
}

export default function VariantesPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  return (
    <VariantShell>
      <PublieRecemmentSection />
      {/* The owner's call of 16.12.2026: "we can get rid of ce qui
          change sur lexhaiti and remove the actualités... but we keep
          the comprendre le droit haïtien".

          `ActualitesSection` carries BOTH — the dated site news under
          "Ce qui change sur LexHaïti", and the orientation panel — in
          one band, which is why it cannot simply be dropped. So this
          page renders the panel on its own instead, and the band that
          held the news is gone with it. The production component is
          not edited: the live page at `/` still renders
          `ActualitesSection` whole, news and all.

          The wrapper repeats the band's own padding, because
          `UnderstandingSection` returns a bare `div` — it was written
          to sit inside a section, never to be one. */}
      {/* The foot's padding is double the head's, 16.12.2026: "der
          negative Bereich, also nach dem letzten Code, sollte gleich
          sein mit dem negativen Bereich vom comprendre le droit
          haïtien zu Footer."

          Two sections meeting contribute two paddings to the gap
          between them, and a section meeting the footer contributes
          one. So `py-20` left 160px above this panel and 80px below
          it — the page's last gap was half of the one before it. The
          foot is doubled rather than the head halved, because that
          160px is now the only thing separating the bands on a page
          that has given up every hairline between them. */}
      <section className="w-full pt-16 pb-32 lg:pt-20 lg:pb-40">
        <div className="container">
          <UnderstandingSection />
        </div>
      </section>
      <HomePrefetch />
    </VariantShell>
  )
}
