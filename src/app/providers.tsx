'use client'

import { SessionProvider } from 'next-auth/react'
import { ThemeProvider } from 'next-themes'
import { MotionConfig } from 'motion/react'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { ToastProvider } from '@/components/ui/toast-simple'
import type { Language, MessagesDict } from '@/i18n'

/** All client-side providers in one place — keeps RootLayout a Server Component. */
export default function Providers({
  children,
  initialLanguage,
  initialMessages,
  nonce,
}: {
  children: React.ReactNode
  /**
   * Server-detected language (from the lexhaiti.lang cookie). The
   * RootLayout reads it via getServerLanguage() and passes it down so
   * the LanguageProvider can hydrate with the correct value on first
   * render — no FR→HT flicker for Kreyòl visitors.
   */
  initialLanguage?: Language
  /**
   * Server-resolved catalogue for the active language. Passed in so
   * the first client render has its strings without waiting on the
   * per-language dynamic import the LanguageProvider does on toggle.
   */
  initialMessages?: MessagesDict | null
  /**
   * The per-request CSP nonce from middleware.ts. next-themes injects
   * an inline script that must run before hydration to put `class="dark"`
   * on <html>; without this nonce that script is a CSP violation —
   * merely reported today, blocked the moment the policy is enforced,
   * and a blocked script means the theme arrives after mount and React
   * reports a hydration mismatch it will not patch up.
   */
  nonce?: string
}) {
  return (
    <SessionProvider>
      {/* `reducedMotion="user"` — the OS setting reaches Motion.

          globals.css already honours it carefully for CSS: the
          marquee stops, tailwindcss-animate's five entrance classes
          are neutralised, the skip link's transition is dropped. None
          of that touches Motion, which animates from JavaScript, so a
          reader who had asked the system for less motion still got
          the drawer spring-sliding in from the right, the overlay
          fading over the page, and the header's own transition. This
          prop makes Motion skip transform and layout animations for
          those readers and jump to the end state, which is the same
          thing the CSS rules do. WCAG 2.3.3. */}
      <MotionConfig reducedMotion="user">
        <ThemeProvider
          nonce={nonce}
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider
            initialLanguage={initialLanguage}
            initialMessages={initialMessages}
          >
            <ToastProvider>{children}</ToastProvider>
          </LanguageProvider>
        </ThemeProvider>
      </MotionConfig>
    </SessionProvider>
  )
}
