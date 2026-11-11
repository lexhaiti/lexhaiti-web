// Server Component — no client state, no event handlers.

import Link from 'next/link'
import { ArrowRight, MailIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getT } from '@/i18n/server'

export default async function AppelContribution() {
  const t = await getT()

  return (
    <section className="relative w-full bg-band py-16 lg:py-20">
      <div className="container">
        {/* The same institutional field as the page headers and the
            footer. On Ground it was a second, near-black dark on a
            page that already had a navy one two sections below. */}
        <div className="relative overflow-hidden rounded-md bg-header p-8 sm:p-10 lg:p-14 [--ring:0_0%_100%]">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
            <div className="flex-1">
              <h2 className="flex items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.2em] text-white">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 bg-national" />
                {t('home.appelContribution.eyebrow')}
              </h2>
              <p className="mt-4 max-w-2xl text-[1.625rem] font-black leading-[1.3125] tracking-[-0.02em] text-white sm:text-[2rem]">
                {t('home.appelContribution.heading')}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t('home.appelContribution.body')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full lg:w-auto">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-12 rounded-md bg-white px-7 font-bold text-ground transition-colors hover:bg-slate-200"
                >
                  <MailIcon className="mr-2 w-4 h-4" />
                  {t('home.appelContribution.contact')}
                </Button>
              </Link>
              <Link href="/a-propos" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 rounded-md border-white/40 bg-transparent px-7 font-bold text-white transition-colors hover:border-white hover:bg-white/10 hover:text-white"
                >
                  {t('home.appelContribution.mission')}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
