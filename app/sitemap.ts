import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export const dynamic = 'force-static'

const routes = [
  '/',
  '/research/',
  '/research/reviews/',
  '/research/returns/',
  '/research/fulfilment/',
  '/research/support/',
  '/research/policies/',
  '/research/operations/',
  '/research/unit-economics/',
  '/research/sustainability-claims/',
  '/research/kickstarter/',
  '/research/company-response/',
  '/research/methodology/',
  '/research/corrections/',
  '/research/case-files/'
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return routes.map((r) => ({
    url: `${SITE}${r}`,
    lastModified: now,
    changeFrequency: r === '/' ? 'weekly' : 'monthly',
    priority: r === '/' ? 1 : r === '/research/' ? 0.9 : 0.8
  }))
}
