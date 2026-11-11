export const revalidate = 3600

import HeroSection from '@/components/home/HeroSection'
import ExplorerSection from '@/components/home/ExplorerSection'
import MoniteurRecentSection from '@/components/home/MoniteurRecentSection'
import ActualitesSection from '@/components/home/ActualitesSection'
import UnderstandingSection from '@/components/home/UnderstandingSection'
import { HomePrefetch } from '@/components/home/HomePrefetch'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  // The homepage is the one route whose canonical IS the site root. Every
  // other route sets its own self-referential canonical (see layout note).
  alternates: { canonical: 'https://www.lexhaiti.org' },
}

export default function Page() {
  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen">
      <HeroSection />
      <ExplorerSection />
      <MoniteurRecentSection />
      <ActualitesSection />
      {/* The page used to continue with AppelContribution and then
          PartenairesSection. Both are cut at the owner's decision, and
          the reason is peak-end: the page spent ~2 400px building the
          case that these texts are citable, then closed on "Le projet
          est en construction." and a headline claiming it was built
          with the institutions of Haitian law directly above a subtitle
          conceding those partnerships were still being discussed. A
          reader left on two hedges.

          It now ends on the orientation panel — the last thing a
          visitor sees is six ways into understanding the corpus, and
          the routes to supporting the project and reporting an error
          moved into that panel's own column, so nothing was lost but
          the apology. Both components are still in
          components/home/ if they are ever wanted back. */}
      <UnderstandingSection />
      {/* Invisible — warms the API cache with high-traffic content
          ~600ms after landing-page paint. */}
      <HomePrefetch />
    </div>
  )
}
