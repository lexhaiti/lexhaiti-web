'use client'

import Link from 'next/link'
import { ArrowUp, Mail, MapPin } from 'lucide-react'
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
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-header text-slate-300 overflow-hidden border-t border-transparent dark:border-slate-800 [--ring:0_0%_100%]">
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
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:gap-10 items-start">
          {/* COL 1: Brand & Contact */}
          <div className="col-span-2 space-y-6 lg:col-span-1 lg:space-y-8">
            <div className="flex flex-col items-start">
              {/* The emblem's own navy disc would merge into the
                  footer's navy background — we wrap the image in a
                  white circular backdrop so the gold ring + Lady
                  Justice icon read as crisply as in the header
                  (where the white site surface already plays that
                  role). Tiny padding keeps the emblem from touching
                  the badge edge. */}
              <BrandLogo
                titleClassName="text-white font-extrabold text-2xl tracking-tight"
                taglineClassName=" text-[11px] font-bold uppercase tracking-widest mt-1"
                iconWrapperClassName="bg-white rounded-full p-0.5 ring-1 ring-white/20 shadow-md"
                showTagline={true}
                taglineKey={t('nav.logoTagline')}
              />
              {/* Credit line — LexHaïti is an Ayiti Dijital project, and
                  the footer is where that provenance belongs. */}
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-national-ondark">
                {t('footer.initiative', {
                  fallback: 'Une initiative d\u2019Ayiti Dijital',
                })}
              </p>

              <p className="mt-6 text-sm leading-relaxed text-slate-400 max-w-[60ch]">
                {t('footer.description')}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border border-slate-800 transition-colors group-hover:border-red-500/50">
                  <MapPin className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-red-500" />
                </div>
                <span className="text-xs font-medium group-hover:text-white transition-colors">
                  {t('footer.location')}
                </span>
              </div>
              <a
                href={`mailto:${t('footer.email')}`}
                className="flex items-center gap-3 group"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 border border-slate-800 transition-colors group-hover:border-red-500/50">
                  <Mail className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-red-500" />
                </div>
                <span className="text-xs font-medium group-hover:text-white transition-colors">
                  {t('footer.email')}
                </span>
              </a>
            </div>
          </div>

          {/* COL 2: Textes Juridiques */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.legalTexts')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-0.5 text-sm text-slate-400 transition-all hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all group-hover:w-2" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {t(link.labelKey)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3: Ressources */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.resources')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerResources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-0.5 text-sm text-slate-400 transition-all hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all group-hover:w-2" />
                    <span className="transition-transform group-hover:translate-x-1">
                      {t(link.labelKey)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: À propos */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 sm:mb-6">
              {t('footer.about')}
            </h3>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerAbout.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 py-0.5 text-sm text-slate-400 transition-all hover:text-white"
                  >
                    <span className="h-px w-0 bg-red-500 transition-all group-hover:w-2" />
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
          <div className="justify-self-end lg:justify-self-end">
            <button
              type="button"
              onClick={smoothScrollToTop}
              className="group flex flex-col items-end gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-header sm:flex-row sm:items-center sm:gap-4 lg:flex-col lg:gap-5"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-white text-header transition-colors group-hover:bg-slate-200">
                <ArrowUp className="h-5 w-5" aria-hidden />
              </span>
              <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 transition-colors group-hover:text-white sm:tracking-[0.3em] lg:[writing-mode:vertical-rl]">
                {t('footer.backToTop')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-header">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
            {/* Left: Copyright + small editor sign-in */}
            <div className="flex flex-col items-start gap-3 text-xs text-slate-300 font-medium sm:flex-row sm:items-center">
              <span>© {currentYear} {t('footer.brand')}. {t('footer.rights')}</span>
              <span aria-hidden className="hidden sm:inline text-slate-500">·</span>
              <Link
                href="/sign-in"
                className="text-slate-300 hover:text-white transition-colors"
              >
                {t('nav.editorSignIn')}
              </Link>
            </div>

            {/* Right: Made-in-Haiti badge. Social links omitted until the
                project actually has accounts — empty href="#" links are
                broken navigation and a screen-reader anti-pattern. */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
              <span className="text-lg leading-none">🇭🇹</span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                {t('footer.madeIn')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
