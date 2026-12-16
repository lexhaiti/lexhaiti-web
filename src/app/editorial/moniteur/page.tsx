'use client'

import { useT } from '@/i18n/useT'
import { MoniteurAdminTable } from '@/app/moniteur/_components/MoniteurAdminTable'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'

// Editorial dashboard for Moniteur issues. The table body lives in
// the shared ``MoniteurAdminTable`` so the public /moniteur page can
// also surface it inline under a "Vue éditeur" toggle — clicking the
// toggle there shouldn't navigate away from the public listing.

export default function MoniteurDashboardPage() {
  const { t } = useT()

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <StandardPageHeader
        breadcrumbs={[
          { label: t('editorial.moniteur.list.crumbs.home'), href: '/' },
          {
            label: t('editorial.moniteur.list.crumbs.editor'),
            href: '/profile',
          },
          { label: t('editorial.moniteur.list.crumbs.moniteur') },
        ]}
        title={t('editorial.moniteur.list.title')}
        subtitle={t('editorial.moniteur.list.subtitle')}
      />

      <div className="container py-12 lg:py-16">
        <MoniteurAdminTable />
      </div>
    </div>
  )
}
