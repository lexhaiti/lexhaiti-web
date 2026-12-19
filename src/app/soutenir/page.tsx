// Donate / support landing page — first-pass static content. Payment
// integration (Stripe etc.) is deliberately out of scope; this page
// exists to (a) make giving discoverable, (b) state who receives the
// money and what it funds, (c) list the channels that already work
// (bank transfer to Ayiti Dijital's e.V. account).
//
// RSC + cookie i18n + tailwindcss-animate, same shape as a-propos.

import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Globe2,
  Heart,
  Landmark,
  Mail,
  ShieldCheck,
} from 'lucide-react'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { getServerLanguage, getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const t = await getT(language)
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/soutenir' },
    title: t('donate.title', {
      fallback: language === 'fr' ? 'Soutenir LexHaïti' : 'Sipòte LexHaïti',
    }),
    description:
      language === 'fr'
        ? "Soutenir l'infrastructure publique du droit haïtien — bilingue, gratuite, citable."
        : 'Sipòte enfrastrikti piblik dwa ayisyen an — bileng, gratis, sitabl.',
  }
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'

  // Three concrete cost lines — money goes from "donate" → these.
  // No invented numbers; the figures are honest current-state
  // estimates the visitor can fact-check by reading the LICENSE
  // (Ayiti Dijital is an e.V., so accounts are public on request).
  const fundedBy = [
    {
      icon: Globe2,
      title: isFr ? 'Hébergement + bande passante' : 'Ebèjman + bann pasan',
      body: isFr
        ? 'Postgres, stockage des scans, CDN — l’accès gratuit à la base juridique ne tient que parce qu’une facture mensuelle est réglée quelque part.'
        : 'Postgres, depo eskan yo, CDN — aksè gratis ak baz jiridik la kenbe sèlman paske gen yon fakti chak mwa ki peye yon kote.',
    },
    {
      icon: BookOpen,
      title: isFr
        ? 'Numérisation + structuration'
        : 'Nimerizasyon + estriktirasyon',
      body: isFr
        ? 'OCR, transcription, vérification éditoriale, mise en forme bilingue. Chaque texte ajouté demande des heures de travail humain avant d’être publiable.'
        : 'OCR, transkripsyon, verifikasyon editoryal, fòma bileng. Chak tèks ki ajoute mande èdtan travay imen anvan yo ka pibliye l.',
    },
    {
      icon: ShieldCheck,
      title: isFr ? 'Indépendance' : 'Endepandans',
      body: isFr
        ? 'Pas de publicité, pas de paywall, pas de revente de données. Les dons institutionnels et individuels gardent la plateforme alignée sur sa mission, pas sur un client commercial.'
        : 'Pa gen piblisite, pa gen paywall, pa gen revann done. Don enstitisyonèl ak endividyèl kenbe platfòm nan aliyen ak misyon li, pa ak yon kliyan komèsyal.',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* The header every other sub-page already uses.

          This page had its own, and it was the stack the detector
          names `hero-eyebrow-chip`: a navy band carrying two
          500px-wide colour orbs at `blur-[120px]`, a 32px grid
          overlay, an uppercase pill with a heart in it, and a 60px
          headline under that. /contact and /legal render
          StandardPageHeader; this one does too now, so the donate
          page reads as part of the site instead of as a landing page
          bolted onto it. The eyebrow is not restyled, it is gone —
          the quality floor bans it outright, and the headline was
          always carrying the page on its own. */}
      {/* No em dash in the title. The old one — "Le droit haitien,
          libre — par votre soutien." — broke onto two lines and the
          second line OPENED with the dash, which is where the owner
          caught it on 19.12.2026 ("you should remove the M dashes and
          think about another title"). A donation page needs a claim
          rather than a label, so the ask moved into the subtitle below,
          where it already stood, and the title states the thing being
          paid for. Fits one line at 1280px. */}
      <StandardPageHeader
        title={
          isFr
            ? 'Le droit haïtien doit rester libre.'
            : 'Dwa ayisyen an dwe rete lib.'
        }
        subtitle={
          isFr
            ? "LexHaïti reste gratuit, sans publicité et sans paywall, parce qu'une association à but non lucratif paie chaque mois la note. Votre don finance directement l'hébergement, la numérisation, et l'indépendance éditoriale."
            : 'LexHaïti rete gratis, san piblisite ak san paywall, paske yon asosiyasyon san bi likratif peye chak mwa fakti a. Don ou finanse dirèkteman ebèjman, nimerizasyon, ak endepandans editoryal.'
        }
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Soutenir' : 'Sipòte' },
        ]}
      />

      {/* What your money funds — three concrete buckets, not abstract
          virtue-signalling. */}
      <div className="container py-20 lg:py-24">
        <div className="mb-12 max-w-2xl">
          {/* No kicker over the heading. Three of them stood here —
            "Ou va l'argent", "Comment donner", "Partenariats
            institutionnels" — each above a heading that already said
            the same thing in full. The quality floor bans the pattern
            outright, and the same eyebrow was dropped from this page's
            own header on 16.12.2026 for the same reason. Removed on
            19.12.2026 at the owner's word; all three, because leaving
            one or two would read worse than either end. */}
          <h2 className="text-3xl lg:text-4xl font-black text-foreground leading-tight">
            {isFr
              ? 'Trois lignes de coût, rien d’autre.'
              : 'Twa liy depans, pa gen lòt.'}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {fundedBy.map((item, idx) => (
            <div
              key={idx}
              className="group animate-in fade-in slide-in-from-bottom-2 duration-500"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="mb-5 inline-flex p-3.5 rounded-lg bg-primary/[0.06] border border-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary group-hover:shadow-md">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground leading-tight">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Channels — what to do RIGHT NOW. Bank transfer to Ayiti Dijital is the
          one channel that works today; the Stripe / card row is a
          deliberate placeholder so the visitor can see the roadmap. */}
      <div className="border-y dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40">
        <div className="container py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-black text-foreground leading-tight mb-5">
                {isFr
                  ? 'Deux canaux, l’un opérationnel, l’autre bientôt.'
                  : 'De kanal — youn ki mache, lòt la byento.'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                {isFr
                  ? 'Les dons sont reçus par Ayiti Dijital e.V., l’association allemande sans but lucratif qui édite LexHaïti. Ayiti Dijital publie son rapport annuel sur demande — chaque euro alloué à la plateforme est traçable.'
                  : 'Don yo resevwa pa Ayiti Dijital e.V., asosiyasyon alman san bi likratif ki edite LexHaïti. Ayiti Dijital pibliye rapò chak ane sou demand — chak ewo ki alwe nan platfòm nan ka swiv.'}
              </p>
            </div>

            <div className="space-y-4">
              {/* Bank transfer — the channel that actually works today. */}
              <div className="rounded-lg border border-border bg-card p-6 lg:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3 flex-wrap mb-1">
                      <h3 className="text-lg font-bold text-foreground">
                        {isFr ? 'Virement bancaire' : 'Vìreman bankè'}
                      </h3>
                      <span className="text-[0.75rem] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                        {isFr ? 'Disponible' : 'Disponib'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {isFr
                        ? 'Le canal historique : virement SEPA vers le compte de Ayiti Dijital e.V. Contactez-nous pour recevoir l’IBAN et le reçu fiscal.'
                        : 'Kanal istorik la : vìreman SEPA nan kont Ayiti Dijital e.V. Kontakte nou pou resevwa IBAN ak resi taks la.'}
                    </p>
                    <a
                      href="mailto:donate@lexhaiti.org?subject=Soutien%20LexHa%C3%AFti"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
                    >
                      <Mail className="w-4 h-4" />
                      donate@lexhaiti.org
                    </a>
                  </div>
                </div>
              </div>

              {/* Card / Stripe — placeholder. Honest "coming soon". */}
              <div className="rounded-lg border border-border bg-card p-6 lg:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2.5 rounded-lg bg-muted text-muted-foreground border border-border">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3 flex-wrap mb-1">
                      <h3 className="text-lg font-bold text-foreground">
                        {isFr ? 'Carte bancaire' : 'Kat bankè'}
                      </h3>
                      <span className="text-[0.75rem] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                        {isFr ? 'Bientôt' : 'Byento'}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {isFr
                        ? 'L’intégration Stripe est en cours. En attendant, le virement bancaire ci-dessus est le moyen le plus rapide.'
                        : 'Entegrasyon Stripe ap fèt kounye a. Antretan, vìreman bankè anlè a se mwayen ki pi rapid.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional partnerships — for foundations / ministries
          who might want to fund a track of work rather than make a
          one-off donation. */}
      <div className="container py-20 lg:py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-black text-foreground leading-tight mb-5">
            {isFr
              ? 'Financer une vague de numérisation ?'
              : 'Finanse yon vag nimerizasyon?'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg mb-4">
            {isFr
              ? 'Universités, fondations, ministères, ONG : Ayiti Dijital accepte des financements ciblés sur un axe spécifique — un Code en entier, un demi-siècle du Moniteur, la traduction kreyòl d’un corpus existant. Le livrable est défini en amont, l’avancement publié sur la plateforme.'
              : 'Inivèsite, fondasyon, ministè, ONG : Ayiti Dijital aksepte finansman ki vize yon liy espesifik — yon Kòd antye, mwatye yon syèk Moniteur, tradiksyon kreyòl yon kòpis ki egziste. Liv ki gen pou bay defini davans, avansman an pibliye sou platfòm nan.'}
          </p>
          <a
            href="mailto:partnerships@lexhaiti.org?subject=Partenariat%20institutionnel"
            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            <Mail className="w-4 h-4" />
            partnerships@lexhaiti.org
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Closing CTA — back to the corpus, the thing they're funding. */}
      <div className="container pb-24 lg:pb-32">
        {/* The same three decorations the header carried — two blurred
            orbs and a grid wash — stood in this card too. Gone for the
            same reason. `rounded-md` is the radius token; `[2rem]` was
            an arbitrary value nothing else on the site uses. */}
        <div className="relative overflow-hidden rounded-md bg-primary dark:bg-slate-900 text-white animate-in fade-in slide-in-from-bottom-4 duration-700 dark:ring-1 dark:ring-slate-800">
          <div className="relative z-10 px-8 py-16 lg:px-20 lg:py-20 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight max-w-3xl mx-auto">
              {isFr
                ? 'Voir ce que votre don rend possible.'
                : 'Wè sa don ou rann posib.'}
            </h2>
            <div className="mt-10 flex justify-center">
              <Link
                href="/lois"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-primary dark:text-white px-6 py-3 rounded-md font-semibold transition active:scale-[0.99] shadow-sm hover:shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                {isFr ? 'Explorer le corpus' : 'Eksplore kòpis la'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
