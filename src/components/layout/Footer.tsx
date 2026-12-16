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
        {/* One shape, three widths of it: the link groups in a row,
            the back-to-top rail as the last column of that row, and
            the brand block above or beside them.

            Phone: two link groups — the third is hidden here, every
            entry in it being one tap away inside Ressources — plus
            the rail. It used to be two columns with the rail dropped
            into the spare height beside the taller group, which
            worked but made the phone the one width where the control
            looked different.

            sm and md: the third group appears, so three columns and
            the rail, under a full-width brand block.

            lg: the same row with the brand in it at double width.

            The rail column is `auto`, which is 44px — the label is
            upright, so it costs the width of the button and nothing
            more. The phone gutter is 16px rather than 24 to pay for
            it: at 24 the two link columns fell to 109px and wrapped
            "Mentions légales" onto a second line. */}
        <div className="grid grid-cols-[1fr_1fr_auto] gap-x-4 gap-y-9 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-8 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:gap-10 items-start">
          {/* COL 1: Brand & Contact */}
          <div className="col-span-3 space-y-6 sm:col-span-4 lg:col-span-1 lg:space-y-8">
            <div className="flex flex-col items-start">
              {/* The emblem's own navy disc would merge into the
                  footer's navy background — we wrap the image in a
                  white circular backdrop so the gold ring + Lady
                  Justice icon read as crisply as in the header
                  (where the white site surface already plays that
                  role). Tiny padding keeps the emblem from touching
                  the badge edge. */}
              <BrandLogo
                // 20px until lg, 28px from there — the step the header
                // takes too. At 28px on a phone this was the largest
                // text in the footer and the second largest on the
                // page, for a mark the reader has already passed once
                // in the header. The emblem comes down with it: a
                // 40px badge under a 20px wordmark keeps the lockup's
                // proportion, which a 48px badge would not.
                titleClassName="text-white font-black text-xl tracking-tight lg:text-2xl"
                taglineClassName=" text-xs font-bold uppercase tracking-widest mt-1"
                iconWrapperClassName="h-[40px] w-[40px] lg:h-[48px] lg:w-[48px] bg-white rounded-full p-0.5 ring-1 ring-white/20 shadow-md"
                showTagline={true}
                taglineKey={t('nav.logoTagline')}
              />
              {/* Credit line — LexHaïti is an Ayiti Dijital project, and
                  the footer is where that provenance belongs. */}
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-national-ondark">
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
                // `min-h-11` — 44px. The row was 32px tall, the height
                // of the icon disc inside it, which is the one control
                // in this column and the only way to reach the project
                // by mail.
                className="group flex min-h-11 items-center gap-3"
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

          {/* COL 4: À propos. It spanned two phone rows for a while, to
              open a cell under the Ressources group for the
              back-to-top. The rail has a column of its own now, so
              the span is gone with it. */}
          <div className="order-1 sm:order-none">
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

              It is the last column of the link row at every width, so
              it needs no placement of its own: auto-placement puts it
              there, after the groups, which is also its DOM position.
              Visual order and tab order agree without being made to.
              The explicit `col-start-2 row-start-3` that used to pin
              it into the phone's spare cell is gone with the cell.

              `order-3` below sm, though, and it is load-bearing: the
              two link groups carry order-1 and order-2 there to trade
              places on a phone, so this cell at the default 0 placed
              itself BEFORE both of them and took column one. Measured
              that way the rail sat on the left of the groups. */}
          <div className="order-3 justify-self-end sm:order-none">
            <button
              type="button"
              onClick={smoothScrollToTop}
              className="group flex flex-col items-center gap-5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-header"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-header transition-colors group-hover:bg-lavender">
                <ArrowUp className="h-5 w-5" aria-hidden />
              </span>
              {/* Upright at every width, unconditionally.

                  This had three forms and two breakpoints for a
                  while: `flex-col`, then `sm:flex-row`, then
                  `lg:flex-col` again, with the writing mode keyed to
                  the last. Two rules for the same axis, settled by
                  stylesheet order — which held in one browser and not
                  on the owner's iPad, where the row form won inside
                  the tablet grid and left a ~190px horizontal label
                  in a column sized for 44. There is no breakpoint on
                  it now, so there is nothing left to resolve.

                  `vertical-rl` alone sets the line running downwards, so
                  the label read top-to-bottom while the button it belongs
                  to points up. Rotating the box 180° turns it into the
                  bottom-to-top rail this side of a page expects, and now
                  the reading direction and the arrow agree. `sideways-lr`
                  would say the same thing in one declaration, but Safari
                  still does not take it. */}
              <span className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground transition-colors group-hover:text-foreground sm:tracking-[0.3em] rotate-180 [writing-mode:vertical-rl]">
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
