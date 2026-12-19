// @vitest-environment node
//
// Node, not jsdom: `apiGet` takes its server branch only when `window` is
// undefined, and that is the branch the real build runs. It also skips the
// module-scope browser cache, which would otherwise leak pages from one test
// into the next (same URL, five-minute TTL).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildSitemap } from './build'

const ORIGINAL_FETCH = global.fetch

/** A page of legal texts: `count` items starting at `offset`. */
function textPage(offset: number, count: number, total: number): Response {
  const items = Array.from({ length: count }, (_, i) => ({
    slug: `loi-${offset + i}`,
    updated_at: '2026-12-01T00:00:00Z',
    published_at: null,
  }))
  return json({ items, total, page: 1, size: count })
}

function issuePage(offset: number, count: number, total: number): Response {
  const items = Array.from({ length: count }, (_, i) => ({
    id: offset + i,
    publication_date: '1987-03-29',
  }))
  return json({ items, total, page: 1, size: count })
}

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })
}

/** Never settles until the request's own signal aborts - like a real stall. */
function stalls(init?: RequestInit): Promise<Response> {
  return new Promise((_resolve, reject) => {
    const signal = init?.signal
    if (!signal) return // a request with no signal really would hang
    if (signal.aborted) return reject(signal.reason)
    signal.addEventListener('abort', () => reject(signal.reason), {
      once: true,
    })
  })
}

function offsetOf(url: string): number {
  return Number(new URL(url).searchParams.get('offset') ?? 0)
}

describe('buildSitemap', () => {
  beforeEach(() => {
    vi.spyOn(global, 'fetch')
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
    global.fetch = ORIGINAL_FETCH
  })

  it('collects the static routes and every corpus page', async () => {
    vi.mocked(global.fetch).mockImplementation(async (input) => {
      const url = String(input)
      if (url.includes('/legal-texts')) {
        const offset = offsetOf(url)
        return textPage(offset, offset < 200 ? 100 : 50, 250)
      }
      if (url.includes('/decisions')) return json({ items: [], total: 0 })
      if (url.includes('/moniteur/issues')) return issuePage(0, 20, 20)
      throw new Error(`unexpected request: ${url}`)
    })

    const routes = await buildSitemap(5_000)
    const urls = routes.map((r) => r.url)

    // 250 laws + 20 issues + the static block.
    expect(urls.filter((u) => u.includes('/loi/'))).toHaveLength(250)
    expect(urls.filter((u) => u.includes('/moniteur/'))).toHaveLength(20)
    expect(urls).toContain('https://www.lexhaiti.org')
    expect(urls).toContain(
      'https://www.lexhaiti.org/comprendre/entree-en-vigueur',
    )
    // Offline since 19.12.2026 - offering it would be a soft-404.
    expect(urls).not.toContain('https://www.lexhaiti.org/soutenir')
    // No duplicates.
    expect(new Set(urls).size).toBe(urls.length)
  })

  it('still returns a sitemap when a later page stalls past the budget', async () => {
    vi.mocked(global.fetch).mockImplementation(async (input, init) => {
      const url = String(input)
      if (url.includes('/legal-texts')) {
        // The first page answers; everything after it hangs, exactly the
        // shape that killed the Vercel build on 19.12.2026.
        return offsetOf(url) === 0 ? textPage(0, 100, 250) : stalls(init)
      }
      if (url.includes('/decisions')) return json({ items: [], total: 0 })
      if (url.includes('/moniteur/issues')) return issuePage(0, 20, 20)
      throw new Error(`unexpected request: ${url}`)
    })

    const routes = await buildSitemap(60)
    const urls = routes.map((r) => r.url)

    // The build survives: the stalled block is short, the rest is whole.
    expect(urls.filter((u) => u.includes('/loi/'))).toHaveLength(100)
    expect(urls.filter((u) => u.includes('/moniteur/'))).toHaveLength(20)
    expect(urls).toContain('https://www.lexhaiti.org/lois')
    // And it says so, so a short sitemap is not silent.
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining('100 of 250 URLs collected'),
    )
  })

  it('drops only the failing block when its first page errors', async () => {
    vi.mocked(global.fetch).mockImplementation(async (input) => {
      const url = String(input)
      if (url.includes('/legal-texts'))
        return new Response('nope', { status: 502 })
      if (url.includes('/decisions')) return json({ items: [], total: 0 })
      if (url.includes('/moniteur/issues')) return issuePage(0, 20, 20)
      throw new Error(`unexpected request: ${url}`)
    })

    const routes = await buildSitemap(5_000)
    const urls = routes.map((r) => r.url)

    expect(urls.filter((u) => u.includes('/loi/'))).toHaveLength(0)
    expect(urls.filter((u) => u.includes('/moniteur/'))).toHaveLength(20)
    expect(urls).toContain('https://www.lexhaiti.org/glossaire')
  })

  it('never exceeds its budget, even when everything stalls', async () => {
    vi.mocked(global.fetch).mockImplementation((_input, init) => stalls(init))

    const started = Date.now()
    const routes = await buildSitemap(80)
    const elapsed = Date.now() - started

    // Generous ceiling - the point is that it returns at all, bounded.
    expect(elapsed).toBeLessThan(2_000)
    // The static block always survives: it needs no backend.
    expect(routes.length).toBeGreaterThan(10)
    expect(routes.map((r) => r.url)).not.toContain(
      'https://www.lexhaiti.org/loi/loi-0',
    )
  })
})
