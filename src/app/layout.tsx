// app/layout.tsx
import type { Metadata } from 'next'
import { Albert_Sans, Source_Serif_4 } from 'next/font/google'
import NextTopLoader from 'nextjs-toploader'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import SiteShell from '@/components/layout/SiteShell'
import Providers from './providers'
import { getServerLanguage } from '@/i18n/server'
import { loadMessages } from '@/i18n'
import { headers } from 'next/headers'
import { jsonLdToString } from '@/lib/harvest/jsonld'

// next/font self-hosts these so the browser never blocks on a
// Google Fonts CSS request. ``swap`` shows a fallback immediately,
// preventing the FOIT. ``--font-*`` variables are read by the Tailwind
// fontFamily config (tailwind.config.ts:fontFamily.sans/serif).
// Albert Sans is the Ayiti Dijital interface face. LexHaïti inherits it
// unchanged so the two properties read as one family.
const albertSans = Albert_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-albert-sans',
})
const sourceSerif4 = Source_Serif_4({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-source-serif-4',
})

const SITE = 'https://www.lexhaiti.org'
const SITE_NAME = 'LexHaiti'
const SITE_TITLE = 'LexHaiti - Bibliothèque numérique du droit haïtien'
const DEFAULT_DESC =
  "Plateforme de numérisation et d'accès public à la législation haïtienne. Recherchez les lois, décrets, codes et textes juridiques d'Haïti."

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    // The owner's own wording, 16.12.2026, and her own punctuation:
    // "the titel is LexHaiti - Bibliothèque numérique du droit haïtien.
    // ohne emdash". It is the line the home page already carries under
    // the welcome, so the tab now says what the page says.
    default: SITE_TITLE,
    template: '%s | LexHaiti',
  },
  description: DEFAULT_DESC,
  keywords: [
    'Haïti',
    'législation',
    'loi',
    'décret',
    'code',
    'droit haïtien',
    'juridique',
    'Le Moniteur',
  ],
  // Search-engine ownership verification. Set GOOGLE_SITE_VERIFICATION and
  // BING_SITE_VERIFICATION in the Vercel env to the codes from Google Search
  // Console / Bing Webmaster Tools (HTML-tag method). Unset → tag omitted.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : {},
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'fr_FR',
    title: SITE_TITLE,
    description: DEFAULT_DESC,
    url: SITE,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: DEFAULT_DESC,
    site: '@lexhaiti',
  },
  // NOTE: deliberately NO site-wide `alternates.canonical` (or hreflang
  // `languages`) here. A layout-level default makes every sub-page inherit the
  // homepage as its canonical — telling Google those distinct pages are
  // duplicates of `/`, which can drop them from the index under their own URL.
  // Each route sets its OWN self-referential canonical in its
  // `generateMetadata` / `metadata` instead (homepage: see app/page.tsx).
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: SITE_NAME,
      url: SITE,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE}/lexhaiti-logo-384.png`,
        width: 384,
        height: 384,
      },
      sameAs: [
        'https://x.com/lexhaiti',
        'https://linkedin.com/company/lexhaiti',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: SITE_NAME,
      url: SITE,
      description: DEFAULT_DESC,
      inLanguage: ['fr', 'ht'],
      publisher: { '@id': `${SITE}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE}/recherche?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const language = await getServerLanguage()
  // Load just the active language's catalogue server-side and hand it
  // to the client Provider. The dynamic import in ``loadMessages``
  // produces a per-language chunk; the server happens to render with
  // it directly while the client picks up only that one chunk for
  // first paint. The inactive language stays a separate chunk that
  // only fetches when the user toggles.
  const initialMessages = await loadMessages(language)

  // The per-request nonce the middleware minted. Nothing was reading it,
  // although middleware.ts says the JSON-LD does — so neither that script
  // nor next-themes' pre-hydration script carried one.
  //
  // It costs nothing today because the CSP ships as
  // `content-security-policy-report-only`: violations are logged, not
  // blocked. It costs the theme switcher the moment that header is
  // flipped to the enforcing one, which middleware.ts states as the
  // plan. next-themes writes `class="dark"` on <html> from an inline
  // script that must run BEFORE React hydrates; blocked, the class
  // arrives only after mount, the server HTML and the client tree
  // disagree, and React reports the mismatch it cannot patch up.
  // Report-only mode exists to surface exactly this before the flip.
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <html
      lang={language}
      suppressHydrationWarning
      className={`${albertSans.variable} ${sourceSerif4.variable}`}
    >
      {/* Route-transition progress bar. Pinned EXACTLY on top of the
          red gradient line at the bottom of the fixed nav header
          (Header.tsx:125 — a h-0.5 = 2px gradient at the bottom of the
          h-20 header, so y = 78px-80px). When the user navigates, the
          gold bar slides left-to-right over the red line; when idle,
          the red gradient shows through. Same height (2px), same
          vertical position, just a different color and animated.

          Gold (amber-500) over red — red stays reserved for the
          attention-tone eyebrow on empty states and error banners. */}
      <head>
        {/* Preload the hero artwork, one file per breakpoint.

            It is a CSS background, so the browser only discovers it
            after the stylesheet has parsed and the element has laid
            out — late, for what is almost certainly the page's LCP
            element. `media` keeps the saving that the two-layer
            markup exists for: verified in the network log, a 375px
            phone requests hero-justice.webp and never the 156KB
            skyline, and this preserves that rather than pulling both
            forward. */}
        <link
          rel="preload"
          as="image"
          href="/hero-justice.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/hero-skyline.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          nonce={nonce}
          // `suppressHydrationWarning`, and it is the nonce that needs it.
          // Browsers deliberately blank the `nonce` CONTENT attribute once
          // the element is parsed — `getAttribute('nonce')` returns "" while
          // the IDL property keeps the real value — so that a CSS attribute
          // selector cannot exfiltrate it. React hydrates by comparing
          // attributes, sees `nonce="abc"` from the server against `nonce=""`
          // in the DOM, and reports "a tree hydrated but some attributes of
          // the server rendered HTML didn't match", the error that was
          // showing as "1 Issue" on the phone. The nonce itself is correct
          // and must stay: without it this script dies the moment the CSP in
          // middleware.ts is switched from report-only to enforcing.
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: jsonLdToString(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <style>{`
          #nprogress .bar {
            top: 78px !important;
            height: 2px !important;
          }
          /* Hide the chevron-shaped "peg" that NextTopLoader puts on
             the leading edge — it leaks above the 2px height and
             reveals the bar's true 3px stroke. */
          #nprogress .peg { display: none !important; }
        `}</style>
        <NextTopLoader
          color="#F59E0B"
          height={2}
          showSpinner={false}
          shadow="0 0 8px #F59E0B"
          easing="ease"
          speed={250}
          crawlSpeed={150}
          zIndex={51}
        />
        {/* Skip-to-content link. Styles live in globals.css as real
            CSS under `.skip-link`, not as utilities here — the note
            there records the three Tailwind attempts that failed and
            why. It used to carry `sr-only focus:not-sr-only`, which
            left it 1×1px even with focus on it. */}
        <a
          href="#main-content"
          // `focus:`, not `focus-visible:`, for the reveal. A skip
          // link is reachable only by keyboard, so every focus it
          // gets is one that must show — and `:focus-visible` does
          // not match a programmatic `.focus()`, which is exactly how
          // an automated check would look at it and conclude the link
          // is still hidden. The ring stays on `focus-visible`.
          className="skip-link"
        >
          Aller au contenu principal
        </a>
        <Providers
          initialLanguage={language}
          initialMessages={initialMessages}
          nonce={nonce}
        >
          <SiteShell>{children}</SiteShell>
        </Providers>
        {/* Vercel Speed Insights — Core Web Vitals (LCP, CLS, INP,
            FCP, TTFB) sampled in production only, no PII. The script
            is lazy-loaded by Vercel after the page is interactive
            so it doesn't compete with first paint. Free tier covers
            10k events/month, plenty for our current traffic. */}
        <SpeedInsights />
        {/* Vercel Web Analytics — cookieless, same-origin page-view +
            custom-event counts (no IP stored, no cross-site cookies, so no
            consent banner needed — see /privacy). The script loads from
            va.vercel-scripts.com and beacons to the same-origin
            /_vercel/insights path, both already allowed by the CSP in
            src/middleware.ts. Pairs with the anonymous server-side
            usage_events log for download/search analytics. */}
        <Analytics />
      </body>
    </html>
  )
}
