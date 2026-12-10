import type { Metadata } from 'next'
import { canonical } from '@/lib/site'
import {
  STOREFRONT,
  CAMPAIGNS,
  CAMPAIGN_TOTALS,
  SALE_RETURN_CONFLICT,
  POLICY_SURFACES
} from '@/lib/ops'

export const metadata: Metadata = {
  title: 'Seadon operations, audited: storefront stock, sale pricing and campaign scale',
  description:
    'A document audit of Seadon’s operating layer: 156 published products and their live stock status, how sale pricing interacts with the final-sale rule, and six Kickstarter campaigns with 6,505 backers.',
  alternates: { canonical: canonical('/research/operations/') }
}

const fmt = (n: number) => n.toLocaleString('en-US')

export default function Operations() {
  const s = STOREFRONT
  return (
    <main>
      <h1>The operating layer, audited</h1>
      <p className="scf-lede">
        The company-profile analysis says Seadon&apos;s investment is lopsided: heavy on brand and
        product, thin on the systems that decide whether a buyer gets what they paid for. That is an
        argument, so it needs evidence behind it. This page is the evidence — every figure below was
        pulled from one of Seadon&apos;s own public documents on {s.captured}, and each has a URL you
        can re-check.
      </p>

      <div className="scf-note">
        <strong>What these numbers are, and are not.</strong> These are counts of records a company
        publishes about itself — product listings, stock flags, campaign totals, policy pages. They are
        not a measure of how many customers were harmed. A stock flag reflects a moment in time. Nothing
        here is an allegation; it is a reading of documents, and the documents are linked.
      </div>

      <h2>1. The storefront: what is for sale, and what is actually available</h2>
      <p>
        Seadon&apos;s catalogue is exposed through its storefront&apos;s public product endpoint, which
        any visitor can open. On {s.captured} it returned {s.publishedProducts} published products
        across {fmt(s.variants)} purchasable line items (variants). Of those variants,{' '}
        {fmt(s.purchasableVariants)} were flagged as available — {Math.round((s.purchasableVariants / s.variants) * 100)}%
        of catalogue lines.
      </p>

      <div className="scf-kpis">
        <div className="scf-kpi">
          <b>{s.publishedProducts}</b>
          <span>Products published on the store</span>
        </div>
        <div className="scf-kpi">
          <b>{s.zeroStockProducts}</b>
          <span>Products with no purchasable variant at all</span>
        </div>
        <div className="scf-kpi">
          <b>{s.partiallySoldOutProducts}</b>
          <span>Products with only part of the size/colour range in stock</span>
        </div>
        <div className="scf-kpi">
          <b>{s.discountedProducts}</b>
          <span>Products showing a markdown against an original price</span>
        </div>
      </div>

      <p>
        Two readings of that snapshot are defensible, and the site states both because the honest answer
        is not the alarming one. <strong>First:</strong> the shop is, at any given moment, largely in
        stock — {s.fullyInStockProducts} of {s.publishedProducts} products had every variant available.{' '}
        <strong>Second:</strong> the edge cases are the ones customers complain about. {s.zeroStockProducts}{' '}
        products were shown on the store with nothing a buyer could actually add to a cart, and{' '}
        {s.partiallySoldOutProducts} more had gaps in the size or colour range. Those are exactly the
        situations in which a shopper sees a product presented as for sale and finds, at checkout or
        afterwards, that the size they wanted was never available.
      </p>

      <div className="scf-note scf-warning">
        <strong>The check:</strong> open{' '}
        <a href={s.endpoint} rel="nofollow noopener" target="_blank">
          this endpoint
        </a>{' '}
        and search the JSON for <code>&quot;available&quot;:false</code>. Each hit is a variant Seadon is
        still publishing as a product but cannot ship. That is a document, not an opinion — and it is the
        difference between &quot;the stock message was confusing&quot; and &quot;the storefront can list
        stock it does not have.&quot;
      </div>

      <h2>2. Sale pricing and the final-sale rule, side by side</h2>
      <p>
        Discounting is not a fault. Seadon runs constant promotions — {s.discountedProducts} of{' '}
        {s.publishedProducts} products carried a markdown on the day of the snapshot, a median of{' '}
        {s.medianDiscountPct}% and as deep as {s.maxDiscountPct}% off. The operational question is what
        happens when a discounted item is also a final-sale item, because the two policies interact.
      </p>
      <p>
        Every product tagged <code>final sale</code> in the catalogue — {s.finalSaleTagged} of them — was
        also discounted. Meanwhile {s.discountedNotTaggedFinalSale} discounted products carried{' '}
        <em>no</em> final-sale tag. A shopper looking at a marked-down item therefore has to work out
        which discount is returnable and which is not, from tags that are not shown as a return-policy
        line at the point of sale.
      </p>

      <table className="scf-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>What it says about sale items</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href={SALE_RETURN_CONFLICT.faq.url} rel="nofollow noopener" target="_blank">
                  FAQ
                </a>
              </td>
              <td>
                <q>{SALE_RETURN_CONFLICT.faq.quote}</q> — a blanket rule: <em>all</em> sale items are
                final.
              </td>
            </tr>
            <tr>
              <td>
                <a href={SALE_RETURN_CONFLICT.returnsPage.url} rel="nofollow noopener" target="_blank">
                  Returns Policy page
                </a>
              </td>
              <td>
                <q>{SALE_RETURN_CONFLICT.returnsPage.quote}</q> — a narrower rule: only <em>selected
                clearance</em> items are final.
              </td>
            </tr>
            <tr>
              <td>
                <a href={SALE_RETURN_CONFLICT.refundPolicy.url} rel="nofollow noopener" target="_blank">
                  Refund policy
                </a>
              </td>
              <td>
                <q>{SALE_RETURN_CONFLICT.refundPolicy.quote}</q> — the same narrower wording.
              </td>
            </tr>
          </tbody>
      </table>

      <p>
        This is the single most concrete thing on the site, and it is a pure document comparison: the
        same company, on the same day, publishes a blanket &quot;all sale items are final&quot; rule in
        its FAQ and a narrower &quot;selected clearance items&quot; rule on its returns and refund pages.
        That does not prove any customer was treated unfairly. It does mean a buyer cannot rely on a
        single, consistent answer to &quot;can I return this?&quot; — which is precisely the kind of
        ambiguity that produces the complaints quoted in the{' '}
        <a href={canonical('/research/case-files/')}>case files</a>.
      </p>

      <h2>3. Policy coverage across Seadon&apos;s own documents</h2>
      <p>
        A buyer should be able to find the return terms, the warranty terms and the processing times in
        one place. Below is where each of Seadon&apos;s four consumer-facing documents actually carries
        them, checked by searching the live text of each page.
      </p>

      <table className="scf-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>35-day window</th>
              <th>Sale exclusion</th>
              <th>Underwear/socks</th>
              <th>72-hour processing</th>
              <th>Warranty terms</th>
            </tr>
          </thead>
          <tbody>
            {POLICY_SURFACES.map((p) => (
              <tr key={p.surface}>
                <td>
                  <a href={p.url} rel="nofollow noopener" target="_blank">
                    {p.surface}
                  </a>
                </td>
                <td>{p.has35DayWindow ? '✓' : '—'}</td>
                <td>{p.hasSaleExclusion ? '✓' : '—'}</td>
                <td>{p.hasUnderwearExclusion ? '✓' : '—'}</td>
                <td>{p.has72HourProcessing ? '✓' : '—'}</td>
                <td>{p.hasWarrantyTerms ? '✓' : '—'}</td>
              </tr>
            ))}
          </tbody>
      </table>

      <p>
        The pattern: the <em>complete</em> clause set exists only in the FAQ. The returns and refund
        pages carry a subset, and the Terms of Service — the document a customer is deemed to accept at
        checkout — contains none of the consumer-facing return terms at all. None of that is
        necessarily unlawful. It does mean the terms that decide a refund are spread across pages a
        shopper has no reason to read in sequence before paying.
      </p>

      <h2>4. Campaign scale: what the brand side has actually raised</h2>
      <p>
        The company-profile section claims Seadon&apos;s brand investment is substantial. Its
        crowdfunding record is the clearest public measure of that. Across six successfully funded
        Kickstarter campaigns, the totals published by Kickstarter itself are:
      </p>

      <div className="scf-kpis">
        <div className="scf-kpi">
          <b>{CAMPAIGN_TOTALS.campaigns}</b>
          <span>Successfully funded campaigns</span>
        </div>
        <div className="scf-kpi">
          <b>{fmt(CAMPAIGN_TOTALS.backers)}</b>
          <span>Backers across those campaigns</span>
        </div>
        <div className="scf-kpi">
          <b>${fmt(Math.round(CAMPAIGN_TOTALS.pledged / 1000))}k</b>
          <span>Pledged in total, per Kickstarter&apos;s own figures</span>
        </div>
      </div>

      <table className="scf-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Status</th>
              <th>Backers</th>
              <th>Pledged</th>
            </tr>
          </thead>
          <tbody>
            {CAMPAIGNS.map((c) => (
              <tr key={c.name}>
                <td>
                  <a href={c.source} rel="nofollow noopener" target="_blank">
                    {c.name}
                  </a>
                </td>
                <td>{c.state}</td>
                <td>{fmt(c.backers)}</td>
                <td>${fmt(c.pledged)}</td>
              </tr>
            ))}
          </tbody>
      </table>

      <p>
        Read on its own, this table is a compliment: {fmt(CAMPAIGN_TOTALS.backers)} people have paid
        Seadon up front for products that did not yet exist, across six campaigns, and every one of them
        funded. That is real demand and real brand equity. It is the strongest thing on the site in
        Seadon&apos;s favour, and it is included for exactly that reason.
      </p>
      <p>
        Read next to the rest of this page, it is the other half of the argument. The same company that
        can raise money from {fmt(CAMPAIGN_TOTALS.backers)} backers publishes a storefront with
        out-of-stock listings live, and two inconsistent versions of its sale-item rule. The scale of the
        marketing side and the fragility of the service side are both documented, and they are the same
        company. That contrast — not any accusation — is the finding.
      </p>

      <div className="scf-note">
        <strong>A note on what crowdfunding implies.</strong> Kickstarter backers are not ordinary
        shoppers: they pay months ahead, accept delivery risk, and are the least able to exercise a
        chargeback. Seadon&apos;s own FAQ describes the pre-order model as producing &quot;to batch
        capacity&quot; after orders are taken. Both facts are documents. It follows that the stock
        friction shown in section 1 falls hardest on exactly the customers who can least easily get their
        money back — which is a structural observation about how the model is built, not a claim about
        anyone&apos;s intent.
      </div>

      <h2>What this page does not show</h2>
      <p>
        No customer-level data appears here, because none is public and none is used. These are counts of
        published records: how many products a store lists, how many are flagged unavailable, how many
        documents carry a clause. The page makes no claim about the rate at which orders fail, because
        that figure is not knowable from outside the company and any number would be invented. Where a
        customer&apos;s experience is quoted anywhere on this site, it is attributed to that customer and
        linked to their own words in the{' '}
        <a href={canonical('/research/case-files/')}>case files</a>.
      </p>
      <p className="scf-src">
        Sources: Seadon storefront product endpoint (read {s.captured}); Kickstarter campaign stats
        endpoints (read {s.captured}); Seadon FAQ, Returns Policy page, Refund policy and Terms of
        Service (read {s.captured}). Methodology and limitations:{' '}
        <a href={canonical('/research/methodology/')}>Methodology</a>.
      </p>
    </main>
  )
}
