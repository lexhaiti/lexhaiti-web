'use client'

import Link from 'next/link'
import { ArrowUp, Mail } from 'lucide-react'
import { smoothScrollToTop } from '@/lib/scroll-to-top'
import { useT } from '@/i18n/useT'
import {
  footerAbout,
  footerLegal,
  footerResources,
} from '@/components/layout/nav'
import BrandLogo from '@/components/shared/BrandLogo'

export default function Footer() {
  const { t } = useT()
  // `getUTCFullYear`, not `getFullYear`. This is a client component,
  // so the line runs twice — once while the server renders the HTML
  // and again when React hydrates it in the reader's browser — and
  // the local year is not the same number in both places. A reader in
  // Haiti (UTC−5) on 31 December still sees 2026 while a server in
  // UTC has moved to 2027, and React reports the difference as a
  // hydration mismatch. UTC is the one clock both sides share.
  const currentYear = new Date().getUTCFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-transparent bg-header text-muted-foreground dark:border-slate-800 [--border:229_28%_28%] [--foreground:0_0%_100%] [--muted-foreground:229_32%_78%] [--ring:0_0%_100%]">
      {/* Top accent — a flag-inspired red/blue hairline, faded at the
          edges. The previous 1px solid-red stripe read as a glitch
          when stacked under a same-navy section (e.g. the closing
          maxim on /a-propos); the gradient-with-transparency endpoints
          let the footer dissolve into whatever sits above it. */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/70 to-transparent" />

      <div className="container relative pt-12 pb-10 sm:pt-20 sm:pb-12">
        {/* 4-column footer grid. The brand column carries more content
            (logo + tagline + description + contact rows) than the link
            columns, so we give it 2x the width of each link column at
            lg+. With `2fr 1fr 1fr 1fr` the link columns stay equal among
            themselves and the brand column gets room to breathe — the
            standard Stripe / Linear / Vercel pattern. */}
        {/* Three breakpoints, three shapes.

            Phone: two columns. One link group is hidden, so the two
            that remain sit side by side and the back-to-top drops
            into the spare height beside the taller of them.

            Tablet portrait (md): three equal link columns under a
            full-width brand block. It was two columns here as well,
            which cannot hold three link groups — the third was left
            alone on a row of its own with the back-to-top stranded
            beside it, and the footer measured 1024px at 820x1180,
            87% of the screen. Three short link lists are comfortable
            at ~250px each.

            Desktop (lg): the brand takes double width and the
            back-to-top becomes the vertical rail on the right. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-8 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:gap-10 items-start">
          {/* COL 1: Brand & Contact */}
          <div className="col-span-2 space-y-6 md:col-span-3 lg:col-span-1 lg:space-y-8">
            <div className="flex flex-col items-start">
              {/* The emblem's own navy disc would merge into the
                  footer's navy background — we wrap the image in a
                  white circular backdrop so the gold ring + Lady
                  Justice icon read as crisply as in the header
                  (where the white site surface already plays that
                  role). Tiny padding keeps the emblem from touching
                  the badge edge. */}
              <BrandLogo
                titleClassName="text-white font-black text-2xl tracking-tight"
                taglineClassName=" text-[0.75rem] font-bold uppercase tracking-widest mt-1"
                iconWrapperClassName="bg-white rounded-full p-0.5 ring-1 ring-white/20 shadow-md"
                showTagline={true}
                taglineKey={t('nav.logoTagline')}
              />
              {/* Credit line — LexHaïti is an Ayiti Dijital project, and
                  the footer is where that provenance belongs. */}
              <p className="mt-4 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-national-ondark">
                {t('footer.initiative', {
                  fallback: 'Une initiative d\u2019Ayiti Dijital',
                })}
              </p>

              <p className="mt-6 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
                {t('footer.description')}
              </p>
            </div>

            {/* The city line ("Port-au-Prince, Haïti") used to sit above
                the address: removed at the owner's request. Mail is the
                only contact route this footer offers, so it no longer
                needs a stack. */}
            <div>
              <a
                href={`mailto:${t('footer.email')}`}
                className="flex items-center gap-3 group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border border-slate-800 transition-colors group-hover:border-red-500/50">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-national-ondark" />
                </div>
                <span className="text-xs font-medium group-hover:text-white transition-colors">
                  {t('footer.email')}
                </span>
              </a>
            </div>
          </div>

          {/* COL 2: Textes Juridiques — hidden at phone width. Every
              entry here is one tap away inside Ressources › Tous les
              textes, so on a phone it was a second list of the same
              corpus paying for a third of the footer's height. */}
          <div className="hidden sm:block">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.legalTexts')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-national transition-all group-hover:w-2" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {t(link.labelKey)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3: Ressources. Order utilities rather than a DOM
              swap: below sm this trades places with LexHaiti, while
              sm and up keeps the authored sequence beside Textes
              Juridiques. Each group carries its own heading, so the
              order of two labelled lists differing by breakpoint
              costs a reader nothing. */}
          <div className="order-2 sm:order-none">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.resources')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerResources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-national transition-all group-hover:w-2" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {t(link.labelKey)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: À propos. `row-span-2` on a phone only: this is the
              longest of the two visible groups, so letting it span the
              link row AND the row under it opens a cell in column two
              for the back-to-top, level with this column's last link.
              From sm the grid has a row per band again. */}
          <div className="order-1 row-span-2 sm:row-span-1 sm:order-none">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.about')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerAbout.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-national transition-all group-hover:w-2" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {t(link.labelKey)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 5: back to top.
              The floating button stands down once the footer is in view
              and hands the action over here, so the control is always
              reachable but never covers the footer. The label is part of
              the button rather than a caption beside it: one target, one
              tab stop, and the words are its accessible name. It turns
              upright below lg, where a vertical rail has no column to
              live in. Below lg it takes the cell the third link group
              leaves empty in the two-column grid, right-aligned, rather
              than adding a band of its own below everything. */}
          {/* Placed, not ordered, on a phone. It used to be
              `order-3 col-span-2`: a full-width row of its own under
              both columns, carrying one 44px button and a whole
              row-gap. It now takes column two of the row the À propos
              group spans, which is the empty space beside that
              group's last link — the owner pointed at exactly that
              gap. Explicit placement beats `order` here, because
              `order` only decides the sequence auto-placement walks
              in; it cannot put an item in a named cell.

              From sm it goes back to flowing with the rest, and at
              md it is the one item on the row below the three link
              columns, right-aligned. At lg it becomes the vertical
              rail. The DOM position never changes, so the visual
              order and the tab order stay the same everywhere. */}
          <div className="col-start-2 row-start-3 justify-self-end self-start sm:col-start-auto sm:row-start-auto sm:order-none md:col-span-3 lg:col-span-1 lg:justify-self-end">
            <button
              type="button"
              onClick={smoothScrollToTop}
              className="group flex flex-col items-end gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-header sm:flex-row sm:items-center sm:gap-4 lg:flex-col lg:gap-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-header transition-colors group-hover:bg-lavender">
                <ArrowUp className="h-5 w-5" aria-hidden />
              </span>
              {/* `vertical-rl` alone sets the line running downwards, so
                  the label read top-to-bottom while the button it belongs
                  to points up. Rotating the box 180° turns it into the
                  bottom-to-top rail this side of a page expects, and now
                  the reading direction and the arrow agree. `sideways-lr`
                  would say the same thing in one declaration, but Safari
                  still does not take it. */}
              <span className="whitespace-nowrap text-[0.75rem] font-bold uppercase tracking-[0.22em] text-muted-foreground transition-colors group-hover:text-foreground sm:tracking-[0.3em] lg:rotate-180 lg:[writing-mode:vertical-rl]">
                {t('footer.backToTop')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-header">
        {/* One line, so one line — not a two-sided bar balancing a
            single item. The editor sign-in link is gone at the owner's
            request: the route still exists at /sign-in, it is simply no
            longer advertised. So is the made-in-Haiti badge, which set
            a flag emoji where an icon belongs. */}
        <div className="container mx-auto px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-muted-foreground">
            © {currentYear} {t('footer.brand')}. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
