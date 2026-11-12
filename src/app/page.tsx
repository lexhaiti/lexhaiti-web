export const revalidate = 3600

import HeroSection from '@/components/home/HeroSection'
import AccesRapidesSection from '@/components/home/AccesRapidesSection'
import PublieRecemmentSection from '@/components/home/PublieRecemmentSection'
import ExplorerSection from '@/components/home/ExplorerSection'
import ActualitesSection from '@/components/home/ActualitesSection'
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
      {/* Straight after the hero, because a shortcut you reach by
          scrolling past two sections is not one. These four links
          were inside the search card until now; they are the same
          four, in the same order, one rung lower on the page. */}
      <AccesRapidesSection />
      {/* What is new comes first, as it does on legislation.gov.uk —
          the reader with a reason to return has one question, and the
          page should not make them scroll past the shelves to reach
          it. It also answers the question a first-time visitor cannot
          ask: why the gazette is where the law begins.

          The Moniteur run and "récemment ajouté ou modifié" used to be
          two bands in a row; they are one band with an aside now. */}
      <PublieRecemmentSection />
      <ExplorerSection />
      {/* The closing band, and one band rather than two: the
          announcements and the orientation panel both answer "what
          should I do next", so UnderstandingSection renders inside
          ActualitesSection instead of beside it. The announcements
          drop out on their own once the newest is over eighteen months
          old — a news row that stops being fed does not go quiet, it
          advertises an abandoned project — and the panel stays either
          way.

          The page used to continue with AppelContribution and then
          PartenairesSection. Both are cut at the owner's decision, and
          the reason is peak-end: the page spent ~2 400px building the
          case that these texts are citable, then closed on "Le projet
          est en construction." and a headline claiming it was built
          with the institutions of Haitian law directly above a subtitle
          conceding those partnerships were still being discussed. A
          reader left on two hedges. Both components are still in
          components/home/ if they are ever wanted back. */}
      <ActualitesSection />
      {/* Invisible — warms the API cache with high-traffic content
          ~600ms after landing-page paint. */}
      <HomePrefetch />
    </div>
  )
}
