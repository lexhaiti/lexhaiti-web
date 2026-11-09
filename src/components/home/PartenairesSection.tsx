// Server Component — no client state. Entrance animation handled by
// tailwindcss-animate utilities instead of framer-motion.

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getT } from '@/i18n/server'

// Copy lives at `home.partenaires.*` in i18n/{fr,ht}.ts.
// Active partner logos. The grid flex-wraps and centers, so 1 / 2 /
// 3+ partners all read as intentional layouts without touching
// markup. ``logoMaxH`` lets each logo pick its own ceiling — wide
// horizontal lockups (APRANN) want a short max so they don't overrun
// the tile; squarer marks (Relève) get more vertical headroom.
const PARTNERS = [
  {
    id: 'aprann',
    name: 'APRANN — Online Education Academy',
    href: 'https://aprannakademi.com/',
    logo: '/partners/aprann-logo.png',
    width: 1292,
    height: 413,
    logoMaxH: 'max-h-12 sm:max-h-14',
  },
  {
    id: 'releve-leadership',
    name: 'Relève Leadership',
    href: 'https://releveleadership.org/',
    logo: '/partners/releve-leadership-logo.png',
    width: 522,
    height: 401,
    logoMaxH: 'max-h-16 sm:max-h-20',
  },
]

export default async function PartenairesSection() {
  const t = await getT()

  return (
    // The band's BACKGROUND is full-bleed (gradient + blobs span the
    // viewport so the section reads as a distinct ribbon), but the
    // CONTENT sits inside ``container`` so its width matches the
    // header + footer + every other section on the landing page.
    // Mixing full-bleed visuals with container-bound content is the
    // pattern used across the site.
    <section className="relative w-full overflow-hidden bg-band pb-20 lg:pb-28">
      <div className="container relative z-10">
        {/* No eyebrow: same banned kicker as the other bands carried.
            The mark names the section; the sentence under it is the
            section's claim. */}
        <SectionHeading
          title={t('home.partenaires.eyebrow')}
          lead={t('home.partenaires.title')}
          subtitle={t('home.partenaires.subtitle')}
          // Let the headline stretch the full band width — the
          // SectionHeading default (``max-w-3xl``) was capping the
          // ``Construit avec les institutions du droit haïtien``
          // title around 768px even though the wrapping section is
          // full-bleed. ``max-w-none`` removes the constraint.
          titleMaxWidth="max-w-none"
        />

        {/* Active-partner logo grid — first thing the visitor sees
            after the heading, because logos > placeholders. Each logo
            sits on a white tile (solid white even in dark mode so
            client brand-colors hit their intended surface). Grid
            balances 1 / 2 / 3 across breakpoints so a lone partner
            still reads as a deliberate spotlight. */}
        {PARTNERS.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-4 lg:gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {PARTNERS.map((p) => (
              <a
                key={p.id}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.name}
                // Tile bg is white in light mode (matches the logos'
                // intended brand surface) and a soft off-white
                // (slate-100) in dark mode — keeps APRANN's blue and
                // Relève's red+blue legible without punching two
                // bright rectangles out of the slate-950 page.
                // Slight inner ring in dark for definition against
                // the page bg.
                className="group flex h-24 sm:h-28 w-full max-w-xs items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-100 px-6 py-4 shadow-sm dark:shadow-black/30 dark:ring-1 dark:ring-slate-800 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={p.width}
                  height={p.height}
                  className={`h-auto w-auto ${p.logoMaxH} object-contain transition-transform group-hover:scale-[1.02]`}
                />
              </a>
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center sm:justify-start">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary dark:bg-slate-800 text-white px-7 py-3 text-sm font-semibold hover:bg-primary/90 dark:hover:bg-slate-700 transition-colors group shadow-sm"
          >
            {t('home.partenaires.cta')}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
