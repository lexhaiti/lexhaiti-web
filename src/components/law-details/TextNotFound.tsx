'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/i18n/LanguageContext'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'

/**
 * Renders when a law slug doesn't resolve. Matches the navy-hero pattern
 * the rest of the law-detail surface uses — page title in the hero,
 * recovery action in the body — so a 404 reads as part of the same
 * surface and not a generic error screen.
 */
export function TextNotFound() {
  const { language } = useLanguage()
  const isFr = language === 'fr'

  return (
    <div className="bg-white dark:bg-slate-950 min-h-[60vh] flex flex-col">
      {/* Navy hero — same treatment as the law-detail / amendements
          pages so a 404 doesn't feel like a different app. */}
      <StandardPageHeader
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Lois' : 'Lwa', href: '/lois' },
          { label: isFr ? 'Texte non trouvé' : 'Tèks pa jwenn' },
        ]}
        title={isFr ? 'Texte non trouvé' : 'Tèks pa jwenn'}
        subtitle={isFr ? 'Page introuvable' : 'Paj pa jwenn'}
      />

      {/* Body — the recovery copy + back link, no border-or-card
          framing since the hero above already provides the structure. */}
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-10 py-12 lg:py-16 text-center">
        <p className="text-base text-slate-600 leading-relaxed">
          {isFr
            ? "Le texte que vous cherchez a peut-être été déplacé, ou il n'est pas encore numérisé. Revenez à la liste pour découvrir le corpus disponible."
            : 'Tèks ou ap chèche a ka deplase, oswa li poko nimerize. Retounen nan lis la pou dekouvri kòpis ki disponib.'}
        </p>
        <div className="mt-8">
          <Link
            href="/lois"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white px-7 py-3 text-sm font-bold transition active:scale-[0.99]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden />
            {isFr ? 'Retour à la liste' : 'Retounen nan lis la'}
          </Link>
        </div>
      </div>
    </div>
  )
}
