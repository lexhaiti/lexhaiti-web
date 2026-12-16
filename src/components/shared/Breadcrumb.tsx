'use client'

import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

export type BreadcrumbItem = {
  label: string
  /** Omit on the current/last item — it renders as a non-link. */
  href?: string
}

type Props = {
  items: BreadcrumbItem[]
  /**
   * Visual variant.
   *  - `dark`  (default) — for navy page headers (white text on navy).
   *  - `light` — for white-bg pages (deep navy text).
   */
  variant?: 'dark' | 'light'
  className?: string
}

/**
 * Reusable breadcrumb trail. Lightweight inline style — small text, a
 * Home icon for the first segment when it links to '/', chevrons between
 * items, and a slightly brighter color on the current page.
 *
 * Used inside dark page headers (StandardPageHeader and the bespoke
 * moniteur masthead) — pass `variant="light"` for white backgrounds.
 *
 * Usage:
 *   <Breadcrumb items={[
 *     { label: 'Accueil', href: '/' },
 *     { label: 'Lois', href: '/lois' },
 *     { label: 'Constitution' },     // current page — no href
 *   ]} />
 */
export function Breadcrumb({ items, variant = 'dark', className }: Props) {
  if (!items || items.length === 0) return null

  const isDark = variant === 'dark'

  const linkCls = isDark
    ? 'text-white/75 hover:text-white'
    : 'text-muted-foreground hover:text-foreground'

  const currentCls = isDark ? 'text-white/85' : 'text-foreground'

  const sepCls = isDark ? 'text-white/25' : 'text-muted-foreground/60'

  return (
    <nav
      aria-label="Fil d'ariane"
      className={cn(
        'flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium',
        className,
      )}
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        const isHomeRoot = i === 0 && item.href === '/'
        // `py-1.5` on the links only. At text-xs with no padding these
        // measured 16px tall — under WCAG 2.2 AA's 24px floor (SC
        // 2.5.8), and these are nav links, so the inline-text exception
        // does not cover them. 12px of padding takes them to 28.
        //
        // Padding rather than a negative margin: the trail wraps at
        // narrow widths with only `gap-y-1` between rows, and pulling
        // the boxes outward would make adjacent rows' targets overlap —
        // trading one 2.5.8 problem for another.
        const cls = cn(
          'inline-flex items-center gap-1 transition-colors',
          item.href && !isLast
            ? 'rounded-sm px-1 py-1.5 -mx-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
            : null,
          isLast || !item.href ? currentCls : linkCls,
        )

        return (
          <span key={`${i}-${item.label}`} className="flex items-center gap-2">
            {item.href && !isLast ? (
              <Link href={item.href} className={cls}>
                {isHomeRoot && <Home className="w-3 h-3" />}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className={cls} aria-current={isLast ? 'page' : undefined}>
                {isHomeRoot && <Home className="w-3 h-3" />}
                <span>{item.label}</span>
              </span>
            )}
            {!isLast && (
              <ChevronRight className={cn('w-3 h-3 flex-shrink-0', sepCls)} />
            )}
          </span>
        )
      })}
    </nav>
  )
}
