/**
 * Evidence for the "operating layer" analysis.
 *
 * Every figure on this page comes from a document that any reader can re-pull
 * and check:
 *  - the storefront snapshot from Seadon's public Shopify catalogue endpoint
 *    (/products.json, read 10 December 2026);
 *  - the campaigns' public Kickstarter stats endpoints;
 *  - Seadon's own published policy pages.
 *
 * These are counts of published records, not estimates of customer experience.
 */

export const STOREFRONT = {
  captured: '10 December 2026',
  endpoint: 'https://seadon.co/products.json?limit=250',
  publishedProducts: 156,
  variants: 945,
  purchasableVariants: 884,
  zeroStockProducts: 4,
  partiallySoldOutProducts: 35,
  fullyInStockProducts: 117,
  discountedProducts: 63,
  discountedVariants: 454,
  medianDiscountPct: 28,
  maxDiscountPct: 41,
  finalSaleTagged: 17,
  finalSaleAlsoDiscounted: 17,
  discountedNotTaggedFinalSale: 46
} as const

export type Campaign = {
  name: string
  state: string
  backers: number
  pledged: number
  source: string
}

/** Public Kickstarter statistics, read 10 December 2026. */
export const CAMPAIGNS: Campaign[] = [
  {
    name: 'Helios Hiking Pants',
    state: 'successful',
    backers: 2221,
    pledged: 1413767,
    source: 'https://www.kickstarter.com/projects/seadon/seadon-helios-hiking-pants-made-from-ocean-plastic'
  },
  {
    name: 'Regenerative Tee 2.0',
    state: 'successful',
    backers: 648,
    pledged: 379582,
    source: 'https://www.kickstarter.com/projects/seadon/the-regenerative-tee-20-ultralight-quick-dry-n-odo'
  },
  {
    name: 'Gale ACT Puffer',
    state: 'successful',
    backers: 712,
    pledged: 158302,
    source: 'https://www.kickstarter.com/projects/seadon/seadon-gale-act-puffer-the-4-season-insulated-jacket'
  },
  {
    name: 'Gale V2 Jacket',
    state: 'successful',
    backers: 981,
    pledged: 101090,
    source: 'https://www.kickstarter.com/projects/seadon/gale-v2-ultralight-adventure-jacket-reinvented'
  },
  {
    name: 'Gale VS',
    state: 'successful',
    backers: 1387,
    pledged: 149642,
    source: 'https://www.kickstarter.com/projects/seadon/gale-vs-ultralight-packable-jacket-for-any-adventures'
  },
  {
    name: 'EXP Travel Pants',
    state: 'successful',
    backers: 556,
    pledged: 78344,
    source: 'https://www.kickstarter.com/projects/seadon/seadon-the-exp-travel-pants-perfected-for-your-adventures'
  }
]

export const CAMPAIGN_TOTALS = {
  campaigns: CAMPAIGNS.length,
  backers: CAMPAIGNS.reduce((a, c) => a + c.backers, 0),
  pledged: CAMPAIGNS.reduce((a, c) => a + c.pledged, 0)
} as const

/**
 * The two documents that describe what happens to a sale item, quoted verbatim
 * from the live pages, with the URL each one lives at.
 */
export const SALE_RETURN_CONFLICT = {
  faq: {
    quote: "Items that are labeled 'Sale' cannot be returned. All Sales items are final.",
    page: 'Seadon FAQ (pages/faqs), exchange-and-return section',
    url: 'https://seadon.co/pages/faqs'
  },
  returnsPage: {
    quote:
      'FINAL SALE ITEMS — Selected clearance items are final sale and aren’t eligible for change-of-mind returns or exchanges. Your statutory rights remain unaffected.',
    page: 'Seadon Returns Policy page (pages/returns-policy)',
    url: 'https://seadon.co/pages/returns-policy'
  },
  refundPolicy: {
    quote:
      'FINAL SALE ITEMS — Selected clearance items are final sale and aren’t eligible for change-of-mind returns or exchanges. Your statutory rights remain unaffected.',
    page: 'Seadon Refund policy (policies/refund-policy)',
    url: 'https://seadon.co/policies/refund-policy'
  }
} as const

/**
 * Published surface audit: which of Seadon's own documents contain the clause a
 * buyer would need to see before paying. Booleans are the result of searching the
 * live page text, so a reader can repeat the check on the linked URL.
 */
export const POLICY_SURFACES = [
  {
    surface: 'FAQ (pages/faqs)',
    url: 'https://seadon.co/pages/faqs',
    has35DayWindow: true,
    hasSaleExclusion: true,
    hasUnderwearExclusion: true,
    has72HourProcessing: true,
    hasWarrantyTerms: true,
    note: 'Carries the full clause set: "Items that are labeled \'Sale\' cannot be returned. All Sales items are final."'
  },
  {
    surface: 'Returns Policy page (pages/returns-policy)',
    url: 'https://seadon.co/pages/returns-policy',
    has35DayWindow: true,
    hasSaleExclusion: true,
    hasUnderwearExclusion: false,
    has72HourProcessing: true,
    hasWarrantyTerms: false,
    note: 'Says "Selected clearance items are final sale" — narrower wording than the FAQ\'s blanket rule.'
  },
  {
    surface: 'Refund policy (policies/refund-policy)',
    url: 'https://seadon.co/policies/refund-policy',
    has35DayWindow: true,
    hasSaleExclusion: true,
    hasUnderwearExclusion: false,
    has72HourProcessing: true,
    hasWarrantyTerms: false,
    note: 'Same clearance-items wording as the returns page; no warranty terms.'
  },
  {
    surface: 'Terms of Service (policies/terms-of-service)',
    url: 'https://seadon.co/policies/terms-of-service',
    has35DayWindow: false,
    hasSaleExclusion: false,
    hasUnderwearExclusion: false,
    has72HourProcessing: false,
    hasWarrantyTerms: false,
    note: 'Governing law: Hong Kong. Deals with orders and cancellations, but contains none of the consumer-facing return terms.'
  }
] as const
