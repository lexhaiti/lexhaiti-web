'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

/**
 * The search plumbing both heroes share, so that what differs between
 * them is the drawing and not the behaviour.
 *
 * Submitting an empty field used to `return` in silence on the
 * production hero — the page's primary control doing nothing and saying
 * nothing. It names the problem instead, as HeroSection now does.
 */
export function useHeroSearch() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [hint, setHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function submit(event: React.FormEvent) {
    event.preventDefault()
    const q = query.trim()
    if (!q) {
      setHint(true)
      inputRef.current?.focus()
      return
    }
    router.push(`/recherche?q=${encodeURIComponent(q)}`)
  }

  function change(event: React.ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value)
    if (hint) setHint(false)
  }

  return { query, hint, inputRef, submit, change }
}
