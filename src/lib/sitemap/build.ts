import type { MetadataRoute } from 'next'
import {
  listDecisions,
  listMoniteurIssues,
  listTexts,
} from '@/lib/api/endpoints'

const SITE = 'https://www.lexhaiti.org'
const PAGE = 100

// Next gives a route 60 seconds to finish exporting. Paging the whole corpus
// is nowhere near that: 1236 texts and 722 published Moniteur issues come to
// 22 requests, measured at 0.20-0.38s each on 19.12.2026, so about 5.5s in
// all. The 60s budget was never the problem - a stalled connection was.
//
// `apiGet` only aborts on a signal the caller hands it, and this route handed
// it none, so nothing bounded a single stuck request. On 19.12.2026 one hung
// past the 60s mark three attempts in a row and took the whole Vercel build
// down with it. The per-block try/catch did not help: a hang throws nothing,
// so there was nothing to catch.
//
// BUDGET_MS is now a hard ceiling for every request this route makes. Past it
// the in-flight fetch aborts, the catch fires, that block contributes fewer
// URLs - and the build finishes. 25s is sixteen times the healthy path.
const BUDGET_MS = 25_000

// Offsets fetched at once. Six turns 22 sequential round-trips into five
// waves (~1.5s), which also caps how many times a slow page can cost us the
// full timeout: at most five waits instead of twenty-two.
const WAVE = 6

type PageOf<T> = { items: T[]; total: number }

/**
 * Page through a list endpoint: the first page to learn the total, then the
 * remaining offsets in waves of `WAVE`.
 *
 * The first page is allowed to throw - there is nothing to salvage if the
 * endpoint is down, and the caller turns that into an empty block. A later
 * wave that fails or aborts does NOT throw: we keep the pages already in hand
 * and report the shortfall, because half a block beats none.
 */
async function pageAll<T>(
  fetchPage: (offset: number, signal: AbortSignal) => Promise<PageOf<T>>,
  signal: AbortSignal,
  deadline: number,
): Promise<{ items: T[]; expected: number }> {
  const first = await fetchPage(0, signal)
  const items = [...first.items]
  const expected = first.total

  const offsets: number[] = []
  for (let offset = PAGE; offset < expected; offset += PAGE) {
    offsets.push(offset)
  }

  try {
    for (let i = 0; i < offsets.length; i += WAVE) {
      // No new wave once the budget is spent. The signal aborts whatever is
      // already in flight; this stops us from starting more.
      if (Date.now() >= deadline) break
      const wave = offsets.slice(i, i + WAVE)
      const pages = await Promise.all(wave.map((o) => fetchPage(o, signal)))
      for (const page of pages) items.push(...page.items)
    }
  } catch (err) {
    console.error('[sitemap] A page wave failed or timed out:', err)
  }

  return { items, expected }
}

/**
 * A short sitemap is not an error Next can see, so say it out loud. Google
 * keeps the URLs it already knows, but a silent shortfall would otherwise
 * only show up weeks later in Search Console.
 */
function reportShortfall(what: string, got: number, expected: number): void {
  if (got >= expected) return
  console.error(
    `[sitemap] ${what}: ${got} of ${expected} URLs collected - ` +
      `${expected - got} missing. The sitemap went out short.`,
  )
}

function staticRoutes(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/lois`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE}/jurisprudence`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE}/recherche`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/thematiques`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE}/faq`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/glossaire`, changeFrequency: 'monthly', priority: 0.5 },
    // The six explainers existed and were reachable, but no crawler was
    // ever told about them. They are the plain-language layer of the
    // corpus, so they are exactly the pages a citizen's search should find.
    { url: `${SITE}/comprendre`, changeFrequency: 'monthly', priority: 0.5 },
    ...[
      'constitution-lois-decrets',
      'ce-que-publie-le-moniteur',
      'entree-en-vigueur',
      'numerotation-et-citation',
      'textes-abroges-versions',
      'pratique-editoriale',
    ].map((slug) => ({
      url: `${SITE}/comprendre/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
    { url: `${SITE}/a-propos`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE}/contact`, changeFrequency: 'yearly', priority: 0.3 },
    // /soutenir is offline since 19.12.2026 (see nav.ts). Offering it
    // here while it answers 404 would be a soft-404 in Search Console.
    // Restore this line when the page returns.
    { url: `${SITE}/moniteur`, changeFrequency: 'weekly', priority: 0.7 },
  ]
}

// Legal texts - lastmod from the editorial timestamps so harvesters and
// crawlers can do incremental recrawls (ADR-004 Stage 0).
async function lawRoutes(
  signal: AbortSignal,
  deadline: number,
): Promise<MetadataRoute.Sitemap> {
  try {
    const { items, expected } = await pageAll(
      (offset, s) => listTexts({ limit: PAGE, offset }, { signal: s }),
      signal,
      deadline,
    )
    reportShortfall('legal texts', items.length, expected)
    return items.map((item) => ({
      url: `${SITE}/loi/${item.slug}`,
      lastModified: item.updated_at ?? item.published_at ?? undefined,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))
  } catch (err) {
    console.error('[sitemap] Failed to fetch legal texts:', err)
    return []
  }
}

// Court decisions (jurisprudence).
async function decisionRoutes(
  signal: AbortSignal,
  deadline: number,
): Promise<MetadataRoute.Sitemap> {
  try {
    const { items, expected } = await pageAll(
      (offset, s) => listDecisions({ limit: PAGE, offset }, { signal: s }),
      signal,
      deadline,
    )
    reportShortfall('decisions', items.length, expected)
    return items.map((item) => ({
      url: `${SITE}/jurisprudence/${item.slug}`,
      lastModified: item.decision_date ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    }))
  } catch (err) {
    console.error('[sitemap] Failed to fetch decisions:', err)
    return []
  }
}

// Le Moniteur - published issues.
async function moniteurRoutes(
  signal: AbortSignal,
  deadline: number,
): Promise<MetadataRoute.Sitemap> {
  try {
    const { items, expected } = await pageAll(
      (offset, s) =>
        listMoniteurIssues(
          { limit: PAGE, offset, only_published: true },
          { signal: s },
        ),
      signal,
      deadline,
    )
    reportShortfall('Moniteur issues', items.length, expected)
    return items.map((item) => ({
      url: `${SITE}/moniteur/${item.id}`,
      lastModified: item.publication_date ?? undefined,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    }))
  } catch (err) {
    console.error('[sitemap] Failed to fetch Moniteur issues:', err)
    return []
  }
}

/**
 * Build the sitemap. Lives here rather than in `src/app/sitemap.ts` so the
 * budget can be shortened in a test - the route file keeps exactly the one
 * default export Next expects.
 *
 * The three corpus blocks run at the same time: they do not depend on each
 * other, and sequentially each would get the full budget, which three of them
 * cannot fit into 60 seconds.
 */
export async function buildSitemap(
  budgetMs: number = BUDGET_MS,
): Promise<MetadataRoute.Sitemap> {
  const signal = AbortSignal.timeout(budgetMs)
  const deadline = Date.now() + budgetMs

  const [laws, decisions, moniteur] = await Promise.all([
    lawRoutes(signal, deadline),
    decisionRoutes(signal, deadline),
    moniteurRoutes(signal, deadline),
  ])

  return [...staticRoutes(), ...laws, ...decisions, ...moniteur]
}
