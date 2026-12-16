'use client'

/**
 * Create a new draft decision via raw JSON paste. Auth-gated on the
 * client side via useEditorMode — RSC stub kept simple so we can share
 * the textarea + preview UI with the edit-JSON view.
 */

import Link from 'next/link'
import { Loader2 } from 'lucide-react'

import {
  BackToListLink,
  DecisionJsonEditor,
} from '@/components/jurisprudence/DecisionJsonEditor'
import { useT } from '@/i18n/useT'
import { useEditorMode } from '@/lib/hooks/useEditorMode'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'

export default function NewDecisionPage() {
  const { isEditor, status: authStatus } = useEditorMode()
  const { t, language } = useT()
  const isFr = language !== 'ht'

  if (authStatus === 'loading') {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!isEditor) {
    return (
      <div className="container py-12">
        <div className="rounded-lg border border-gold-border dark:border-amber-500/30 bg-gold-surface dark:bg-amber-500/10 p-6 max-w-3xl">
          <p className="text-sm text-foreground-secondary">
            {t('decisionEditor.list.requiresEditor')}
          </p>
          <Link
            href="/sign-in"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {t('decisionEditor.list.signIn')} →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <StandardPageHeader
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Éditorial' : 'Editoryal', href: '/editorial' },
          {
            label: t('jurisprudence.breadcrumb'),
            href: '/editorial/jurisprudence',
          },
          { label: t('decisionEditor.list.newDecision') },
        ]}
        title={t('decisionEditor.json.title')}
        subtitle={t('decisionEditor.json.desc')}
      />

      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 py-6 lg:py-8 space-y-4">
        <BackToListLink />
        <DecisionJsonEditor />
      </div>
    </div>
  )
}
