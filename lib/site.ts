const ORIGIN = 'https://logansolamanhermes.github.io'
const BASE = '/seadon-problem'

/** Absolute site URL used for metadata, canonical links and the sitemap. */
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || `${ORIGIN}${BASE}`
/** Canonical URLs must not double up the base path. */
export const canonical = (p: string) => `${ORIGIN}${BASE}${p === '/' ? '/' : p.replace(/\/+$/, '') + '/'}`

export const EDITION = '2026-12-10'

export const SOURCES = {
  trustpilot: { label: 'Trustpilot — Seadon LLC (seadon.co)', url: 'https://www.trustpilot.com/review/seadon.co' },
  faqs: { label: 'Seadon — FAQs (exchange, return, warranty, shipping)', url: 'https://seadon.co/pages/faqs' },
  returnsPage: { label: 'Seadon — Returns Policy page', url: 'https://seadon.co/pages/returns-policy' },
  refundPolicy: { label: 'Seadon — Refund policy', url: 'https://seadon.co/policies/refund-policy' },
  kickstarterGaleV2: {
    label: 'Kickstarter — Gale V2: Ultralight Adventure Jacket, Reinvented',
    url: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented'
  }
} as const
