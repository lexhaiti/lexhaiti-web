'use client'

import { useRef, useState } from 'react'
import { ChevronDown, Globe } from 'lucide-react'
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
  /** Two-letter mark: the whole label on a phone, the menu's row mark. */
  code: string
  label: string
}

// No flag. A flag is a country and these are two languages, both of
// them Haiti's own — a tricolore on the French version of a HAITIAN
// corpus pointed at France, which is not a claim this project wants to
// make about its own law. The globe says "language" and claims nothing,
// and it is Lucide at the same 2px stroke as every other glyph on the
// site, where a flag was always a foreign object in that set.
//
// The globe cannot say WHICH language, though, so the text beside it
// has to: FR on a phone, the full name from sm. That is why the code
// survives even though nothing calls the `compact` variant any more.
const LANGUAGES: LanguageEntry[] = [
  { value: 'fr', code: 'FR', label: 'Français' },
  { value: 'ht', code: 'HT', label: 'Kreyòl' },
]

// Hover timing: open feels instant, close is forgiving for jittery mice that
// briefly leave the menu while traveling between trigger and items.
const HOVER_OPEN_MS = 80
const HOVER_CLOSE_MS = 180

export type LanguageSwitcherProps = {
  /**
   * `responsive` (default) — globe + code on `<sm`, globe + full name on `sm+`.
   * `compact`              — globe + 2-letter code (legacy).
   * `wide`                 — globe + full name, full-width (e.g., dialog footer).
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
              'flex items-center gap-2 transition',
              // Responsive (header): globe + code on mobile, bare with
              // no pill; the bordered pill returns at sm+ where the
              // full language name shows alongside it.
              variant === 'responsive'
                ? 'rounded-md text-foreground-secondary hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800 dark:hover:text-red-400 sm:border sm:border-gray-200 sm:bg-white sm:shadow-sm sm:hover:bg-slate-50 sm:hover:border-red-200 dark:sm:bg-slate-900 dark:sm:border-slate-700'
                : 'rounded-md border-border bg-card shadow-sm hover:bg-slate-50 hover:border-red-200 dark:hover:bg-slate-800',
              // Min 44x44 tap target on mobile (Apple/Google a11y guideline);
              // shrink to a tighter pill on sm+ where mouse users dominate.
              'h-11 sm:h-9 min-w-[44px] sm:min-w-0 justify-center sm:justify-start',
              // `sm:justify-between` as well as `justify-between`, and
              // the `sm:` half is the one that matters. The base
              // classes above carry `justify-center sm:justify-start`
              // for the header pill; twMerge drops the unprefixed
              // `justify-center` in favour of this line's
              // `justify-between`, but `sm:justify-start` is a
              // different variant, so it survives and wins from 640px
              // up by media query. The drawer row therefore packed its
              // chevron against the label on a tablet while looking
              // correct on a phone, where no `sm:` rule exists.
              // Measured at 820: the three nav rows put their chevron
              // 16px from the row's right edge, this one 239px.
              variant === 'wide' &&
                'w-full justify-between sm:justify-between h-12 sm:h-12 text-base',
              variant === 'responsive' ? 'px-2 sm:px-3' : 'px-3',
              triggerClassName,
            )}
            aria-label={`Language: ${current.label}`}
          >
            <span className="flex items-center gap-2">
              {/* `size-`, not `h-/w-`: Button's base class carries
                  [&_svg:not([class*='size-'])]:size-4 and outranks a
                  plain h-/w- pair on specificity. 18px below sm, where
                  the globe shares a 48px button with nothing but the
                  code and the 32px menu mark is its neighbour; 16px
                  from sm, the size of an icon in front of a word. */}
              <Globe className="size-[18px] sm:size-4 opacity-70" aria-hidden />
              {variant === 'responsive' && (
                // The globe says "language"; this says which one. On a
                // phone it is the only thing that does — an icon-only
                // switcher would leave a reader no way to tell what
                // they are currently reading.
                <span className="sm:hidden text-xs font-bold uppercase tracking-[0.1em] leading-none">
                  {current.code}
                </span>
              )}
              {variant === 'wide' && (
                // No size or colour of its own. `wide` is the drawer
                // row, and it sits in a column of text-base bold links
                // — a 14px semibold slate label among them read as a
                // caption that had wandered in. Inheriting also means
                // the whole row reddens together on press.
                <span>{current.label}</span>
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
                // button's, which is what makes hover redden the globe,
                // the word and the chevron together.
                <span className="hidden sm:inline text-sm font-bold uppercase tracking-wide">
                  {current.label}
                </span>
              )}
            </span>
            {variant === 'wide' ? (
              // The drawer's own chevron: the 28px tinted square that
              // CONSTITUTION, LÉGISLATION and THÉMATIQUES carry, not a
              // bare 12px glyph. This row sits in that column and has
              // to look like one of it — including the tint and the
              // 180° flip while the menu is open, so the row says the
              // same thing those do when they are expanded.
              <span
                className={cn(
                  'inline-flex items-center justify-center w-7 h-7 rounded-md shrink-0',
                  'transition duration-300',
                  open
                    ? 'bg-national-surface dark:bg-red-900/40 text-national-text'
                    : 'bg-muted text-muted-foreground',
                )}
              >
                <ChevronDown
                  className={cn(
                    'size-4 transition-transform duration-300',
                    open && 'rotate-180',
                  )}
                />
              </span>
            ) : (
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
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align={align}
          className={cn(
            'min-w-[180px]',
            // In the drawer the menu takes the row's own width. A
            // 180px panel hanging under a 343px card read as a
            // tooltip that had come loose, and it covered half of
            // the row below it while saying nothing about where it
            // came from. Radix publishes the trigger's width on the
            // content as this custom property.
            variant === 'wide' &&
              'w-[var(--radix-dropdown-menu-trigger-width)] min-w-0',
          )}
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
                className={cn(
                  'flex items-center gap-2.5 cursor-pointer',
                  // 32px is a mouse target. In the drawer these are
                  // the only two things on the page a thumb has to
                  // hit, so they get the 44px the platform guidelines
                  // ask for — the same height as the rows around them.
                  variant === 'wide' && 'py-3 text-base',
                )}
                // The tick is gone, so the current language has to be
                // legible some other way — it is the red that the nav
                // already uses for "you are here", plus the weight.
                // aria-current carries the same fact to a screen
                // reader, which the tick never did.
                aria-current={active ? 'true' : undefined}
              >
                <span className="w-6 text-xs font-bold uppercase tracking-[0.12em] leading-none text-muted-foreground">
                  {lang.code}
                </span>
                <span
                  className={cn(
                    'flex-1',
                    active
                      ? 'font-bold text-national-text'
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
