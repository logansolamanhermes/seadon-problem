import { SOURCES } from './site'

export type CaseFile = {
  id: string
  issue: 'inventory' | 'returns' | 'shipping' | 'support' | 'warranty' | 'commercial'
  date: string
  rating: number
  headline: string
  quote: string
  sourceUrl: string
  sourceLabel: string
  /** what an investigating reader can verify from the quoted text alone */
  verifiable: string
}

/**
 * Cases are reproduced from the public reviews the author actually read on
 * Trustpilot and are quoted or closely paraphrased. The `sourceUrl` links to the
 * individual review so any reader can check the wording themselves.
 */
export const CASES: CaseFile[] = [
  {
    id: 'CF-2026-041',
    issue: 'inventory',
    date: '2026-04-20',
    rating: 2,
    headline: 'Charged for items that were out of stock, still listed as available',
    quote:
      'I received part of my order, but two pieces were missing even though I was charged for the full order … those items are still listed on their website as available.',
    sourceUrl: 'https://www.trustpilot.com/reviews/69e6b5dd6fdc67b8cf640b3e',
    sourceLabel: 'Trustpilot review, 20 April 2026',
    verifiable: 'Reviewer reports a partial fulfilment and a listing that remained live after the sale.'
  },
  {
    id: 'CF-2026-009',
    issue: 'shipping',
    date: '2025-12-03',
    rating: 1,
    headline: 'Kickstarter jacket: four months, two stock explanations, no delivery',
    quote:
      'After nearly four months of waiting I discover that my size L navy jacket was NEVER shipped … their website still states the jacket in my size and preferred colour was still in stock.',
    sourceUrl: 'https://www.trustpilot.com/reviews/69d0365b8e323362b9daa943',
    sourceLabel: 'Trustpilot review, 3 December 2025',
    verifiable:
      'A dated, detailed account that also names the campaign updates it relies on — the update sequence can be checked on the Kickstarter campaign page.'
  },
  {
    id: 'CF-2025-062',
    issue: 'returns',
    date: '2025-12-04',
    rating: 1,
    headline: 'A 35-day return promise shown before purchase, then a different policy',
    quote:
      'They show a 35 day return policy before you buy. However if you try to return a product they send you a different policy stating that they don’t take sale items back.',
    sourceUrl: 'https://www.trustpilot.com/reviews/6931e3781cafe8259d80f3ab',
    sourceLabel: 'Trustpilot review, 4 December 2025',
    verifiable:
      'The reviewer’s account can be compared against Seadon’s own published pages, which do state that sale items are final — see the policy comparison below.'
  },
  {
    id: 'CF-2025-041',
    issue: 'returns',
    date: '2025-06-16',
    rating: 2,
    headline: 'Refund not received more than a month after goods were returned',
    quote:
      'I have been waiting for over a month for my money to be returned to me. They have the product returned. This was after it took weeks to get a hold of anyone for return instruction.',
    sourceUrl: 'https://www.trustpilot.com/reviews/68509e888b0cf2e9239d0e07',
    sourceLabel: 'Trustpilot review, 16 June 2025',
    verifiable: 'Reviewer reports a refund delay after the company had the goods back.'
  },
  {
    id: 'CF-2025-034',
    issue: 'support',
    date: '2025-04-24',
    rating: 2,
    headline: 'Exchange agreed, label issued, then no answer to follow-ups',
    quote:
      'Was agreed to return with provided shipping label for exchange … I’ve since followed up to Jen twice confirming returned delivery and exchange ship date to no avail.',
    sourceUrl: 'https://www.trustpilot.com/reviews/68103a8f2e6d8e21e5c826a4',
    sourceLabel: 'Trustpilot review, 24 April 2025',
    verifiable: 'Same reviewer reports an agreed exchange that stalled after the label was issued.'
  },
  {
    id: 'CF-2025-030',
    issue: 'support',
    date: '2025-03-22',
    rating: 3,
    headline: 'A month of silence documented date by date, then resolved',
    quote:
      'It has taken over 1 month with weeks of no response, then an agreement to send a return label, then silence.',
    sourceUrl: 'https://www.trustpilot.com/reviews/67fedc6f0250bb6113757193',
    sourceLabel: 'Trustpilot review, 22 March 2025 (later updated)',
    verifiable:
      'Unusually checkable: the reviewer lists dates for each message. The review was later updated to note the company followed through.'
  },
  {
    id: 'CF-2025-021',
    issue: 'warranty',
    date: '2025-09-25',
    rating: 1,
    headline: 'Warranty claim answered with a discount code instead of a replacement',
    quote:
      'I immediately contacted Seadon with a photo of the hole and requested a replacement as their warranty states that they would if it was a quality issue. They only offered me a $20 discount off another purchase.',
    sourceUrl: 'https://www.trustpilot.com/reviews/68d530de6c12b72cdfc0b0ce',
    sourceLabel: 'Trustpilot review, 25 September 2025',
    verifiable:
      'Seadon’s published warranty says claims are assessed case by case — a discretionary standard, so outcomes can differ between customers.'
  },
  {
    id: 'CF-2025-015',
    issue: 'inventory',
    date: '2025-08-11',
    rating: 1,
    headline: 'Order taken, then told the item was out of stock a week later',
    quote:
      'A week after purchasing I hadn’t heard anything about my purchase … the items I had ordered were out of stock.',
    sourceUrl: 'https://www.trustpilot.com/reviews/689c77c618c66dc330e19f3b',
    sourceLabel: 'Trustpilot review, 11 August 2025',
    verifiable: 'Reviewer reports a stock failure discovered only after chasing the order.'
  },
  {
    id: 'CF-2024-018',
    issue: 'support',
    date: '2024-12-04',
    rating: 1,
    headline: 'Cancellation request overtaken by a shipping notification, then no reply elsewhere',
    quote: 'Couple hours after the shipping email, received a reply … saying that it isn’t possible.',
    sourceUrl: 'https://www.trustpilot.com/reviews/67500236b184720479c2a512',
    sourceLabel: 'Trustpilot review, 4 December 2024',
    verifiable: 'Reviewer describes contacting the company on several channels without a reply.'
  },
  {
    id: 'CF-2023-088',
    issue: 'shipping',
    date: '2023-09-29',
    rating: 1,
    headline: 'Courier had no record of the order a month after purchase',
    quote:
      'Having contacted the courier and provided them the tracking information myself ive been told they have no record of the order at all.',
    sourceUrl: 'https://www.trustpilot.com/reviews/653a38a70582d593b370844b',
    sourceLabel: 'Trustpilot review, 29 September 2023',
    verifiable: 'Reviewer reports a tracking number that the courier could not match to a shipment.'
  },
  {
    id: 'CF-2023-081',
    issue: 'returns',
    date: '2023-12-26',
    rating: 1,
    headline: 'Sale-item restriction discovered only after delivery',
    quote:
      'Hidden somewhere in the fine print must be this - “cannot return sale items”. … Apparently I’m stuck with these items.',
    sourceUrl: 'https://www.trustpilot.com/reviews/658b9232202aed3e765d35d0',
    sourceLabel: 'Trustpilot review, 26 December 2023',
    verifiable: 'The restriction is real and published — the complaint is about how visible it was.'
  },
  {
    id: 'CF-2023-072',
    issue: 'inventory',
    date: '2023-08-22',
    rating: 1,
    headline: 'Repeated cancellations on products shown as available',
    quote:
      'Got cancelled. Ordered again and got cancelled again, although the item shows avail in website.',
    sourceUrl: 'https://www.trustpilot.com/reviews/64e4219c94e4a5fba29cb07d',
    sourceLabel: 'Trustpilot review, 22 August 2023',
    verifiable: 'The same pattern the 2025 and 2026 reviewers describe, two years earlier.'
  }
]

export const RESOLVED: CaseFile[] = [
  {
    id: 'CF-2023-094',
    issue: 'support',
    date: '2023-10-28',
    rating: 5,
    headline: 'Complaint escalated, owner apologised and completed the exchange',
    quote:
      'I received a response from the owner of Seadon and he apologised for the issues … He completed the exchange I’d originally requested and now all is fine.',
    sourceUrl: 'https://www.trustpilot.com/reviews/653ce41efb58e2eef4fe6ddf',
    sourceLabel: 'Trustpilot review, 28 October 2023',
    verifiable: 'Reviewer rate changed after the company responded — evidence that escalation works.'
  },
  {
    id: 'CF-2023-093',
    issue: 'support',
    date: '2023-09-24',
    rating: 5,
    headline: 'Replacement overnighted in time for a cruise',
    quote: 'The owner responded quickly and overnighted our replacement shirts just in time for our cruise.',
    sourceUrl: 'https://www.trustpilot.com/reviews/65137401bf222481c1217945',
    sourceLabel: 'Trustpilot review, 24 September 2023',
    verifiable: 'Positive outcome, same reviewer cohort.'
  },
  {
    id: 'CF-2025-020',
    issue: 'support',
    date: '2025-03-16',
    rating: 3,
    headline: 'Unhappy about a $24 exchange fee, then satisfied after support engaged',
    quote:
      'Customer service came through for me and I am satisfied with their response … it’s a small company so it’s difficult to respond promptly.',
    sourceUrl: 'https://www.trustpilot.com/reviews/67ed564d3741c587f24c5af3',
    sourceLabel: 'Trustpilot review, 16 March 2025 (updated)',
    verifiable: 'The charging of an exchange fee is disclosed in Seadon’s own FAQ for sale items.'
  },
  {
    id: 'CF-2026-002',
    issue: 'support',
    date: '2026-01-31',
    rating: 5,
    headline: 'Defect on a Kickstarter item replaced promptly, no questions asked',
    quote:
      'Small defect on an item purchased via Kickstarter. Team responded promptly and replaced the item, no questions asked.',
    sourceUrl: 'https://www.trustpilot.com/reviews/6993902e65bdba49ce3519c6',
    sourceLabel: 'Trustpilot review, 31 January 2026',
    verifiable: 'Contradicts a blanket “no warranty” reading — outcomes vary by case.'
  }
]

export const STATS = {
  trustScore: 3.5,
  reviewCount: 198,
  distribution: [
    { stars: 5, pct: 80 },
    { stars: 4, pct: 9 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 7 }
  ],
  reviewsRead: 40,
  lowRatedRead: 17,
  oneStarRead: 12,
  last12Months: 4
}

export const POLICY_TABLE = [
  {
    topic: 'Return window',
    published: '35 days from delivery, items new, unused, with original packaging and tags.',
    reported: 'Reviewers generally do not dispute the window; disputes are about what is excluded from it.',
    source: SOURCES.faqs
  },
  {
    topic: 'Sale items',
    published:
      '“Items that are labeled ‘Sale’ cannot be returned. All Sales items are final.” Exchange only with an agreed fee.',
    reported:
      'At least three reviewers say they learned this after paying, not before — one describes a 35-day promise shown at checkout with no sale exclusion.',
    source: SOURCES.faqs
  },
  {
    topic: 'Underwear and socks',
    published: 'Final sale, no return or exchange.',
    reported: 'One reviewer objects to discovering this after a sizing failure.',
    source: SOURCES.faqs
  },
  {
    topic: 'Refund timing',
    published:
      'Refund is processed “as soon as the item you’re sending back is in transit”; ~72 hours processing, a few days for the bank.',
    reported:
      'Reviewers report weeks to a month after the company had the goods, and weeks to obtain return instructions at all.',
    source: SOURCES.faqs
  },
  {
    topic: 'Warranty',
    published:
      'One year against manufacturing defects, “reviewed case by case”, and the company notes an ongoing relationship “may help your claim”.',
    reported:
      'Some reviewers report replacement without argument; others report being offered a discount code instead of a repair or replacement.',
    source: SOURCES.faqs
  },
  {
    topic: 'Stock accuracy',
    published: 'Pre-order model: goods produced to batch capacity after orders are taken.',
    reported:
      'The single most repeated complaint across 2023, 2025 and 2026: products purchasable while out of stock, orders later part-cancelled.',
    source: SOURCES.faqs
  },
  {
    topic: 'Shipping origin',
    published: 'Ships from warehouses in the USA or Hong Kong, whichever route is cheaper.',
    reported: 'Reviewers report EU Kickstarter fulfilment slipping past promised dates.',
    source: SOURCES.faqs
  }
] as const
