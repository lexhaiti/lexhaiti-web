'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight, BadgeCheck, Unlock } from 'lucide-react'
import { useT } from '@/i18n/useT'

/**
 * Landing hero.
 *
 * Paper field carrying the Lady-Justice backdrop (`/hero-bg.webp`) as a
 * faint watermark, so the photograph reads as atmosphere rather than as
 * an illustration competing with the type. The hero was a Ground-dark
 * band; on a corpus whose every other surface is paper that read as a
 * lid rather than an opening, and it put the one saturated element on
 * the page — the Electric submit — against a field it could not carry.
 * On paper the submit is the only saturated thing in the viewport.
 *
 * Composition is centred: one-line headline with the Drapo-red full
 * stop, one-line subline, then the search block — label, white field,
 * Electric submit — with the advanced-search link and the two trust
 * badges sharing the line beneath it.
 *
 * The Latin motto is set in outlined type (`-webkit-text-stroke` over a
 * transparent fill), which is the marquee treatment from the Ayiti
 * Dijital draft rather than an effect invented here.
 */
export default function HeroSection() {
  const { t } = useT()
  const router = useRouter()
  const [query, setQuery] = useState('')

  const goSearch = (raw: string) => {
    const q = raw.trim()
    if (!q) return
    // Cross-entity results page — surfaces matching laws AND Moniteur
    // issues for queries like "CL-007-09-09" or "Spécial N° 5".
    router.push(`/recherche?q=${encodeURIComponent(q)}`)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    goSearch(query)
  }

  // The headline's final full stop carries the flag red — the whole
  // national-colour rule expressed in one character. Split rather than
  // hard-coded so a translated tagline keeps the treatment.
  const tagline = t('home.hero.tagline', {
    fallback: 'Le droit haïtien, en accès libre.',
  })
  const endsWithStop = tagline.endsWith('.')
  const taglineBody = endsWithStop ? tagline.slice(0, -1) : tagline

  return (
    <section className="relative w-full overflow-hidden border-b border-border bg-background pt-20 md:min-h-screen">
      {/* Backdrop, as on the production hero: the photograph runs at
          full width and a horizontal wash is laid over it, opaque from
          24% to 70% and transparent at both edges. The coat of arms on
          the left and Lady Justice on the right stay visible, while the
          middle is continuous paper for the headline and the search
          control. Hidden below md — the centred text column would sit
          straight on the image, and the file is never fetched there. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 hidden select-none overflow-hidden md:block"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.18]"
          style={{ backgroundImage: 'url(/hero-bg.webp)' }}
        />
        {/* The wash is painted from --background rather than a literal
            white so it follows the theme; a hardcoded white would leave
            a bright slab across the dark hero. */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, transparent 0%, transparent 4%, hsl(var(--background)) 16%, hsl(var(--background)) 84%, transparent 96%, transparent 100%)',
          }}
        />
        {/* Settle the lower edge into the next section. */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto flex flex-col items-center px-4 py-10 sm:px-6 sm:py-20 md:min-h-[calc(100vh-5rem)] md:justify-center lg:px-8 lg:py-28">
        <h1 className="max-w-[20ch] text-balance text-center text-4xl font-black leading-[1.06] tracking-[-0.03em] text-primary sm:text-5xl lg:max-w-none lg:text-[4.25rem]">
          {taglineBody}
          {endsWithStop && <span className="text-national">.</span>}
        </h1>

        <p className="mt-5 max-w-[68ch] text-balance text-center text-base leading-relaxed text-muted-foreground sm:text-lg">
          {t('home.hero.heroSubline', {
            fallback:
              'La Constitution, les codes, les lois et Le Moniteur — indexés, citables, et liés à leur source de publication.',
          })}
        </p>

        {/* ── Search block ── */}
        <div className="mt-9 w-full max-w-4xl sm:mt-12">
          <h2 className="text-lg font-bold tracking-[-0.01em] text-foreground sm:text-xl">
            {t('home.hero.corpusLabel', {
              fallback: 'Rechercher dans le corpus',
            })}
          </h2>

          {/* One control, not a field next to a button. The white surface
              and the border belong to the form; the field is transparent
              inside it and the submit sits flush against it, so the pair
              shares a single edge and a single focus ring. */}
          <form
            onSubmit={onSubmit}
            className="mt-4 flex flex-col overflow-hidden rounded-md border border-foreground/45 bg-card transition-shadow focus-within:ring-2 focus-within:ring-ring sm:flex-row sm:items-stretch"
          >
            <label htmlFor="hero-search" className="sr-only">
              {t('home.hero.corpusLabel', {
                fallback: 'Rechercher dans le corpus',
              })}
            </label>
            <input
              id="hero-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('home.hero.corpusPlaceholder', {
                fallback: 'Article 1382 · Code civil',
              })}
              className="h-14 w-full min-w-0 bg-transparent px-5 text-base text-foreground outline-none placeholder:text-muted-foreground sm:h-[60px] sm:flex-1 sm:text-[17px]"
            />
            <button
              type="submit"
              // bg-primary/90 rather than a hardcoded darker Electric:
              // in dark mode --primary is a light violet, and hovering
              // to a fixed dark blue would invert the button.
              className="inline-flex h-14 w-full shrink-0 items-center justify-center gap-3 border-t border-foreground/20 bg-primary px-7 text-sm font-bold uppercase tracking-[0.09em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:h-[60px] sm:w-auto sm:border-l sm:border-t-0"
            >
              {t('home.hero.searchButton', { fallback: 'Rechercher' })}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </form>

          {/* Advanced search on the left, trust badges pushed right. */}
          <div className="mt-5 flex flex-row flex-wrap items-center justify-between gap-x-3 gap-y-3.5 sm:gap-4">
            <Link
              href="/recherche/avancee"
              className="inline-flex items-center gap-2.5 self-start rounded-md border border-foreground/45 px-4 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary hover:bg-lavender hover:text-lavender-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              <span className="sm:hidden">
                {t('home.hero.advancedSwitchShort', {
                  fallback: 'Recherche avancée',
                })}
              </span>
              <span className="hidden sm:inline">
                {t('home.hero.advancedSwitch', {
                  fallback: 'Passer en recherche avancée',
                })}
              </span>
            </Link>

            <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground sm:gap-2 sm:text-[13px]">
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
                {t('home.hero.badgeVerified', {
                  fallback: 'Sources vérifiées',
                })}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground sm:gap-2 sm:text-[13px]">
                <Unlock className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
                {t('home.hero.badgeOpen', { fallback: 'Accès libre' })}
              </span>
            </div>
          </div>
        </div>

        {/* ── Outlined motto ── */}
        <p
          aria-hidden
          className="pointer-events-none mt-16 hidden w-full select-none overflow-hidden whitespace-nowrap text-center text-[clamp(1.4rem,3.55vw,3.1rem)] font-black italic uppercase leading-none tracking-[-0.025em] text-transparent sm:block"
          style={{ WebkitTextStroke: '1.5px rgb(var(--motto-stroke))' }}
        >
          Publicitas iuris fundamentum libertatis
        </p>
      </div>
    </section>
  )
}
