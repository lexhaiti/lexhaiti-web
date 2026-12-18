// src/components/shared/LawCard.tsx
//
// Stays 'use client' for now because both current call sites
// (recherche/page.tsx and AllLawsUI.tsx) are themselves client
// components — you can't render a server component from a client
// parent. This component is *RSC-compatible* though: it uses no React
// hooks and no framer-motion, only CSS-driven `group-hover:` utilities
// for the hover choreography. The day a parent gets refactored to RSC
// (e.g. recherche/page.tsx with server-fetched results), drop the
// 'use client' directive below for free.
//
// The previous framer-motion implementation shipped two `motion.div`
// wrappers per card with `whileHover` variants and a pulsing-ring
// effect (`repeat: Infinity`). All replaced by tailwind utilities,
// shrinking the client bundle and the per-card render cost.
'use client'

import Link from 'next/link'
import React from 'react'
import {
  ArrowUpRight,
  Ban,
  Calendar,
  CheckCircle2,
  Hash,
  Landmark,
  type LucideIcon,
  Pencil,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { components } from '@/lib/api-types'
import { toLawCardModel } from '@/lib/law-ui/toLawModel'
import type { DisplayItem } from '@/lib/hooks/useAllTexts'
import { HighlightText } from '@/lib/text/highlight'

type LegalTextListItem = components['schemas']['LegalTextListItem']
type SearchHit = components['schemas']['SearchHit']

export type CardStyle = 'grid' | 'list'

/**
 * Props are a discriminated union over how the card is fed:
 *   - `item` mode: a plain `LegalTextListItem` from `/legal-texts`
 *   - `displayItem` mode: a `DisplayItem` (text OR search hit) from
 *     the `useAllTexts` hook, which mixes listings and search results
 *     into one stream
 */
type SharedProps = {
  cardStyle?: CardStyle
  index?: number
  className?: string
  /** Wrap query matches in <mark> inside title + description + snippets. */
  query?: string
}

type Props =
  | (SharedProps & {
      item: LegalTextListItem
      language: 'fr' | 'ht'
    })
  | (SharedProps & {
      displayItem: DisplayItem
      language: 'fr' | 'ht'
    })

function statusBadgeMeta(badge?: {
  tone?: 'success' | 'warning' | 'danger' | 'neutral'
  icon?: LucideIcon
}): {
  tone: 'success' | 'warning' | 'danger' | 'neutral'
  icon?: LucideIcon
} {
  const tone = badge?.tone ?? 'neutral'
  if (badge?.icon) return { tone, icon: badge.icon }
  if (tone === 'success') return { tone, icon: CheckCircle2 }
  if (tone === 'warning') return { tone, icon: Pencil }
  if (tone === 'danger') return { tone, icon: Ban }
  return { tone }
}

function badgeClass(tone: 'success' | 'warning' | 'danger' | 'neutral') {
  switch (tone) {
    // In force is the normal state of a text, not news, so it reads in
    // the neutral tone. It was emerald — the only colour on the card
    // that belonged to no part of the house, where `warning` already
    // sits on the gold tokens and `danger` on the national red. The
    // tick stays; it is the word that is no longer shouted.
    case 'success':
      return 'bg-muted text-gray-600 border-border dark:text-slate-300'
    case 'warning':
      return 'bg-gold-surface text-gold border-gold-border dark:bg-amber-500/10 dark:border-amber-500/30'
    case 'danger':
      return 'bg-national-surface text-national-text border-national-border dark:bg-red-500/10 dark:border-red-500/30'
    default:
      return 'bg-muted text-gray-600 border-border dark:text-slate-300'
  }
}

function subtitleIconFor(subtitle?: string): LucideIcon {
  if (!subtitle) return Hash
  if (/^\d{4}-\d{2}-\d{2}$/.test(subtitle)) return Calendar
  if (/^\d{4}$/.test(subtitle)) return Calendar
  if (subtitle.toLowerCase().includes('moniteur')) return Landmark
  return Hash
}

export function LawCard(props: Props) {
  const { cardStyle: cardStyleProp, query: highlightQuery, language } = props

  // Plain function call — no useMemo. Models are cheap (icon lookup
  // + bilingual field selection); React's reconciler handles
  // the rest. RSC compatibility note above explains the rationale.
  const model =
    'displayItem' in props
      ? toLawCardModel({
          item:
            props.displayItem.type === 'text'
              ? (props.displayItem.data as LegalTextListItem)
              : (props.displayItem.data as SearchHit).text,
          language,
        })
      : toLawCardModel({ item: props.item, language })

  const cardStyle: CardStyle = cardStyleProp ?? 'grid'

  const { href, title, subtitle, description, badge, stats } = model
  const Icon: LucideIcon = model.icon

  // Snippet rendering — only when card was fed from a SearchHit.
  const isHit = 'displayItem' in props && props.displayItem.type === 'hit'
  const hit: SearchHit | null = isHit
    ? (props.displayItem.data as SearchHit)
    : null

  // CSS variables let group-hover utilities reference the card's
  // accent without an inline style on every element.
  //
  // The accent used to be one of ten hues picked by hashing the slug —
  // "random-looking but still harmonious", said the file that is now
  // deleted. Two laws side by side carried two colours and a reader
  // took that for a distinction in law; there was none. One of the ten
  // was `#DC2626`, a second red in a house that has exactly one.
  //
  // It is the house navy now, and because `--primary` is a token
  // rather than a hex it follows the theme: 229 70% 17% on white,
  // 229 70% 72% on the dark page. The inline hex never could.
  // The four alphas are the ones the hex suffixes meant — 15, 30, 20
  // and 10 of 255 — so only the hue has moved.
  const activeStyle = {
    '--card-theme': 'hsl(var(--primary))',
    '--card-theme-light': 'hsl(var(--primary) / 0.08)',
    '--card-theme-medium': 'hsl(var(--primary) / 0.19)',
    '--card-theme-strong': 'hsl(var(--primary) / 0.125)',
    '--card-theme-tint': 'hsl(var(--primary) / 0.06)',
  } as React.CSSProperties

  const badgeText = badge?.text ?? 'Texte'
  const { tone, icon: StatusIcon } = statusBadgeMeta(badge)
  const SubtitleIcon = subtitleIconFor(subtitle)

  if (cardStyle === 'list') {
    return (
      <Link
        href={href}
        className={cn('block outline-none group', props.className)}
      >
        <div
          style={activeStyle}
          className={cn(
            'relative overflow-hidden rounded-lg bg-card transition duration-300',
            // `border-border`, the house token, not the raw Tailwind
            // grey this card alone was using; and no drop shadow,
            // because no other card on the site has one. Measured
            // 18.12.2026 across /lois, /recherche, /moniteur, the
            // home page and the article card: every one of them is a
            // 6px box with a `border-border` hairline and no shadow,
            // and this component was the single exception. The hover
            // still answers — the edge takes the card's theme colour
            // and the card lifts — it just no longer answers twice.
            'border border-border hover:border-[var(--card-theme-medium)]',
            'hover:-translate-y-0.5',
          )}
        >
          {/* Hover wash */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/50 via-white/30 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm" />

          <div className="relative z-10 pl-6 pr-4 py-4">
            <div className="flex gap-4">
              {/* Icon column */}
              <div className="flex-shrink-0 pt-1">
                <div
                  className={cn(
                    'relative flex h-10 w-10 items-center justify-center rounded-full',
                    'border border-white/60 shadow-sm transition duration-500 backdrop-blur-md',
                    'group-hover:scale-105 group-hover:rotate-3',
                    'bg-[var(--card-theme-light)]',
                  )}
                  style={{ boxShadow: '0 2px 8px var(--card-theme-light)' }}
                >
                  <Icon className="h-5 w-5 relative z-10 text-[var(--card-theme)]" />
                </div>
              </div>

              {/* Body column */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <h3
                          className={cn(
                            'text-base font-semibold text-gray-900 dark:text-slate-100 truncate',
                            'group-hover:text-[var(--card-theme)] transition-colors duration-300',
                          )}
                          title={title}
                        >
                          <HighlightText text={title} query={highlightQuery} />
                        </h3>
                        {subtitle && (
                          <div className="flex items-center gap-1.5 mt-1">
                            <SubtitleIcon className="h-3 w-3 text-gray-400 dark:text-slate-500" />
                            <span className="text-xs text-gray-500 dark:text-slate-400">
                              {subtitle}
                            </span>
                          </div>
                        )}
                      </div>

                      {(description || (isHit && hit?.snippets?.length)) && (
                        <div className="hidden md:block flex-1 min-w-0">
                          {isHit && hit?.snippets?.length ? (
                            <div className="space-y-2">
                              {hit.snippets.map((snippet, si) => {
                                const sContent =
                                  language === 'ht'
                                    ? snippet.snippet_ht
                                    : snippet.snippet_fr
                                return (
                                  <div
                                    key={si}
                                    className="text-xs px-3 py-1.5 bg-gray-50/50 dark:bg-slate-800/50 rounded-md"
                                  >
                                    <p className="font-bold text-gray-900 dark:text-slate-100 mb-1">
                                      Article {snippet.article.number}
                                    </p>
                                    <p className="text-gray-600 dark:text-slate-300 line-clamp-1 italic">
                                      &quot;
                                      <HighlightText
                                        text={sContent || ''}
                                        query={highlightQuery}
                                      />
                                      &quot;
                                    </p>
                                  </div>
                                )
                              })}
                            </div>
                          ) : (
                            <p className="text-sm text-gray-600 dark:text-slate-300 line-clamp-2">
                              <HighlightText
                                text={description ?? ''}
                                query={highlightQuery}
                              />
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border',
                        badgeClass(tone),
                        'transition duration-300 group-hover:shadow-sm',
                      )}
                    >
                      {StatusIcon && <StatusIcon className="h-3.5 w-3.5" />}
                      {badgeText}
                    </span>
                  </div>
                </div>

                {/* Mobile-only description row */}
                {description && (
                  <div className="md:hidden mb-3">
                    <p className="text-sm text-gray-600 dark:text-slate-300 line-clamp-2">
                      <HighlightText
                        text={description}
                        query={highlightQuery}
                      />
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-800">
                  <div className="flex items-center gap-6">
                    {(stats ?? []).slice(0, 2).map((stat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wide">
                          {stat.label}
                        </span>
                        <span className="text-sm font-bold text-gray-700 dark:text-slate-200 font-mono">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Action affordance — scales + tints on group hover. */}
                  <div
                    className={cn(
                      'relative flex h-10 w-10 items-center justify-center rounded-full transition duration-300 border',
                      'group-hover:scale-110 group-hover:rotate-[5deg] group-hover:bg-[var(--card-theme-strong)]',
                    )}
                    style={{
                      backgroundColor: 'var(--card-theme-tint)',
                      color: 'var(--card-theme)',
                      borderColor: 'var(--card-theme-strong)',
                    }}
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom hover gradient — flows in left-to-right. */}
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[var(--card-theme-light)]/0 via-[var(--card-theme-light)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>
    )
  }

  // ---- Grid (default) variant -------------------------------------------
  const badgeVariant = badge?.variant ?? 'default'
  return (
    <Link
      href={href}
      className={cn('block h-full outline-none group', props.className)}
    >
      <div
        style={activeStyle}
        className={cn(
          'relative flex h-full flex-col justify-between overflow-hidden rounded-lg bg-card transition duration-500',
          // Same hairline and same absence of a shadow as the list
          // variant above, and for the same reason.
          'border border-border hover:border-[var(--card-theme-medium)]',
          'hover:-translate-y-1',
        )}
      >
        {/* Diagonal background tint on hover. */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[var(--card-theme-light)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative z-10 p-7 flex flex-col h-full">
          <div className="mb-6 flex items-start justify-between">
            <div
              className={cn(
                'relative flex h-14 w-14 items-center justify-center rounded-full',
                'border border-white/60 shadow-sm transition-transform duration-500 backdrop-blur-md',
                'group-hover:scale-110 group-hover:rotate-3',
                'bg-[var(--card-theme-light)]',
              )}
            >
              <Icon className="h-7 w-7 text-[var(--card-theme)]" />
            </div>

            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border',
                badgeClass(tone),
                badgeVariant === 'outline' && 'bg-transparent shadow-none',
              )}
            >
              {StatusIcon ? <StatusIcon className="h-3.5 w-3.5" /> : null}
              {badgeVariant === 'glowing' && tone === 'neutral' ? (
                <Sparkles className="h-3 w-3 fill-amber-500 text-gold" />
              ) : null}
              {badgeText}
            </span>
          </div>

          <div className="mb-8 flex-1">
            <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-slate-100 group-hover:text-[var(--card-theme)] transition-colors">
              <HighlightText text={title} query={highlightQuery} />
            </h3>

            {subtitle && (
              <div className="mb-4 inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-gray-500 dark:text-slate-400 border border-gray-100 dark:border-slate-700">
                {subtitle}
              </div>
            )}

            {description && !isHit && (
              <p className="line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-slate-300">
                <HighlightText text={description} query={highlightQuery} />
              </p>
            )}

            {isHit && hit && hit.snippets.length > 0 && (
              <div className="space-y-2 mt-2">
                {hit.snippets.slice(0, 1).map((snippet, si) => {
                  const sContent =
                    language === 'ht' ? snippet.snippet_ht : snippet.snippet_fr
                  return (
                    <div
                      key={si}
                      className="text-xs px-2 py-1 bg-gray-50/50 dark:bg-slate-800/50 rounded-md italic text-gray-600 dark:text-slate-300 line-clamp-2"
                    >
                      &quot;
                      <HighlightText
                        text={sContent || ''}
                        query={highlightQuery}
                      />
                      &quot;
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="mt-auto border-t border-gray-100/80 dark:border-slate-800/80 pt-5">
            <div className="flex items-end justify-between">
              <div className="flex gap-6">
                {(stats ?? []).slice(0, 2).map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    {/* ANNÉE / TYPE / STATUT name the value under them, so they are
    content, not decoration. At gray-400 they measured 2.6:1. */}
                    <span className="text-xs uppercase text-gray-500 dark:text-slate-400 font-semibold tracking-wide leading-tight">
                      {stat.label}
                    </span>
                    <span className="text-sm font-bold text-gray-700 dark:text-slate-200 leading-tight font-mono">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className={cn(
                  'relative flex h-10 w-10 items-center justify-center rounded-full transition duration-300 border',
                  'group-hover:scale-110 group-hover:rotate-[5deg] group-hover:bg-[var(--card-theme-strong)]',
                )}
                style={{
                  backgroundColor: 'var(--card-theme-tint)',
                  color: 'var(--card-theme)',
                  borderColor: 'var(--card-theme-strong)',
                }}
              >
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
