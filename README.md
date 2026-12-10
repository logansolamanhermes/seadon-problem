# Seadon Customer Files

An independent, source-linked reading of the public customer record for **Seadon LLC** (seadon.co):
what its 198 Trustpilot reviews actually say, what its own published return / refund / warranty
policies commit to, and where the two diverge.

**Not affiliated with Seadon LLC. Nothing here is legal advice.**

## What this is

- **An evidence file, not a review site.** Every complaint quoted is attributed to a dated public
  review and linked to its permalink. Positive reviews and resolved cases are included.
- **Three kinds of claim, always labelled.** *Document* (a page Seadon publishes, quoted and linked),
  *attributed account* (a reviewer's statement, quoted and linked), and *analysis* (this
  publication's reading of the two).
- **No allegations the record does not support.** No fraud, data-breach, counterfeiting or
  criminal claims appear, because the reviews read do not establish them.

## Sections

| Route | Contents |
| --- | --- |
| `/` | Main report: the distribution, the five recurring complaints, FAQ |
| `/research` | Company profile and business model |
| `/research/reviews` | 40 reviews coded by theme, with the distribution chart |
| `/research/returns` | Returns and refunds walkthrough |
| `/research/fulfilment` | Stock accuracy, delivery and Kickstarter fulfilment |
| `/research/support` | Support channels and what escalation works |
| `/research/policies` | Published policy vs reported experience, clause by clause |
| `/research/case-files` | 16 dated, linked case files + resolved cases |
| `/research/company-response` | Documented Seadon replies and right of reply |
| `/research/methodology` | Sampling, coding, verification standard, limits |
| `/research/corrections` | Correction log and process |

## Editing content

Prose lives in `content/*.mdx` as MDX-lite (headings, lists, GFM tables, links, and
`<div class="scf-note">` callouts). It is rendered to static HTML at build time by `lib/md.ts` —
there is no runtime markdown and no client-side JS beyond React itself.

## Build

```bash
npm install
npm run build     # static export into out/
npm run dev       # local preview on :3000
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml`. `next.config.mjs` sets
`output: 'export'` and `basePath: '/seadon-problem'`; if you rename the repo, update `basePath`,
`lib/site.ts` and the `BASE_PATH` constant in `lib/md.ts` together.

## Editorial rules

Corrections and a right of reply are commitments, not courtesies. See `/research/company-response`
and `/research/corrections`. This project does not publish confidential employment material,
internal company documents, customer data, or anything obtained from inside a company's systems.
