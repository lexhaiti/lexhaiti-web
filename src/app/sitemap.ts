import type { MetadataRoute } from 'next'
import { buildSitemap } from '@/lib/sitemap/build'

// The work lives in `@/lib/sitemap/build` so it can be tested with a short
// budget; this file stays the single default export Next's metadata route
// expects. See that module for why every request now carries a deadline.
export default function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildSitemap()
}
