'use client'

import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useLanguage } from '@/i18n/LanguageContext'
import type { Language } from '@/i18n'
import { cn } from '@/lib/utils'

type LanguageEntry = {
  value: Language
  /** Two-letter mark — still the mark on Windows, and the `compact` label. */
  code: string
  /** CSS background for the flat flag mark — see FlagMark. */
  flag: string
  label: string
}

// Drawn, not typed. Flag emoji are a waving cloth on macOS and iOS, a
// flat rectangle on Android, and on Windows not a flag at all — the
// same glyph in three mediums, none of them ours. Two CSS bands cost
// nothing, render identically everywhere, and sit flat beside a
// 2px-stroke icon set the way a waving pennant never did.
//
// Colours: the French tricolore is the Republic's own #000091 / #E1000F
// (the DSFR values), not the darker navy the web usually guesses at.
// Haiti is the civil bicolour — blue over red, no coat of arms, which
// is the correct flag without the arms rather than a simplification of
// the one with them. Its red IS the site's Drapo Red, because that is
// where the site's red came from.
//
// One thing to keep an eye on: a French tricolore on the French version
// of a HAITIAN corpus points at France, when the text it labels is
// Haiti's own official language. The flag is doing duty as a language
// mark here, not a statement of jurisdiction.
const LANGUAGES: LanguageEntry[] = [
  {
    value: 'fr',
    code: 'FR',
    flag:
      'linear-gradient(90deg, #000091 0 33.333%, #ffffff 33.333% 66.666%, #e1000f 66.666% 100%)',
    label: 'Français',
  },
  {
    value: 'ht',
    code: 'HT',
    flag: 'linear-gradient(180deg, #00209f 0 50%, #d21034 50% 100%)',
    label: 'Kreyòl',
  },
]

/**
 * A flat 3:2 flag. The hairline ring is not decoration: the tricolore's
 * middle band is white, and without an edge it dissolves into the white
 * header and reads as two floating stripes.
 */
function FlagMark({
  entry,
  className,
}: {
  entry: LanguageEntry
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block shrink-0 rounded-[1px] ring-1 ring-black/15 dark:ring-white/25',
        className,
      )}
      style={{ backgroundImage: entry.flag }}
    />
  )
}

// Hover timing: open feels instant, close is forgiving for jittery mice that
// briefly leave the menu while traveling between trigger and items.
const HOVER_OPEN_MS = 80
const HOVER_CLOSE_MS = 180

export type LanguageSwitcherProps = {
  /**
   * `responsive` (default) — flag only on `<sm`, flag + full name on `sm+`.
   * `compact`              — flag + 2-letter code (legacy).
   * `wide`                 — flag + full name, full-width (e.g., dialog footer).
   */
  variant?: 'responsive' | 'compact' | 'wide'
  /** Where to align the dropdown content. */
  align?: 'start' | 'center' | 'end'
  className?: string
  triggerClassName?: string
}

export function LanguageSwitcher({
  variant = 'responsive',
  align = 'end',
  className,
  triggerClassName,
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage()
  const current = LANGUAGES.find((l) => l.value === language) ?? LANGUAGES[0]

  // Controlled open state so hover and click can both drive it.
  const [open, setOpen] = useState(false)
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function clearTimers() {
    if (openTimer.current) {
      clearTimeout(openTimer.current)
      openTimer.current = null
    }
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  function scheduleOpen() {
    clearTimers()
    openTimer.current = setTimeout(() => setOpen(true), HOVER_OPEN_MS)
  }

  function scheduleClose() {
    clearTimers()
    closeTimer.current = setTimeout(() => setOpen(false), HOVER_CLOSE_MS)
  }

  function handleSelect(value: Language) {
    setLanguage(value)
    setOpen(false)
    clearTimers()
    // Blur the trigger so hover-open doesn't immediately re-trigger if the
    // user's cursor is still on it. Next mouseEnter (after they move away
    // and back) will reopen — same for keyboard tab.
    if (typeof document !== 'undefined') {
      ;(document.activeElement as HTMLElement | null)?.blur?.()
    }
  }

  return (
    // The wrapper handles hover for both trigger and content. Radix portals
    // the content out of the DOM tree, so we use Radix's onMouseEnter/Leave
    // on DropdownMenuContent too (further down).
    <div
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
      className={cn('inline-block', className)}
    >
      <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant === 'responsive' ? 'ghost' : 'outline'}
            size="sm"
            className={cn(
              'flex items-center gap-2 transition-all',
              // Responsive (header): flag-only on mobile = NO circular
              // pill (clean bare flag); the bordered pill returns at sm+
              // where the full language name shows alongside it.
              variant === 'responsive'
                ? 'rounded-md text-slate-700 hover:bg-slate-100 hover:text-red-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-red-400 sm:border sm:border-gray-200 sm:bg-white sm:shadow-sm sm:hover:bg-slate-50 sm:hover:border-red-200 dark:sm:bg-slate-900 dark:sm:border-slate-700'
                : 'rounded-md border-gray-200 bg-white shadow-sm hover:bg-slate-50 hover:border-red-200 dark:bg-slate-900 dark:border-slate-700 dark:hover:bg-slate-800',
              // Min 44x44 tap target on mobile (Apple/Google a11y guideline);
              // shrink to a tighter pill on sm+ where mouse users dominate.
              'h-11 sm:h-9 min-w-[44px] sm:min-w-0 justify-center sm:justify-start',
              variant === 'wide' && 'w-full justify-between h-12 sm:h-12 text-base',
              variant === 'responsive' ? 'px-2 sm:px-3' : 'px-3',
              triggerClassName,
            )}
            aria-label={`Language: ${current.label}`}
          >
            <span className="flex items-center gap-2">
              {/* Two sizes, because the mark has two jobs. Below sm it
                  is alone in a 48px button beside the 32px menu mark,
                  and a 20px chip reads as a sticker on an empty square;
                  27×18 holds that slot without outshouting the mark,
                  which is an outline where this is filled colour. From
                  sm a word follows it and it goes back to being a mark
                  in front of that word. */}
              <FlagMark
                entry={current}
                className="h-[18px] w-[27px] sm:h-[14px] sm:w-[21px]"
              />
              {variant === 'wide' && (
                <span className="text-sm normal-case font-semibold text-slate-600 dark:text-slate-300">
                  {current.label}
                </span>
              )}
              {variant === 'compact' && (
                <span className="text-xs uppercase font-semibold text-slate-600 dark:text-slate-300">
                  {current.code}
                </span>
              )}
              {variant === 'responsive' && (
                // Same step as a desktop nav link — text-sm, bold,
                // uppercase, tracking-wide — so the switcher reads as
                // one more item in that row instead of a widget parked
                // beside it. No colour of its own: it inherits the
                // button's, which is what makes hover redden the flag,
                // the word and the chevron together.
                <span className="hidden sm:inline text-sm font-bold uppercase tracking-wide">
                  {current.label}
                </span>
              )}
            </span>
            <ChevronDown
              className={cn(
                // `size-3`, not `h-3 w-3`: Button's base class carries
                // [&_svg:not([class*='size-'])]:size-4, which outranks a
                // plain h-/w- pair on specificity — measured, this
                // chevron was drawing at 16px no matter what it asked
                // for. 12px is the nav's own megamenu chevron.
                'size-3 opacity-60',
                // Hide the chevron on mobile flag-only view to keep the button tight
                variant === 'responsive' && 'hidden sm:inline-block',
              )}
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align={align}
          className="min-w-[180px]"
          // Keep open while the cursor is over the menu items; close when it
          // leaves them. This pairs with the wrapper's mouse handlers above.
          onMouseEnter={clearTimers}
          onMouseLeave={scheduleClose}
        >
          {LANGUAGES.map((lang) => {
            const active = lang.value === language
            return (
              <DropdownMenuItem
                key={lang.value}
                onSelect={(e) => {
                  // Stop Radix from auto-returning focus to the trigger;
                  // we handle blur ourselves so hover-open doesn't re-fire.
                  e.preventDefault()
                  handleSelect(lang.value)
                }}
                className="flex items-center gap-2.5 cursor-pointer"
                // The tick is gone, so the current language has to be
                // legible some other way — it is the red that the nav
                // already uses for "you are here", plus the weight.
                // aria-current carries the same fact to a screen
                // reader, which the tick never did.
                aria-current={active ? 'true' : undefined}
              >
                <FlagMark entry={lang} className="h-[14px] w-[21px]" />
                <span
                  className={cn(
                    'flex-1',
                    active
                      ? 'font-bold text-red-600 dark:text-red-400'
                      : 'font-medium',
                  )}
                >
                  {lang.label}
                </span>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
