import type { Metadata } from 'next'
import { Archive, BadgeCheck, Unlock } from 'lucide-react'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const t = await getT(language)
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/a-propos' },
    title: t('about.title', {
      fallback: language === 'fr' ? 'À propos' : 'Konsènan',
    }),
    description:
      language === 'fr'
        ? "Mission, équipe et vision de LexHaiti — la plateforme gratuite d'accès à la législation haïtienne."
        : 'Misyon, ekip ak vizyon LexHaiti — platfòm gratis pou aksè nan lejislasyon ayisyèn.',
  }
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'

  // The first two take their wording from the catalogue, where the
  // hero's own badges already read `Accès libre` and `Sources
  // vérifiées` in both languages.
  const badges = [
    { icon: Unlock, label: isFr ? 'Accès libre' : 'Aksè lib' },
    { icon: BadgeCheck, label: isFr ? 'Sources vérifiées' : 'Sous verifye' },
    {
      icon: Archive,
      label: isFr ? 'Préservation documentaire' : 'Prezèvasyon dokimantè',
    },
  ]

  const sections = [
    {
      title: isFr ? 'Pourquoi LexHaïti ?' : 'Poukisa LexHaïti ?',
      paragraphs: isFr
        ? [
            'La recherche d’un texte de loi haïtien nécessite parfois de consulter plusieurs recueils, archives et sources de publication. Certains documents anciens ne sont accessibles que sous forme de reproductions numérisées, difficiles à consulter et à exploiter.',
            'LexHaïti est né de la volonté de réunir progressivement cette documentation dans un espace commun, accessible gratuitement aux citoyens, aux étudiants, aux chercheurs et aux professionnels du droit.',
          ]
        : [
            'Rechèch yon tèks lwa ayisyen mande pafwa pou w konsilte plizyè rekèy, achiv ak sous piblikasyon. Gen kèk ansyen dokiman ki aksesib sèlman sou fòm repwodiksyon nimerize, ki difisil pou konsilte e pou itilize.',
            'LexHaïti soti nan volonte pou reyini tikras pa tikras dokimantasyon sa a nan yon espas komen, ki aksesib gratis pou sitwayen yo, etidyan yo, chèchè yo ak pwofesyonèl dwa yo.',
          ],
    },
    {
      title: isFr ? 'Le fonds documentaire' : 'Fon dokimantè a',
      paragraphs: isFr
        ? [
            'Le projet est consacré aux textes constitutionnels, aux codes, aux lois, aux décrets, aux arrêtés ainsi qu’aux publications du journal officiel Le Moniteur.',
            'Le fonds s’enrichit progressivement en fonction des sources disponibles et de leur traitement documentaire.',
          ]
        : [
            'Pwojè a konsakre ak tèks konstitisyonèl yo, kòd yo, lwa yo, dekrè yo, arete yo ansanm ak piblikasyon jounal ofisyèl Le Moniteur.',
            'Fon an ap vin pi rich tikras pa tikras selon sous ki disponib yo ak tretman dokimantè yo.',
          ],
    },
    {
      title: isFr ? 'Notre démarche documentaire' : 'Demach dokimantè nou an',
      paragraphs: isFr
        ? [
            'La constitution du fonds repose sur la collecte, la numérisation, la structuration et la vérification des textes. Une attention particulière est accordée à la conservation des documents d’origine et à leurs références de publication.',
            'Les textes sont reproduits dans leur langue de publication. Lorsque plusieurs versions linguistiques officielles sont disponibles, elles peuvent être intégrées au fonds documentaire.',
          ]
        : [
            'Konstitisyon fon an chita sou kolèk, nimerizasyon, estriktirasyon ak verifikasyon tèks yo. Yon atansyon patikilye ale sou konsèvasyon dokiman orijinal yo ak referans piblikasyon yo.',
            'Tèks yo repwodui nan lang piblikasyon yo. Lè plizyè vèsyon lengwistik ofisyèl disponib, yo ka entegre nan fon dokimantè a.',
          ],
    },
    {
      title: 'Ayiti Dijital',
      paragraphs: isFr
        ? [
            'LexHaïti est un projet d’Ayiti Dijital, une initiative à vocation non lucrative consacrée au développement de ressources numériques d’intérêt général pour Haïti.',
          ]
        : [
            'LexHaïti se yon pwojè Ayiti Dijital, yon inisyativ san bi likratif ki konsakre ak devlopman resous nimerik ki itil pou tout moun ann Ayiti.',
          ],
    },
    {
      title: isFr
        ? 'Statut et portée des contenus'
        : 'Estati ak pòte kontni yo',
      paragraphs: isFr
        ? [
            'LexHaïti est une plateforme documentaire indépendante. Elle ne se substitue pas au journal officiel Le Moniteur. Les ressources proposées ont une vocation informative, documentaire et scientifique.',
          ]
        : [
            'LexHaïti se yon platfòm dokimantè endepandan. Li pa ranplase jounal ofisyèl Le Moniteur. Resous yo pwopoze yo gen yon vokasyon enfòmatif, dokimantè ak syantifik.',
          ],
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <StandardPageHeader
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'À propos' : 'Konsènan' },
        ]}
        title={isFr ? 'À propos de LexHaïti' : 'Konsènan LexHaïti'}
        subtitle={
          isFr
            ? 'LexHaïti est une bibliothèque juridique numérique consacrée au droit haïtien. Le projet vise à faciliter la consultation des textes juridiques, à préserver leurs sources et à rendre la documentation juridique accessible à tous.'
            : 'LexHaïti se yon bibliyotèk jiridik nimerik ki konsakre ak dwa ayisyen. Pwojè a vize fasilite konsiltasyon tèks jiridik yo, prezève sous yo epi rann dokimantasyon jiridik la aksesib pou tout moun.'
        }
      >
        {/* The three seals read as a caption to the paragraph above
            them, which is why they sit close under it and carry no rule.
            A rule plus 56px of air made them a band of their own, and
            the owner asked for the line to go on 19.12.2026. Not beside
            the title: at 1024px the title is 553px and the seals 490px
            in a 912px container, so that would need a second rule for
            narrow screens and would reverse the reading order. */}
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          {badges.map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-300"
            >
              <badge.icon className="h-4 w-4 shrink-0" aria-hidden />
              {badge.label}
            </span>
          ))}
        </div>
      </StandardPageHeader>

      <div className="container py-16 lg:py-20">
        {/* Full width, 16.12.2026, at the owner's word — "lass mal ganze
            Breite... Nicht, dass der Text so halb ist oder weniger." The
            measure that stood here held the text to 896 of the
            container's 1400px, which read as a half-filled page beside a
            header that already runs full width. */}
        <div className="space-y-12 lg:space-y-14">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl font-black leading-tight text-foreground lg:text-4xl">
                {section.title}
              </h2>
              {/* text-base on a phone, text-lg from lg. At 20px the heading
              above it (28px until lg) was only 1.40 times its body; under
              about 1.5 a size difference reads as a mistake rather than a
              hierarchy. 16px also suits a 390px screen better than 20px.
              From lg the heading is 40px, so the body goes back to 20 and
              still sits at 2.0. */}
              <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-400">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section>
            <h2 className="text-3xl font-black leading-tight text-foreground lg:text-4xl">
              {isFr ? 'Contribuer à LexHaïti' : 'Kontribye nan LexHaïti'}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-400">
              {isFr
                ? 'Pour transmettre un document, signaler une erreur ou proposer une collaboration, vous pouvez nous contacter à l’adresse suivante :'
                : 'Pou voye yon dokiman, siyale yon erè oswa pwopoze yon kolaborasyon, ou ka kontakte nou nan adrès sa a :'}
            </p>
            <a
              href="mailto:contact@lexhaiti.org"
              className="mt-6 inline-flex min-h-11 items-center rounded-md border border-primary px-5 py-2.5 text-base font-bold text-primary transition-colors hover:bg-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              contact@lexhaiti.org
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
