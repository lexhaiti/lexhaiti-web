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
  /** Shown in place of the code wherever the OS can draw it. */
  flag: string
  label: string
}

// The flag REPLACES the FR / HT mark rather than joining it, and that
// is the whole trick: Windows ships no flag glyphs, so a regional-
// indicator pair falls back to the two letters it is made of. A reader
// on Windows therefore sees exactly the FR / HT mark this switcher had
// before — not a broken box, and not "FR FR Français", which is what
// adding the flag beside the code would have given roughly a third of
// desktop readers.
//
// One thing to keep an eye on: a French tricolore on the French version
// of a HAITIAN corpus points at France, when the text it labels is
// Haiti's own official language. The flag is doing duty as a language
// mark here, not a statement of jurisdiction.
const LANGUAGES: LanguageEntry[] = [
  { value: 'fr', code: 'FR', flag: '🇫🇷', label: 'Français' },
  { value: 'ht', code: 'HT', flag: '🇭🇹', label: 'Kreyòl' },
]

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
              <span
                // Two sizes, because the flag has two jobs. Below sm it
                // is alone in a 48px button next to a 32px menu mark —
                // at 16px it read as a sticker on an empty square. 22px
                // holds that slot without outshouting the mark, which
                // is an outline where this is a filled colour block.
                // From sm it sits beside 14px uppercase text and goes
                // back to being a mark in front of a word.
                className="text-[22px] leading-none sm:text-[17px]"
                // The accessible name is on the Button; the flag is
                // decoration over the top of it.
                aria-hidden
              >
                {current.flag}
              </span>
              {variant === 'wide' && (
                <span className="text-sm normal-case font-semibold text-slate-600 dark:text-slate-300">
                  {current.label}
                </span>
              )}
              {variant === 'compact' && (
                <span className="text-xs uppercase font-semibold text-slate-600 dark:text-slate-300">
                  {current.value.toUpperCase()}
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
                <span className="w-5 text-base leading-none" aria-hidden>
                  {lang.flag}
                </span>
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
