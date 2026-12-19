// RSC — pure content + a static (uncontrolled) form. The shadcn
// Input/Textarea/Button components are client-marked themselves so
// importing them here is fine: Next handles the client boundary at the
// import site.

import type { Metadata } from 'next'
import { StandardPageHeader } from '@/components/shared/StandardPageHeader'
import { Mail, MapPin, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { getServerLanguage, getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage()
  const t = await getT(language)
  return {
    alternates: { canonical: 'https://www.lexhaiti.org/contact' },
    title: t('contact.title', {
      fallback: language === 'fr' ? 'Contact' : 'Kontakte Nou',
    }),
    description:
      language === 'fr'
        ? "Contactez l'équipe LexHaiti — questions, partenariats, suggestions ou signalement d'erreurs."
        : 'Kontakte ekip LexHaiti — kesyon, patenarya, sijesyon oswa rapòte erè.',
  }
}

export default async function Page() {
  const t = await getT()
  const isFr = t.language === 'fr'

  // Phone removed pending a real number — placeholder "+509 0000-0000"
  // shipped to production looks unprofessional and creates dead-tap targets.
  const contactInfo = [
    {
      icon: MapPin,
      title: isFr ? 'Notre Bureau' : 'Biwo Nou',
      detail: isFr ? 'Port-au-Prince, Haïti' : 'Pòtoprens, Ayiti',
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'contact@lexhaiti.org',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <StandardPageHeader
        title={t('contact.title', {
          fallback: isFr ? 'Contact' : 'Kontakte Nou',
        })}
        subtitle={t('contact.subtitle', {
          fallback: isFr
            ? 'Une question ou une suggestion ? Notre équipe est à votre écoute.'
            : 'Ou gen yon keksyon oswa yon sijesyon ? Ekip nou an la pou koute ou.',
        })}
        breadcrumbs={[
          { label: isFr ? 'Accueil' : 'Akèy', href: '/' },
          { label: isFr ? 'Contact' : 'Kontak' },
        ]}
      />

      <div className="container py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12 animate-in fade-in slide-in-from-left-4 duration-500">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                {isFr ? 'Parlons ensemble' : 'Ann pale ansanm'}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                {isFr
                  ? 'Que vous soyez un professionnel du droit, un étudiant ou un citoyen, nous apprécions vos retours pour améliorer LexHaiti.'
                  : 'Kit ou se yon pwofesyonèl nan dwa, yon etidyan oswa yon sitwayen, nou apresye fidbak ou pou nou amelyore LexHaiti.'}
              </p>
            </div>

            <div className="space-y-8">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="flex items-center gap-6 group">
                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white group-hover:border-primary">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      {info.title}
                    </h4>
                    <p className="text-xl font-bold text-foreground">
                      {info.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form.
              This panel carried the three things the card pass of
              16.12.2026 took off every other surface — rounded-[3rem]
              (48px against the house's 6px), a shadow-2xl over a
              blur-3xl colour haze, and a hard-coded border-slate-100
              instead of the border token. It was simply missed then.
              Brought in line on 19.12.2026; the two-column layout, which
              works, is untouched. */}
          <div className="relative animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="relative bg-card border border-border rounded-lg p-8 lg:p-12">
              {/* TODO: Wire form to a backend endpoint (e.g. /api/contact).
                  Until then, inputs are disabled and the submit button
                  shows a "coming soon" label so visitors aren't misled. */}
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-bold text-slate-600 dark:text-slate-300 ml-1"
                    >
                      {isFr ? 'Nom' : 'Non'}
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      className="rounded-md border-border focus:ring-primary focus:border-primary h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-bold text-slate-600 dark:text-slate-300 ml-1"
                    >
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="rounded-md border-border focus:ring-primary focus:border-primary h-12"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-sm font-bold text-slate-600 dark:text-slate-300 ml-1"
                  >
                    {isFr ? 'Sujet' : 'Sijè'}
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    className="rounded-md border-border focus:ring-primary focus:border-primary h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-bold text-slate-600 dark:text-slate-300 ml-1"
                  >
                    {isFr ? 'Message' : 'Mesaj'}
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    className="rounded-md border-border focus:ring-primary focus:border-primary min-h-[150px]"
                  />
                </div>
                <Button
                  disabled
                  className="w-full rounded-md bg-primary dark:bg-slate-800 hover:bg-primary/90 dark:hover:bg-slate-700 text-white h-12 sm:h-14 font-semibold text-base transition active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {isFr ? 'Bientôt disponible' : 'Byento disponib'}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  {isFr
                    ? 'Le formulaire sera bientôt opérationnel. En attendant, écrivez-nous directement par email.'
                    : 'Fòmilè a pral fonksyone byento. Annatandan, ekri nou dirèkteman pa imèl.'}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
