'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signOut, useSession } from 'next-auth/react'
import {
  FileText,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Plus,
  ShieldCheck,
  User as UserIcon,
  Users,
} from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'
// Copy lives at `userMenu.*` in i18n/{fr,ht}.ts.

/**
 * "+" header button — opens a dropdown with the editorial quick
 * actions: per-type import shortcuts ("Importer un texte", "Importer
 * un numéro Moniteur", "Importer JSON") plus the Console éditoriale
 * link at the bottom. Single focal point in the header instead of two
 * pills competing for attention.
 *
 * The Console éditoriale entry also lives in the avatar's UserMenu
 * dropdown — kept for muscle memory and the mobile-only path where
 * this button is hidden.
 */
export function AddTextButton({ className }: { className?: string }) {
  const { data: session, status } = useSession()
  const { t } = useT()
  const [open, setOpen] = useState(false)

  if (status !== 'authenticated') return null

  // Admins get an extra "Manage users" item at the bottom of the
  // dropdown. Hidden for editor/reviewer roles since they can't act
  // on the /admin/users endpoint anyway (403 server-side).
  const isAdmin = session?.user?.role === 'admin'
  const addText = t('userMenu.addText')
  return (
    <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={addText}
          title={addText}
          className={cn(
            'inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full',
            'bg-primary text-white shadow-sm',
            'hover:bg-primary/90 hover:shadow-md',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
            'transition',
            className,
          )}
        >
          <Plus className="w-4.5 h-4.5" strokeWidth={2.25} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-64">
        {/* Slimmed to two navigation entries — the dropdown is purely
            a fast jump to the editor's home + (for admins) the user
            management page. Import flows (legal text, Moniteur, JSON
            dev) all live as cards on the Console éditoriale instead,
            so this dropdown stays uncluttered as the corpus grows. */}
        <DropdownMenuItem asChild>
          <Link href="/editorial" className="cursor-pointer">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            {t('userMenu.editorial')}
          </Link>
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link href="/editorial/users" className="cursor-pointer">
              <Users className="mr-2 h-4 w-4" />
              {t('userMenu.manageUsers')}
            </Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Header widget — visible only when an editor is signed in.
 * Click-only avatar button (no hover, no chevron, no role icon).
 * Dropdown surfaces editorial entry points: profile, import, sign-out.
 */
export function UserMenu({ className }: { className?: string }) {
  const { data: session, status } = useSession()
  const { t } = useT()

  const [open, setOpen] = useState(false)

  if (status !== 'authenticated' || !session?.user) return null

  const email = session.user.email ?? ''
  const name = session.user.name ?? email.split('@')[0]
  const role = session.user.role ?? 'editor'
  const initial = (name[0] ?? 'E').toUpperCase()

  return (
    <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${name} (${role})`}
          className={cn(
            'inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full',
            'bg-gradient-to-br from-national to-red-700 text-sm font-bold text-white',
            'shadow-sm hover:shadow-md hover:ring-2 hover:ring-red-200',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-national focus-visible:ring-offset-2',
            'transition',
            className,
          )}
        >
          {initial}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-64">
        <DropdownMenuLabel className="px-3 py-3">
          <div className="text-sm font-semibold text-foreground truncate">
            {name}
          </div>
          <div className="text-xs text-muted-foreground truncate">{email}</div>
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            {role}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile" className="cursor-pointer">
            <UserIcon className="mr-2 h-4 w-4" />
            {t('userMenu.profile')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/editorial" className="cursor-pointer">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            {t('userMenu.editorial')}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault()
            setOpen(false)
            void signOut({ callbackUrl: '/' })
          }}
          className="cursor-pointer text-national-text focus:text-national-text focus:bg-national-surface"
        >
          <LogOut className="mr-2 h-4 w-4" />
          {t('userMenu.signOut')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


/**
 * Mobile-drawer expansion of the desktop ``UserMenu`` + ``AddTextButton``.
 *
 * Desktop puts both as separate header chips (avatar + "+" button)
 * which are hidden by ``md:flex`` on small screens. That left the
 * mobile drawer with no way for an editor to reach their profile,
 * the editorial console, the import shortcuts, or the sign-out
 * action. This component renders the same entries as a flat list of
 * links/buttons inside the drawer body when an editor is signed in,
 * so the mobile experience matches desktop without trying to stuff
 * a dropdown-inside-a-drawer.
 *
 * Renders nothing for signed-out visitors (the existing
 * "Connexion éditoriale" link below still handles their sign-in
 * entry point).
 */
export function MobileUserSection({ onItemClick }: { onItemClick: () => void }) {
  const { data: session, status } = useSession()
  const { t } = useT()

  if (status !== 'authenticated' || !session?.user) return null

  const email = session.user.email ?? ''
  const name = session.user.name ?? email.split('@')[0]
  const role = session.user.role ?? 'editor'
  const isAdmin = role === 'admin'
  const initial = (name[0] ?? 'E').toUpperCase()

  // Reuse the same Tailwind palette as the desktop UserMenu so the
  // header → drawer transition reads as the same control.
  const linkCls =
    'flex items-center gap-3 rounded-lg px-4 py-3 text-base font-semibold text-foreground-secondary hover:bg-national-surface hover:text-national-text transition-colors'

  return (
    <div className="border-b border-gray-100 pb-4 mb-4">
      {/* Identity card — mirrors the avatar dropdown header on desktop. */}
      <div className="flex items-center gap-3 rounded-lg px-4 py-3 bg-muted">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-national to-red-700 text-white text-sm font-bold shadow-sm">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-foreground truncate">
            {name}
          </div>
          <div className="text-xs text-muted-foreground truncate">{email}</div>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            {role}
          </div>
        </div>
      </div>

      {/* Profile + console — same destinations as the avatar dropdown. */}
      <div className="mt-3 space-y-1">
        <Link href="/profile" onClick={onItemClick} className={linkCls}>
          <UserIcon className="h-4 w-4" />
          {t('userMenu.profile')}
        </Link>
        <Link href="/editorial" onClick={onItemClick} className={linkCls}>
          <LayoutDashboard className="h-4 w-4" />
          {t('userMenu.editorial')}
        </Link>
      </div>

      {/* Import shortcuts — same set as the desktop "+" dropdown. */}
      <div className="mt-3">
        <div className="px-4 pb-1 text-[0.6875rem] font-bold uppercase tracking-widest text-muted-foreground">
          {t('userMenu.importGroup', { fallback: 'Importer' })}
        </div>
        <div className="space-y-1">
          <Link
            href="/editorial/import?type=legal_text"
            onClick={onItemClick}
            className={linkCls}
          >
            <FileText className="h-4 w-4" />
            {t('userMenu.importLegalText', {
              fallback: 'Texte légal (loi, décret, arrêté)',
            })}
          </Link>
          <Link
            href="/editorial/import?type=moniteur"
            onClick={onItemClick}
            className={linkCls}
          >
            <Newspaper className="h-4 w-4" />
            {t('userMenu.importMoniteur', {
              fallback: 'Numéro du Moniteur',
            })}
          </Link>
          {isAdmin && (
            <Link
              href="/editorial/users"
              onClick={onItemClick}
              className={linkCls}
            >
              <Users className="h-4 w-4" />
              {t('userMenu.manageUsers')}
            </Link>
          )}
        </div>
      </div>

      {/* Sign-out — red to match desktop's destructive-styled item. */}
      <button
        type="button"
        onClick={() => {
          onItemClick()
          void signOut({ callbackUrl: '/' })
        }}
        className="mt-3 w-full flex items-center gap-3 rounded-lg px-4 py-3 text-base font-semibold text-national-text hover:bg-national-surface transition-colors"
      >
        <LogOut className="h-4 w-4" />
        {t('userMenu.signOut')}
      </button>
    </div>
  )
}
