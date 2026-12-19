// RSC — pure content page with cookie-based i18n + per-route metadata.
// Entrance animations are pure CSS (tailwindcss-animate `animate-in`)
// so no client component is needed.

import type { Metadata } from 'next'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const t = await getT(language)
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/legal' },
    title: t('legal.title', {
      fallback: language === 'fr' ? 'Mentions légales' : 'Mansyon legal',
    }),
  }
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'

  const sections = [
    {
      title: isFr ? 'Éditeur du site' : 'Editè sit la',
      content: isFr
        ? 'Le site LexHaïti est une initiative open-source dédiée à la diffusion du droit haïtien. Le portail est exploité par Ayiti Dijital e.V., association à but non lucratif de droit allemand, et publié comme un bien public numérique.'
        : 'Sit LexHaïti se yon inisyativ open-source ki la pou gaye dwa ayisyen an. Pòtal la jere pa Ayiti Dijital e.V., yon asosyasyon ki pa fè benefis selon lwa alman, epi pibliye kòm yon byen piblik nimerik.',
    },
    {
      title: isFr ? 'Hébergement' : 'Hebèjman',
      content: isFr
        ? 'Ce site est hébergé sur des serveurs sécurisés assurant une disponibilité continue et la conservation à long terme des contenus publiés.'
        : 'Sit sa a hebèje sou sèvè ki an sekirite ki asire disponibilite kontinyèl ak konsèvasyon kontni ki pibliye yo sou tan long.',
    },
    {
      title: isFr ? 'Propriété intellectuelle' : 'Pwopriyete entèlektyèl',
      content: isFr
        ? "Les textes de loi et règlements appartiennent au domaine public. La structure de la base de données, les annotations éditoriales et l'interface utilisateur sont distribuées sous licence libre — la mention de la source est requise."
        : 'Tèks lwa ak règleman yo se pou domèn piblik la. Estrikti baz done a, anotasyon editoryal yo ak entèfas itilizatè a distribiye anba lisans lib — fò ou di sous la.',
    },
    {
      title: isFr ? 'Responsabilité' : 'Responsablite',
      content: isFr
        ? "LexHaïti met tout en œuvre pour garantir l'exactitude des contenus publiés. Cependant, aucune information disponible sur ce site ne saurait remplacer un avis juridique professionnel. Pour toute décision engageante, consulter un avocat ou une institution compétente."
        : 'LexHaïti fè tout sa li kapab pou kontni ki pibliye yo egzak. Sepandan, okenn enfòmasyon sou sit sa a pa ka ranplase yon konsèy jiridik pwofesyonèl. Pou nenpòt desizyon enpòtan, konsilte yon avoka oswa yon enstitisyon konpetan.',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <StandardPageHeader
        title={t('legal.title', {
          fallback: isFr ? 'Mentions légales' : 'Mansyon legal',
        })}
        subtitle={t('legal.subtitle', {
          fallback: isFr
            ? "Informations légales concernant l'utilisation de la plateforme LexHaïti."
            : 'Enfòmasyon legal konsènan itilizasyon platfòm LexHaïti a.',
        })}
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Mentions légales' : 'Mansyon legal' },
        ]}
      />

      <div className="container py-16 lg:py-20">
        {/* Same shape as /a-propos, 19.12.2026, at the owner's word:
            "I want the pages, mention legale, politique de
            confidentialite to be redesigned with the same style as a
            propos". What stood here was a card per section with a
            numbered plate and a gold 3x12px bar under each heading. The
            gold is the reason this matters beyond taste: in this house
            gold means status — a draft, unreviewed Kreyol, an editorial
            notice. Spent as an ornament under a heading it dilutes the
            one signal it is supposed to carry. */}
        <div className="space-y-12 lg:space-y-14">
          {sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="text-3xl font-black leading-tight text-foreground lg:text-4xl">
                {section.title}
              </h2>
              {/* text-base on a phone, text-lg from lg. At 20px the heading
              above it (28px until lg) was only 1.40 times its body; under
              about 1.5 a size difference reads as a mistake rather than a
              hierarchy. 16px also suits a 390px screen better than 20px.
              From lg the heading is 40px, so the body goes back to 20 and
              still sits at 2.0. */}
              <p className="mt-6 text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-400">
                {section.content}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
