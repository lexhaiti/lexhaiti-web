'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowRight, ChevronDown, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { Button } from '@/components/ui/button'
import BrandLogo from '@/components/shared/BrandLogo'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'
import { MENU_DATA } from '@/components/layout/menu'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import {
  AddTextButton,
  MobileUserSection,
  UserMenu,
} from '@/components/layout/UserMenu'

// --- Utility: Check Active State ---
// Active when (a) the pathname matches, and (b) every query param the link
// declares matches the current URL. With a query, exact-match wins (so
// /lois?category=constitution highlights only CONSTITUTION). Without a
// query, the link is active only when NO discriminating filter is set —
// that way the bare "CODES & LOIS" doesn't ALSO highlight on a
// Constitution / Droit Fiscal / Récents view, since a more specific
// sibling owns that view.
//
// `theme`, `status`, and `sort` are included alongside category/sub-
// category because the megamenu has links scoped by all of them
// (Thématiques column, "Lois récentes" sort link, "Abrogées" status
// link). Without them, /lois?theme=droit_fiscal would highlight both
// the bare "CODES & LOIS" item AND the dedicated theme item.
const _DISCRIMINATING_PARAMS = [
  'category',
  'code_subcategory',
  'theme',
  'status',
  'sort',
] as const

function isPathActive(
  pathname: string | null,
  search: URLSearchParams | null,
  href: string,
) {
  if (!pathname) return false
  if (href === '/') return pathname === '/'
  const [hPath, hQuery] = href.split('?')
  if (!pathname.startsWith(hPath)) return false
  if (!hQuery) {
    return !_DISCRIMINATING_PARAMS.some((p) => search?.get(p))
  }
  const required = new URLSearchParams(hQuery)
  for (const [k, v] of required.entries()) {
    if (search?.get(k) !== v) return false
  }
  return true
}

// --- Menu mark ---
// Lucide's Menu / X, cross-faded. The previous mark was three hand-rolled
// bars at 24 / 16 / 20px, asymmetric on purpose to suggest a document
// outline — but at 24px that intent does not survive: it reads as three
// bars someone failed to line up, and its 2px rounded spans sat beside a
// page drawn entirely in Lucide's 2px stroke. One icon set, one weight.
// The rotation gives the swap a direction without animating geometry
// that has to land exactly.
// The menu glyph: three rounded squares and a circle on a 2x2 grid.
// Not in Lucide — the circle in the fourth cell is the whole point of
// the mark — so it is authored to sit in the same system: 24x24 box,
// 2px stroke, round joins, 3px margins, and the circle's r=4 giving it
// the same 8px footprint as each square so the grid stays even.
function GridMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="8" height="8" rx="2.5" />
      <rect x="13" y="3" width="8" height="8" rx="2.5" />
      <rect x="3" y="13" width="8" height="8" rx="2.5" />
      <circle cx="17" cy="17" r="4" />
    </svg>
  )
}

function MenuMark({ isOpen }: { isOpen: boolean }) {
  // CSS, not framer-motion. Driving the cross-fade from `animate` meant
  // neither layer carried an opacity until hydration ran, so the
  // server-rendered markup painted the X on top of the Menu — the same
  // trap as the header's old slide-in, caught by reading the SSR HTML.
  // Classes put the right state in the markup; the transition is then
  // just decoration on top of something already correct.
  const layer =
    'absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none'
  // `size-8`, not `h-8 w-8`. Button's base class carries
  // `[&_svg:not([class*='size-'])]:size-4`, which outranks a plain
  // h-/w- pair on specificity — the mark asked for 24px and the
  // browser drew 16. Spelling the size with `size-` both sets it and
  // opts the svg out of that rule. 32px against the 48px emblem:
  // the mark is an outline and the emblem a filled disc, so matching
  // their heights outright would make the mark the louder of the two.
  return (
    <span className="relative block size-8">
      <span
        className={cn(
          layer,
          isOpen ? 'opacity-0 -rotate-90' : 'opacity-100 rotate-0',
        )}
      >
        <GridMark className="size-8" />
      </span>
      <span
        className={cn(
          layer,
          isOpen ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90',
        )}
      >
        <X className="size-8" aria-hidden />
      </span>
    </span>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)

  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { t } = useT()

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Any navigation closes the drawer. Every link inside it used to
  // carry its own `closeMenu`, which works right up until one doesn't
  // — the logo in the drawer's own header was exactly that link, and
  // it left the panel sitting over the page it had just opened. This
  // makes closing a property of navigating rather than something each
  // link has to remember. The logo also calls setMobileOpen(false)
  // directly, because tapping it on `/` navigates to the route you
  // are already on: the pathname never changes and this effect never
  // fires.
  useEffect(() => {
    setMobileOpen(false)
    setActiveMegaMenu(null)
  }, [pathname, searchParams])

  const handleMegaMenuOpen = (labelKey: string) => setActiveMegaMenu(labelKey)
  const handleMegaMenuClose = () => setActiveMegaMenu(null)

  return (
    <>
      <motion.header
        className={cn(
          // `site-header` carries `container-type: inline-size` so the
          // brand lockup can ask how wide this bar is in units of its
          // own text. See the note in globals.css.
          'site-header fixed top-0 z-50 w-full transition duration-300',
          // 1. Enforce consistent height/padding so it doesn't narrow
          'h-20',

          // 2. On scroll, switch to a fully opaque white background.
          //
          // The previous behavior used a semi-transparent
          // `bg-white/85 backdrop-blur-md` glass effect, which looked
          // beautiful on bright pages but produced a muddy mid-blue
          // band when scrolled over the dark navy page headers
          // (`bg-primary` on /lois, /loi/[slug], /moniteur/[id], etc.):
          // the navy bled through the 15% transparency and clashed with
          // the white text the header otherwise needs to hold.
          // Solid white avoids that boundary problem at the cost of a
          // touch less polish — worth the trade since the dark headers
          // are the most common landing surfaces.
          scrolled ? 'bg-card shadow-sm' : 'bg-card',
        )}
        // No entrance animation. It used to slide in from y:-100,
        // which means the site's entire navigation sits off-screen
        // until the client runtime boots and framer-motion runs it
        // back. Any failure on that path — a blocked dev resource, a
        // chunk that 404s, JS disabled — leaves the header parked
        // above the viewport with no way to get it back. A nav bar is
        // not worth a half-second flourish that can hide it.
      >
        {/* Permanent red gradient — visual brand spine that anchors the header
            and merges seamlessly with the megamenu's own top accent when open. */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-national via-national to-national" />

        {/* Same `container` as every page body (globals.css caps it at
            max-w-7xl). The bar used to be full-bleed with its own
            padding scale, so on a wide display the logo and nav sat far
            outside the text column they belong to — a 2432px header over
            a 1216px page. */}
        <div className="container h-full flex items-center justify-between">
          {/* 1. LOGO (Always Visible) */}
          {/* The shrink lock is back. It was lifted to buy room at
              200% text zoom and restored within the hour: unlocked,
              the wordmark overflowed its own box by 89px at normal
              size. The zoom headroom came from the gutter and the
              emblem instead, both now in pixels. */}
          <div className="relative z-20 flex-shrink-0">
            <BrandLogo
              // One step down the scale on each side of the 1440 break:
              // 16px below it, 20px above. It was 20/28. The scale is
              // 12/14/16/20/28, so these are its own steps rather than
              // numbers picked to look right — `text-lg` and `text-xl`
              // are both 20px here, which is why the smaller value is
              // `text-base`.
              //
              // The wordmark and the emblem still change at the same
              // width: 28px lettering next to a 48px badge read as two
              // lockups fighting, and so would 20px next to 56px. See
              // BrandLogo for why that width is 1440 and not a named
              // breakpoint.
              titleClassName="text-foreground font-black text-base tracking-tighter min-[1440px]:text-xl"
              // `tracking-wider`, not `widest`. 12px is the bottom of
              // the type scale, so the tagline cannot get smaller —
              // but it can get narrower, and its width is what the
              // lockup's width actually is: measured at 375px, the
              // whole mark was 201px with an 85px wordmark and a
              // 145px tagline under it. Dropping the wordmark a step
              // alone changed nothing about the mark's footprint.
              // `brand-tagline` is the hook for the container query in
              // globals.css that drops this line under heavy text
              // zoom. The note there explains why it is a container
              // query and not a media query.
              taglineClassName=" brand-tagline text-xs font-bold uppercase tracking-wider mt-0.5"
              // Uses the BrandLogo default size (48px, 56px from
              // 1440px) — no override needed. Slightly bigger than the pre-emblem
              // brand mark; gives the new engraved detail room to read
              // at iPhone glance distance.
              showTagline={true}
              taglineKey={t('nav.logoTagline')}
            />
          </div>

          {/* 2. DESKTOP NAVIGATION */}
          <nav
            className="hidden xl:flex items-center gap-6 mx-8 h-full"
            onMouseLeave={handleMegaMenuClose}
          >
            {MENU_DATA.map((item, index) => (
              <div
                key={index}
                className="h-full flex items-center"
                onMouseEnter={() =>
                  item.type === 'megamenu' && handleMegaMenuOpen(item.labelKey)
                }
              >
                {/* Main Nav Links */}
                <Link
                  href={item.href || '#'}
                  className={cn(
                    'group relative flex items-center gap-1 text-sm font-bold uppercase tracking-wide transition-colors h-full',
                    isPathActive(pathname, searchParams, item.href!) ||
                      activeMegaMenu === item.labelKey
                      ? // The active item had no dark variant, so it stayed
                        // red-600 on slate-900 at 3.74:1 — the one nav state
                        // that never got the dark pass its own hover rule did.
                        'text-national-text'
                      : 'text-foreground hover:text-national-text',
                  )}
                >
                  {t(item.labelKey)}
                  {item.type === 'megamenu' && (
                    <ChevronDown
                      className={cn(
                        'h-3 w-3 transition-transform duration-200',
                        activeMegaMenu === item.labelKey
                          ? 'rotate-180'
                          : 'opacity-50',
                      )}
                    />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* --- FULL WIDTH MEGA MENU (single instance, avoids overlap) --- */}
          <AnimatePresence mode="wait">
            {(() => {
              const activeItem = MENU_DATA.find(
                (item) =>
                  item.type === 'megamenu' && item.labelKey === activeMegaMenu,
              )
              if (!activeItem) return null
              return (
                <motion.div
                  key={activeItem.labelKey}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                  className="fixed left-0 right-0 top-20 bg-card border-b border-gray-100 dark:border-slate-800 shadow-xl z-40"
                  onMouseEnter={() => handleMegaMenuOpen(activeItem.labelKey)}
                  onMouseLeave={handleMegaMenuClose}
                >
                  {/* Red Accent Line at top of menu */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-national via-national to-national" />

                  <div className="container mx-auto px-4 py-8">
                    <div className="flex gap-12">
                      {/* Left: Section Info */}
                      <div className="w-1/4 pr-8 border-r border-gray-100 dark:border-slate-800">
                        <h2 className="text-2xl font-black text-foreground mb-2">
                          {t(activeItem.labelKey)}
                        </h2>
                        {activeItem.descriptionKey && (
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t(activeItem.descriptionKey)}
                          </p>
                        )}
                        <div className="mt-6">
                          <Link
                            href="/lois"
                            onClick={handleMegaMenuClose}
                            className="inline-flex items-center text-sm font-bold text-national-text hover:text-national-text hover:underline"
                          >
                            {t('menu.footer.viewAllTexts')}{' '}
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        </div>
                      </div>

                      {/* Right: Grid Content */}
                      <div className="flex-1 grid grid-cols-3 gap-8">
                        {activeItem.columns?.map((column, colIndex) => (
                          <div key={colIndex} className="space-y-4">
                            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-national" />
                              {t(column.titleKey)}
                            </h3>
                            <ul className="space-y-2">
                              {column.items.map((subItem) => (
                                <li key={subItem.labelKey}>
                                  <Link
                                    href={subItem.href}
                                    onClick={handleMegaMenuClose}
                                    className="group block py-1"
                                  >
                                    <span className="text-sm font-semibold text-foreground-secondary transition-colors group-hover:text-national-text">
                                      {t(subItem.labelKey)}
                                    </span>
                                    {subItem.descriptionKey && (
                                      <p className="text-xs text-muted-foreground group-hover:text-slate-500 dark:group-hover:text-slate-400 line-clamp-1">
                                        {t(subItem.descriptionKey)}
                                      </p>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })()}
          </AnimatePresence>

          {/* 3. RIGHT ACTIONS (Add-text "+" + User menu + Language + Mobile) */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              {/* "+" — opens a dropdown with the per-type import
                  shortcuts and the Console éditoriale entry at the
                  bottom. Editor-only; single focal point in place of
                  the earlier "Console pill + Plus button" pair. */}
              <AddTextButton />
              <UserMenu />
            </div>

            {/* Theme toggle — desktop-only from here. (An older comment
                called it editorial-only, claiming the component checks
                ``useEditorMode`` and renders nothing for the public. It
                does not: ThemeToggle.tsx has no such check, and display
                settings are for every reader.) On a phone the
                bar was carrying four controls; display settings are a
                set-once preference, so it moves into the drawer and
                leaves the language switcher — which a bilingual corpus
                genuinely needs one tap away — in the bar. */}
            <div className="hidden xl:block">
              <ThemeToggle />
            </div>

            {/* Language switcher — in the bar at every width, immediately
                left of the menu button. A bilingual corpus is the one
                control worth a permanent slot: a reader on the wrong
                language can't use the page at all, and burying that two
                taps deep in the drawer costs more than the space it
                saves. Display settings stay in the drawer; they are set
                once and never again.

                The overrides exist because the trigger now sits beside a
                48px button: `h-12` below xl matches it (and replaces the
                component's own `sm:h-9`, which would otherwise win on
                tablet by media query), while xl+ keeps the tighter 36px
                pill where the menu button is gone. `hover:bg-transparent`
                drops the grey square from the borderless mobile state,
                where it was the same square the menu mark had removed —
                the bordered sm+ pill keeps its fill, since a button with
                an edge is allowed to light up inside it. */}
            <div className="hidden xl:block">
              <LanguageSwitcher
                variant="responsive"
                triggerClassName="h-9 hover:bg-transparent dark:hover:bg-transparent"
              />
            </div>

            {/* Mobile Trigger */}
            <Button
              variant="ghost"
              size="icon"
              aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="xl:hidden h-12 w-12 rounded-md text-foreground-secondary transition-colors hover:bg-transparent hover:text-national-text dark:hover:bg-transparent"
              onClick={() => setMobileOpen(true)}
            >
              <MenuMark isOpen={mobileOpen} />
            </Button>
          </div>
        </div>
      </motion.header>

      {/* --- 4. MOBILE DRAWER (Slide-in) --- */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm xl:hidden"
            />

            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label={t('nav.menuOpen')}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-[61] w-full md:w-1/2 bg-card shadow-2xl xl:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <BrandLogo
                  onClick={() => setMobileOpen(false)}
                  titleClassName="text-foreground font-bold text-lg"
                  taglineClassName="hidden"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t('nav.menuClose')}
                  onClick={() => setMobileOpen(false)}
                  className="h-12 w-12 rounded-md transition-colors hover:bg-transparent hover:text-national-text dark:hover:bg-transparent"
                >
                  {/* Same `size-` spelling and same 32px as the bar's
                      mark: the drawer header carries the same 48px
                      emblem, so open and closed read at one scale. */}
                  <X className="size-8" aria-hidden />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {/* Editor-only quick actions (profile, console,
                    imports, sign-out). Hidden for signed-out
                    visitors — they still get the
                    "Connexion éditoriale" link below. Fixes the gap
                    where mobile users had no way to log out or hit
                    the import shortcuts that the desktop "+" /
                    avatar buttons provide. */}
                <MobileUserSection onItemClick={() => setMobileOpen(false)} />
                {MENU_DATA.map((item, index) => (
                  <MobileMenuItem
                    key={index}
                    item={item}
                    closeMenu={() => setMobileOpen(false)}
                  />
                ))}

                {/* Items missing from MENU_DATA but expected by mobile users
                    (subagent audit found these gaps): advanced search +
                    editor sign-in. Both live in the footer/header on
                    desktop only. */}
                {/* No rule above these two. They were fenced off as
                    "settings", but they are rows of the same list in
                    the same card, and the line only announced a
                    section that isn't one. The parent's `space-y-2`
                    gives them the same gap every other row gets. */}
                <div className="space-y-2">
                  {/* "Recherche avancée" was listed here and is gone at
                      the owner's request: the hero already carries the
                      search, one screen up, so this was the same door
                      twice. /recherche/avancee still works for anyone
                      who has the link. The editor sign-in link went the
                      same way earlier; /sign-in is likewise unadvertised,
                      not removed. */}

                  {/* Language. It sat in the bar for a while and is back
                      here: wherever there is a drawer, the bar is the
                      scarcest row on the site, and a control set once per
                      visit does not need a permanent seat in it. At xl+,
                      where no drawer exists, the bar keeps it. Only ever
                      one of the two is rendered. */}
                  <LanguageSwitcher
                    variant="wide"
                    align="start"
                    className="block w-full"
                    triggerClassName={cn(
                      MOBILE_ROW_CARD,
                      // `h-auto` undoes the variant's own `h-12 sm:h-12`,
                      // which would otherwise hold this row 4px short of
                      // the cards above it.
                      'h-auto w-full justify-between px-4 py-3.5',
                    )}
                  />

                  {/* Both controls in this drawer open an overlay of
                      their own — the language switcher a dropdown, the
                      display settings a dialog — and both were
                      unusable on a phone until now: every overlay
                      primitive in components/ui sat at `z-50` while
                      this drawer sits at `z-61`, so the menu and the
                      dialog opened BEHIND the panel they were opened
                      from. Measured: the menu rendered at 180×74 with
                      `aria-expanded="true"`, invisible and untappable.
                      The primitives are at `z-[70]` now. The layer
                      order is header 50, drawer 60/61, overlays 70. */}
                  {/* Display settings, moved off the bar. Given a label
                      so it reads as a row among rows — an unlabelled icon
                      under a column of text links looks like something
                      that fell out of the bar, which is exactly what it
                      is. It renders for every reader, signed in or not. */}
                  <ThemeToggle
                    label={t('theme.openSettings')}
                    className={cn(
                      MOBILE_ROW_CARD,
                      'flex w-full items-center justify-between px-4 py-3.5',
                    )}
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * The drawer's row look, in one place.
 *
 * The navigation cards (ACCUEIL, CONSTITUTION, …) and the two controls
 * at the foot of the list — language and display settings — are rows of
 * the same list, so they are rows of the same shape. The controls used
 * to be borderless text, which read as leftovers that had fallen out of
 * the toolbar rather than as entries a reader is meant to tap.
 */
const MOBILE_ROW_CARD = [
  'rounded-md border border-slate-200/70 dark:border-slate-800 bg-card',
  'shadow-row',
  'text-base font-semibold text-foreground',
  'hover:border-national-border dark:hover:border-red-900/50',
  'hover:bg-red-50/50 dark:hover:bg-red-950/30 hover:text-national-text',
  'transition duration-200 active:scale-[0.99]',
].join(' ')

// --- MOBILE SUB-COMPONENT ---
function MobileMenuItem({
  item,
  closeMenu,
}: {
  item: any
  closeMenu: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useT()

  if (item.type === 'link') {
    return (
      <Link
        href={item.href}
        onClick={closeMenu}
        className={cn('group relative block px-4 py-3.5', MOBILE_ROW_CARD)}
      >
        <span className="relative z-10">{t(item.labelKey)}</span>
        {/* Subtle red accent bar on hover — slides in from the left. */}
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-r-full bg-national opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden
        />
      </Link>
    )
  }

  return (
    <div
      className={cn(
        'rounded-md border bg-card overflow-hidden',
        'transition duration-200',
        isOpen
          ? 'border-national-border dark:border-red-900/50 shadow-row-open'
          : 'border-slate-200/70 dark:border-slate-800 shadow-row',
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className={cn(
          'flex w-full items-center justify-between px-4 py-3.5',
          'text-left transition-colors',
          isOpen
            ? 'bg-red-50/40 dark:bg-red-950/30'
            : 'bg-card hover:bg-slate-50 dark:hover:bg-slate-800',
        )}
      >
        <span
          className={cn(
            'text-base font-semibold transition-colors',
            isOpen ? 'text-national-text' : 'text-foreground',
          )}
        >
          {t(item.labelKey)}
        </span>
        <span
          className={cn(
            'inline-flex items-center justify-center w-7 h-7 rounded-md',
            'transition duration-300',
            isOpen
              ? 'bg-national-surface dark:bg-red-900/40 text-national-text'
              : 'bg-muted text-muted-foreground',
          )}
        >
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-300',
              isOpen && 'rotate-180',
            )}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.18, ease: 'easeOut' },
            }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-4 pb-4 pt-3 space-y-5 border-t border-red-100/60 dark:border-red-900/40 bg-gradient-to-b from-red-50/30 dark:from-red-950/20 to-transparent">
              {item.columns?.map((column: any, colIndex: number) => (
                <div key={colIndex}>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-red-600/80">
                    {t(column.titleKey)}
                  </h4>
                  <div className="space-y-0.5">
                    {column.items.map((subItem: any) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={closeMenu}
                        className={cn(
                          'flex items-center justify-between gap-2',
                          'py-2 px-2 rounded-md',
                          'text-sm font-medium text-foreground-secondary',
                          'hover:bg-white dark:hover:bg-slate-800 hover:text-red-700 dark:hover:text-red-400',
                          'transition-colors duration-150',
                          'active:bg-national-surface dark:active:bg-red-950/40',
                        )}
                      >
                        <span>{t(subItem.labelKey)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
