/**
 * Material and unit-economics model for Seadon.
 *
 * IMPORTANT: everything in "OBSERVED" is a published document (retail prices,
 * fibre statements, campaign totals) and can be re-pulled by a reader.
 * Everything in "BENCHMARKS" is an industry figure from a named public source.
 * Everything the page calls a profit number is a MODELLED OUTPUT, not a filing —
 * Seadon is private and publishes no accounts.
 */

export const MODEL_DATE = '10 December 2026'

/** Pulled from seadon.co/products.json and Kickstarter stats endpoints on the above date. */
export const OBSERVED = {
  products: 156,
  variants: 945,
  priceVariantMin: 20,
  priceVariantMedian: 59,
  priceVariantMean: 70.18,
  priceVariantMax: 149,
  priceSkuMedian: 40,
  priceSkuMean: 65,
  priceSkuP25: 34,
  priceSkuP75: 110,
  discountedVariants: 454,
  discountedVariantMedian: 59,
  fullPriceVariantMedian: 98,
  campaigns: 7,
  backers: 7333,
  pledged: 2958325,
  avgPerBacker: 403
} as const

export type Bench = {
  label: string
  value: string
  note: string
  url: string
}

export const BENCHMARKS: Bench[] = [
  {
    label: 'Gross margin — apparel median',
    value: '55.3%',
    note: 'Median of 8 public apparel companies, FY2025/26 10-K filings. Range 40.8% (Gap) to 69.9% (Ralph Lauren).',
    url: 'https://eightx.co/blog/apparel-financial-benchmark'
  },
  {
    label: 'Gross margin — outdoor brand comp',
    value: '49.8%',
    note: 'Columbia Sportswear, latest reported year — the closest listed comparable to an outdoor technical brand.',
    url: 'https://www.statista.com/statistics/974259/columbia-sportswear-company-gross-profit-margin/'
  },
  {
    label: 'Operating margin — apparel median',
    value: '6.7%',
    note: 'Same 8-company set. The gap between the ~55% gross line and the ~7% operating line is returns, marketing and inventory.',
    url: 'https://eightx.co/blog/apparel-financial-benchmark'
  },
  {
    label: 'Online apparel return rate',
    value: '25–40%',
    note: 'Highest of any retail category. Returns drag a 55% headline margin to roughly 42% net of shipping, inspection and markdown.',
    url: 'https://eightx.co/blog/apparel-financial-benchmark'
  },
  {
    label: 'Marketing — small DTC brand',
    value: '15–25% of revenue',
    note: 'Benchmark band for a $5M–$50M DTC brand; public-company median is lower because of scale economics.',
    url: 'https://eightx.co/blog/marketing-spend-by-dtc-vertical-2026'
  },
  {
    label: 'Customer acquisition cost',
    value: '$30–$70',
    note: 'DTC apparel CAC per new customer, with AOV around $80–$120.',
    url: 'https://eightx.co/blog/apparel-financial-benchmark'
  }
] as const

/** SKU-level price ladder, from the catalogue. Retail is the observed price. */
export const PRICE_LADDER = [
  { name: 'Tank top', retail: 20 },
  { name: 'Tee', retail: 40 },
  { name: 'Shorts', retail: 34 },
  { name: 'Pants', retail: 79 },
  { name: 'Long-sleeve merino', retail: 110 },
  { name: 'Jacket', retail: 110 }
] as const

export type MaterialRow = {
  category: string
  skus: number
  retail: number
  fibre: string
  weight: string
  impliedCogs: number
  grossProfit: number
}

/**
 * Material ledger. `fibre` and `weight` are quoted from the product pages'
 * published materials text. `impliedCogs` applies the 55.3% median apparel gross
 * margin to the observed retail price — it is a modelled cost, not Seadon's.
 */
export const MATERIALS: MaterialRow[] = [
  { category: 'Jacket', skus: 32, retail: 110, fibre: '100% recycled ripstop nylon', weight: '40 gsm', impliedCogs: 49.17, grossProfit: 60.83 },
  { category: 'Long-sleeve', skus: 26, retail: 110, fibre: '100% superfine merino wool', weight: '—', impliedCogs: 49.17, grossProfit: 60.83 },
  { category: 'Pants', skus: 11, retail: 79, fibre: 'recycled polyester blend', weight: '—', impliedCogs: 35.31, grossProfit: 43.69 },
  { category: 'Shirts', skus: 8, retail: 49, fibre: '—', weight: '—', impliedCogs: 21.90, grossProfit: 27.10 },
  { category: 'Short-sleeve tee', skus: 36, retail: 40, fibre: 'Tencel™ / recycled polyester', weight: '—', impliedCogs: 17.88, grossProfit: 22.12 },
  { category: 'Shorts', skus: 6, retail: 34, fibre: 'recycled polyester', weight: '—', impliedCogs: 15.20, grossProfit: 18.80 },
  { category: 'Underwear', skus: 4, retail: 28, fibre: '—', weight: '—', impliedCogs: 12.52, grossProfit: 15.48 },
  { category: 'Beanie', skus: 5, retail: 25, fibre: 'merino wool', weight: '—', impliedCogs: 11.17, grossProfit: 13.83 },
  { category: 'Tank top', skus: 17, retail: 20, fibre: 'Tencel™ / recycled polyester', weight: '—', impliedCogs: 8.94, grossProfit: 11.06 }
] as const

export type Waterfall = {
  scenario: string
  assumptions: string
  retail: number
  cogs: number
  gross: number
  marketing: number
  fulfilment: number
  payment: number
  contribution: number
  contributionPct: number
}

/** Per-unit waterfall at the variant-weighted average retail price ($70.18). */
export const WATERFALLS: Waterfall[] = [
  {
    scenario: 'Lean',
    assumptions: 'GM 65% · marketing 15% · fulfilment 9%',
    retail: 70.18,
    cogs: 24.56,
    gross: 45.62,
    marketing: 10.53,
    fulfilment: 6.32,
    payment: 2.34,
    contribution: 26.44,
    contributionPct: 0.376
  },
  {
    scenario: 'Median',
    assumptions: 'GM 55.3% · marketing 20% · fulfilment 9%',
    retail: 70.18,
    cogs: 31.37,
    gross: 38.81,
    marketing: 14.04,
    fulfilment: 6.32,
    payment: 2.34,
    contribution: 16.11,
    contributionPct: 0.23
  },
  {
    scenario: 'Heavy',
    assumptions: 'GM 40.8% · marketing 25% · fulfilment 9%',
    retail: 70.18,
    cogs: 41.55,
    gross: 28.63,
    marketing: 17.55,
    fulfilment: 6.32,
    payment: 2.34,
    contribution: 2.44,
    contributionPct: 0.035
  }
] as const

/** Gross profit implied by the documented crowdfunding revenue, at each margin. */
export const CAMPAIGN_IMPLIED = [
  { gm: 0.408, label: 'Gap-level margin', grossProfit: 1206997 },
  { gm: 0.498, label: 'Columbia-level margin', grossProfit: 1473246 },
  { gm: 0.553, label: 'Apparel median margin', grossProfit: 1635954 },
  { gm: 0.699, label: 'Ralph Lauren-level margin', grossProfit: 2067869 }
] as const
