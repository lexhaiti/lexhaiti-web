export const revalidate = 3600

import type { Metadata } from 'next'
import VariantShell from '@/components/variants/VariantShell'
import '@/components/variants/variants.css'
import PublieRecemmentSection from '@/components/home/PublieRecemmentSection'
import UnderstandingSection from '@/components/home/UnderstandingSection'
import { HomePrefetch } from '@/components/home/HomePrefetch'

export const metadata: Metadata = {
  // The homepage is the one route whose canonical IS the site root. Every
  // other route sets its own self-referential canonical (see layout note).
  alternates: { canonical: 'https://www.lexhaiti.org' },
}

// The landing page wears the corpus skin, 16.12.2026, at the owner's
// word: "wenn direkt URL aufrufe, muss le Panorama kommen."
//
// What that decided, and it is more than a picture: this page is now
// the three bands the workshop was tuned on — the panorama hero,
// Publié récemment, Comprendre le droit haïtien. `HeroSection`,
// `AccesRapidesSection`, `ExplorerSection` and the news half of
// `ActualitesSection` are no longer rendered here. The components are
// untouched and still build; nothing on this route reaches them.
//
// `chrome={false}` takes the switcher bar off. `/variantes` keeps it
// and renders the same shell, so the page people see and the page
// being tuned cannot drift apart.
export default function Page() {
  return (
    <VariantShell chrome={false}>
      <PublieRecemmentSection />
      {/* `UnderstandingSection` returns a bare `div` — it was written
          to sit inside a section, never to be one — so the band's own
          padding is repeated here. The foot is double the head because
          two sections meeting contribute two paddings and a section
          meeting the footer contributes one. */}
      <section className="w-full pt-16 pb-32 lg:pt-20 lg:pb-40">
        <div className="container">
          <UnderstandingSection />
        </div>
      </section>
      <HomePrefetch />
    </VariantShell>
  )
}
