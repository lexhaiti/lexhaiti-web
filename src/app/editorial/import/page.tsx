'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  ArrowRight,
  Braces,
  FileText,
  LayoutDashboard,
  Newspaper,
} from 'lucide-react'

import { useT } from '@/i18n/useT'
import { cn } from '@/lib/utils'
import LegalTextImportPanel from './_panels/LegalTextImportPanel'
import MoniteurImportPanel from './_panels/MoniteurImportPanel'
import JsonImportPanel from './_panels/JsonImportPanel'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'

type Tab = 'legal' | 'moniteur' | 'json'

// Copy lives at `editorial.import.chooser.*` in i18n/{fr,ht}.ts.

export default function EditorialImportPage() {
  const { t } = useT()
  // `?type=moniteur` lets the Moniteur list-page deep-link straight into
  // the Moniteur import panel (the prior implementation pointed at a
  // dead /editorial/moniteur/import path). Default stays "legal".
  const searchParams = useSearchParams()
  const initialTab: Tab = (() => {
    const t = searchParams?.get('type')
    if (t === 'moniteur') return 'moniteur'
    if (t === 'json') return 'json'
    return 'legal'
  })()
  const [tab, setTab] = useState<Tab>(initialTab)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Page header */}
      <StandardPageHeader
        breadcrumbs={[
          { label: t('editorial.import.chooser.crumbs.home'), href: '/' },
          {
            label: t('editorial.import.chooser.crumbs.editor'),
            href: '/profile',
          },
          { label: t('editorial.import.chooser.crumbs.import') },
        ]}
        title={t('editorial.import.chooser.title')}
        subtitle={t('editorial.import.chooser.subtitle')}
      />

      <div className="container py-10 lg:py-14">
        {/* Type chooser — two large segmented cards. Click flips the
            content below in-place (no navigation). */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary/65 mb-4">
            {t('editorial.import.chooser.chooseType')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            <ChooserButton
              active={tab === 'legal'}
              onClick={() => setTab('legal')}
              icon={FileText}
              label={t('editorial.import.chooser.legalTab')}
              desc={t('editorial.import.chooser.legalDesc')}
            />
            <ChooserButton
              active={tab === 'moniteur'}
              onClick={() => setTab('moniteur')}
              icon={Newspaper}
              label={t('editorial.import.chooser.moniteurTab')}
              desc={t('editorial.import.chooser.moniteurDesc')}
            />
            <ChooserButton
              active={tab === 'json'}
              onClick={() => setTab('json')}
              icon={Braces}
              label={t('editorial.import.chooser.jsonTab', {
                fallback: 'JSON (dev)',
              })}
              desc={t('editorial.import.chooser.jsonDesc', {
                fallback:
                  'Bypass OCR / parser — payload structuré, idempotent.',
              })}
            />
          </div>
        </div>

        {/* Selected panel */}
        <div className="w-full">
          {tab === 'legal' ? (
            <LegalTextImportPanel />
          ) : tab === 'moniteur' ? (
            <MoniteurImportPanel />
          ) : (
            <JsonImportPanel />
          )}
        </div>

        {/* Quick link to the Moniteur dashboard — useful for the editor to
            check the status of in-flight parses or jump to a previously
            uploaded issue's review page. Only relevant when the Moniteur
            tab is active. */}
        {tab === 'moniteur' && (
          <div className="mt-10 flex justify-end">
            <Link
              href="/editorial/moniteur"
              className="group inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground-secondary hover:border-primary/40 hover:text-primary transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              {t('editorial.import.chooser.moniteurDashboard')}
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

function ChooserButton({
  active,
  onClick,
  icon: Icon,
  label,
  desc,
}: {
  active: boolean
  onClick: () => void
  icon: React.ComponentType<{ className?: string }>
  label: string
  desc: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'group flex items-start gap-4 rounded-lg border p-5 lg:p-6 text-left',
        'transition duration-200',
        active
          ? 'border-primary bg-primary/[0.04] dark:bg-primary/[0.12] shadow-sm'
          : 'border-border bg-card hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm',
      )}
    >
      <div
        className={cn(
          'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border transition-colors',
          active
            ? 'bg-primary text-white border-primary'
            : 'bg-primary/5 dark:bg-primary/15 text-primary border-primary/10 group-hover:bg-primary/10 dark:group-hover:bg-primary/20',
        )}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'text-base lg:text-lg font-bold leading-tight mb-1',
            active ? 'text-primary' : 'text-primary/90',
          )}
        >
          {label}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {desc}
        </p>
      </div>
    </button>
  )
}
