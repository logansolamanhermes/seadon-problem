/**
 * Sustainability-claims audit: what Seadon's own pages assert, checked against
 * the certifiers' own public registries.
 *
 * "claimed" fields are verbatim quotes from seadon.co pages (read 10 Dec 2026).
 * "verification" fields record what the certifying body's public registry says
 * on the same date, with the URL checked.
 */

export type ClaimCheck = {
  claim: string
  page: string
  pageUrl: string
  quote: string
  verifier: string
  verifierUrl: string
  status: 'expired' | 'present' | 'not-found' | 'not-brand-level' | 'note'
  finding: string
  /** what a reader must understand about the scheme before drawing a conclusion */
  caveat: string
}

export const CLAIMS: ClaimCheck[] = [
  {
    claim: 'Climate Neutral Certified',
    page: 'Seadon — Materials (and Sustainability) page',
    pageUrl: 'https://seadon.co/pages/materials',
    quote:
      'Operating as an official Climate Neutral company with WRAP compliance, we’re all for being human-kind so nature’s not left behind.',
    verifier: 'The Change Climate Project — brand registry',
    verifierUrl: 'https://www.climateneutral.org/brand/seadon',
    status: 'expired',
    finding:
      'The certifier’s own brand page for Seadon states: “No longer certified. Seadon’s certification has expired. They may be continuing their climate work in other ways, but they are no longer meeting the requirements in The Climate Label Certified Standard.”',
    caveat:
      'Present tense on the product page, past tense on the registry. A brand can legitimately lapse a certification for cost reasons — but a page still saying “operating as an official Climate Neutral company” is telling shoppers something the certifier no longer confirms.'
  },
  {
    claim: 'WRAP compliance',
    page: 'Seadon — Materials / Social Impact page',
    pageUrl: 'https://seadon.co/pages/social-impact',
    quote:
      'Having WRAP certification shows our SEADON people that we’re committed to ethical and responsible business standards.',
    verifier: 'WRAP — certification programme documentation',
    verifierUrl: 'https://wrapcompliance.org/en/certification/',
    status: 'not-brand-level',
    finding:
      'WRAP certifies production facilities, not brands. Its own documentation describes certification as a process a facility undergoes, audited by an accredited monitoring firm. WRAP publishes its facility and monitor list; the audit is of a factory, not of a label.',
    caveat:
      'A brand may accurately say its factories are WRAP-certified. The claim only carries weight if a shopper can identify which facility — Seadon’s page does not name one, so the statement is unverifiable from outside.'
  },
  {
    claim: '1% for the Planet membership',
    page: 'Seadon — Social Impact page',
    pageUrl: 'https://seadon.co/pages/social-impact',
    quote:
      'SEADON chooses to partner with 1% for the Planet by donating 1% of product sales to highly vetted environmental and social nonprofits.',
    verifier: '1% for the Planet — member directory',
    verifierUrl: 'https://directories.onepercentfortheplanet.org/profile/seadon',
    status: 'present',
    finding:
      'Verified. Seadon appears in the 1% for the Planet directory as a “Whole Company Member”, certified 17 September 2025, apparel, Sheridan WY, with one listed impact partner (Planet Impact Fund).',
    caveat:
      'This is the strongest of the claims: it is independently checkable, current, and the scheme certifies contributions accounting for 1% of total annual revenue. It is also the one claim where being in the registry means something concrete.'
  },
  {
    claim: 'Bluesign® approved recycled polyester / RPET',
    page: 'Seadon — Materials page',
    pageUrl: 'https://seadon.co/pages/materials',
    quote:
      'SEADON chooses Recycled Polyester made from post-consumer water bottles as certified by Bluesign® RPET.',
    verifier: 'bluesign® — System Partner list',
    verifierUrl: 'https://bluesign.com/system-partners',
    status: 'not-found',
    finding:
      'The current bluesign System Partner list (over 900 entries, brands listed alongside suppliers and mills) did not contain Seadon when searched on 10 December 2026.',
    caveat:
      'This may be a timing artefact or a listing under a factory rather than the brand — bluesign approves materials and production partners, and a brand can carry approved fabric without being a System Partner itself. The finding is limited to: not visible in the public partner list on the date checked.'
  },
  {
    claim: 'SeaTrees / Ocean Positive partnership',
    page: 'Seadon — Ocean Positive page',
    pageUrl: 'https://seadon.co/pages/ocean-positive',
    quote: 'We help restore more ocean ecosystems than we impact.',
    verifier: 'SeaTrees — brand partners page',
    verifierUrl: 'https://seatrees.org/pages/seatrees-brand-partners',
    status: 'note',
    finding:
      'SeaTrees publishes a brand-partner page. Seadon was not named in the partner case studies or partner list on that page when checked. SeaTrees’ own model is: choose a project, define a campaign (e.g. “plant 1 tree per product sold”), and use the partner pack assets.',
    caveat:
      'Absence from a marketing page is not proof of absence from a relationship. What can be said is that Seadon asserts a quantified outcome — “more ocean ecosystems than we impact” — that no public document quantifies.'
  }
] as const

/** The structural problem: an offset model that cannot be checked from outside. */
export const OFFSET_MODEL = {
  seadonClaim: 'All SEADON fabrics, materials and packaging are made from recycled resources to limit our – and your – environmental footprint.',
  pageUrl: 'https://seadon.co/pages/materials',
  problems: [
    'The word “all” is an absolute. Seadon’s own catalogue contains merino wool (a farmed animal fibre, not recycled), so the claim is contradicted by its own product pages.',
    'Fibre content is not the same as footprint. Recycled polyester still sheds microplastics in washing; that is a property of the polymer, not of its feedstock.',
    '“Climate Neutral” describes a transaction — measuring emissions and funding offsets equal to them — not a reduction achieved. The scheme’s own successor states that the old standard required no emissions to fall.'
  ]
} as const

/** Verbatim Seadon lines that make absolute environmental claims. */
export const ABSOLUTE_CLAIMS = [
  {
    text: 'All SEADON fabrics, materials and packaging are made from recycled resources',
    url: 'https://seadon.co/pages/materials',
    note: 'Contradicted by Seadon’s own merino and wool products, which are farmed fibres.'
  },
  {
    text: '100% of the paper has been sourced and processed through an FSC audited forest',
    url: 'https://seadon.co/pages/social-impact',
    note: 'FSC certifies chain-of-custody for labelled paper; it does not certify every paper item a brand uses.'
  },
  {
    text: 'We help restore more ocean ecosystems than we impact.',
    url: 'https://seadon.co/pages/ocean-positive',
    note: 'An unquantified comparative claim with no published measurement behind it.'
  },
  {
    text: 'you can conveniently dispose of packaging in boiling water, compost, anaerobic digester or the good ol’ regular trash',
    url: 'https://seadon.co/pages/packaging',
    note: 'A water-soluble polymer marketed as biodegradable; home-compostability claims for such polymers are contested, and “regular trash” is not biodegradation.'
  }
] as const