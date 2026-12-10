import type { Metadata } from 'next'
import { canonical } from '@/lib/site'
import {
  MODEL_DATE,
  OBSERVED as O,
  BENCHMARKS,
  PRICE_LADDER,
  MATERIALS,
  WATERFALLS,
  CAMPAIGN_IMPLIED
} from '@/lib/finance'

export const metadata: Metadata = {
  title: 'Seadon unit economics: what its prices and materials imply about margin',
  description:
    'A transparent model of Seadon’s per-unit economics: observed retail prices and published fabric statements, costed against named apparel-industry gross-margin benchmarks. All profit figures are modelled, not filed accounts.',
  alternates: { canonical: canonical('/research/unit-economics/') }
}

const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const money2 = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })
const pct = (n: number) => `${Math.round(n * 100)}%`

export default function UnitEconomics() {
  return (
    <main>
      <h1>Unit economics: what the prices and materials imply</h1>
      <p className="scf-lede">
        Seadon is a private company. It publishes no accounts, no revenue figure and no profit. So this
        page does not tell you what Seadon earns — nobody outside the company can know that. What it does
        is take two things Seadon <em>does</em> publish — its retail prices and the materials it says its
        clothes are made from — and cost them against named, public apparel-industry benchmarks. The
        output is a per-unit model, clearly labelled as a model, that a reader can check line by line.
      </p>

      <div className="scf-note scf-warning">
        <strong>Read the labels.</strong> Every number here is one of three things:{' '}
        <strong>observed</strong> (a price or fabric statement from Seadon&apos;s own product pages, re-pullable
        by anyone), <strong>benchmark</strong> (an industry figure from a named public source, linked), or{' '}
        <strong>modelled</strong> (an arithmetic output of the first two). None of it is Seadon&apos;s
        reported financials. Any statement that Seadon &quot;makes&quot; a particular profit would be an
        invention; this page makes none.
      </div>

      <h2>1. Observed: the retail price architecture</h2>
      <p>
        From Seadon&apos;s public catalogue on {MODEL_DATE}: {O.products} published products across{' '}
        {O.variants} priced variants. Prices run from {money(O.priceVariantMin)} to{' '}
        {money(O.priceVariantMax)}, with a variant-weighted average of {money2(O.priceVariantMean)} and a
        median of {money(O.priceVariantMedian)} per variant. At the product level the median sits at{' '}
        {money(O.priceSkuMedian)}, with a quarter of SKUs at {money(O.priceSkuP25)} or below and a quarter
        at {money(O.priceSkuP75)} or above.
      </p>

      <div className="scf-kpis">
        <div className="scf-kpi"><b>{money(O.priceVariantMean)}</b><span>Average price per variant (weighted)</span></div>
        <div className="scf-kpi"><b>{money(O.priceSkuMedian)}</b><span>Median price per product</span></div>
        <div className="scf-kpi"><b>{O.discountedVariants}</b><span>Variants priced below a stated original price</span></div>
        <div className="scf-kpi"><b>{money(O.fullPriceVariantMedian)}</b><span>Median price of a non-discounted variant</span></div>
      </div>

      <p>
        One detail matters for margin: the median discounted variant sells at{' '}
        {money(O.discountedVariantMedian)} against a median {money(O.fullPriceVariantMedian)} for
        non-discounted lines. Roughly half the catalogue is sold at a markdown at any time. Markdowns come
        straight off gross margin — a point the benchmarks below make concrete.
      </p>

      <h2>2. Observed: the material ledger</h2>
      <p>
        Seadon publishes fibre composition and, on some products, fabric weight. Below is what the product
        pages state, one representative SKU per category, with the retail price attached. The right-hand
        columns are <em>modelled</em>: they apply the industry-median 55.3% gross margin to that retail
        price to show what a typical apparel cost of goods would leave.
      </p>

      <table className="scf-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>SKUs</th>
            <th>Retail</th>
            <th>Published fibre</th>
            <th>Weight</th>
            <th>Modelled COGS</th>
            <th>Modelled gross profit</th>
          </tr>
        </thead>
        <tbody>
          {MATERIALS.map((m) => (
            <tr key={m.category}>
              <td>{m.category}</td>
              <td>{m.skus}</td>
              <td>{money(m.retail)}</td>
              <td>{m.fibre}</td>
              <td>{m.weight}</td>
              <td>{money2(m.impliedCogs)}</td>
              <td>{money2(m.grossProfit)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>
        Two facts from the product pages are worth quoting directly, because they anchor the whole model.
        The Gale V2 jacket is described as &quot;made from 100% recycled ripstop nylon, with a fabric
        weight of only 40gsm&quot; and retails at {money(110)}. The merino long-sleeve is &quot;premium
        Superfine 100% Merino Wool&quot; at {money(110)}. Those are Seadon&apos;s own words on its own
        product pages; the cost figures beside them are the model, not Seadon&apos;s.
      </p>

      <h2>3. Benchmarks: the assumptions, named and linked</h2>
      <p>
        No model is better than its assumptions, so they are stated in full. These are public
        apparel-industry figures, not Seadon-specific ones.
      </p>
      <table className="scf-table">
        <thead>
          <tr>
            <th>Benchmark</th>
            <th>Figure</th>
            <th>Source &amp; note</th>
          </tr>
        </thead>
        <tbody>
          {BENCHMARKS.map((b) => (
            <tr key={b.label}>
              <td>{b.label}</td>
              <td>{b.value}</td>
              <td>
                {b.note}{' '}
                <a href={b.url} rel="nofollow noopener" target="_blank">
                  source
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>4. Modelled: the per-unit waterfall</h2>
      <p>
        Take one garment at Seadon&apos;s variant-weighted average retail of {money2(O.priceVariantMean)}.
        Subtract cost of goods at three different gross-margin assumptions, then marketing, fulfilment and
        payment processing. What is left is <em>contribution</em> — the money a unit leaves behind to cover
        fixed costs (salaries, rent, tooling) and, eventually, profit. It is not profit itself.
      </p>

      <table className="scf-table">
        <thead>
          <tr>
            <th>Scenario</th>
            <th>COGS</th>
            <th>Gross profit</th>
            <th>Marketing</th>
            <th>Fulfilment</th>
            <th>Payments</th>
            <th>Contribution</th>
            <th>% of price</th>
          </tr>
        </thead>
        <tbody>
          {WATERFALLS.map((w) => (
            <tr key={w.scenario}>
              <td>
                <strong>{w.scenario}</strong>
                <br />
                <span className="scf-src">{w.assumptions}</span>
              </td>
              <td>{money2(w.cogs)}</td>
              <td>{money2(w.gross)}</td>
              <td>{money2(w.marketing)}</td>
              <td>{money2(w.fulfilment)}</td>
              <td>{money2(w.payment)}</td>
              <td>{money2(w.contribution)}</td>
              <td>{pct(w.contributionPct)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>
        The point of the three columns sitting side by side is the spread. A technically excellent product
        with strong gross margin (the Lean case) throws off a healthy contribution per unit. The same
        product at Gap-level gross margin with heavy marketing (the Heavy case) contributes almost nothing —
        a couple of dollars — before a single fixed cost is paid. Apparel&apos;s median operating margin is
        about 6.7%, and this waterfall shows exactly why: a healthy-looking gross margin is eaten between
        the gross line and the operating line.
      </p>

      <h2>5. Modelled: what the crowdfunding money implies at gross level</h2>
      <p>
        Seadon&apos;s seven successful Kickstarter campaigns raised {money(O.pledged)} from {O.backers.toLocaleString('en-US')}{' '}
        backers — an average of {money(O.avgPerBacker)} per backer, published by Kickstarter itself. That is
        a documented revenue figure for those campaigns. Applying each benchmark margin to it gives an{' '}
        <em>implied gross profit</em> for the crowdfunding business:
      </p>

      <div className="scf-kpis">
        {CAMPAIGN_IMPLIED.map((c) => (
          <div className="scf-kpi" key={c.gm}>
            <b>{money(c.grossProfit)}</b>
            <span>Implied gross profit at {pct(c.gm)} margin ({c.label})</span>
          </div>
        ))}
      </div>

      <p>
        Those are gross-profit figures on the campaign revenue alone, before a dollar of marketing,
        fulfilment, salaries or the cost of a single returned parcel. They are not profit. They are the
        ceiling that everything else has to fit under, and the waterfall above shows how quickly that
        ceiling comes down once marketing and returns are deducted.
      </p>

      <h2>6. The cost stack, in plain terms</h2>
      <p>Put together, a single Seadon garment at the average price passes through roughly these stages:</p>
      <ul>
        <li>
          <strong>Fabric and make (COGS).</strong> At apparel-median margin, roughly{' '}
          {pct(1 - 0.553)} of retail — about {money2(O.priceVariantMean * (1 - 0.553))} on a{' '}
          {money2(O.priceVariantMean)} garment. Technical fabrics such as 40gsm recycled ripstop and
          superfine merino sit at the higher end of that range, not the lower.
        </li>
        <li>
          <strong>Marketing and acquisition.</strong> A small DTC brand spends 15–25% of revenue here;
          at the midpoint that is about {money2(O.priceVariantMean * 0.2)} per unit sold.
        </li>
        <li>
          <strong>Fulfilment.</strong> Pick, pack and ship, modelled at ~9%, about{' '}
          {money2(O.priceVariantMean * 0.09)}.
        </li>
        <li>
          <strong>Payments.</strong> Card processing at ~2.9% + a fixed fee, about{' '}
          {money2(O.priceVariantMean * 0.029 + 0.3)}.
        </li>
        <li>
          <strong>Returns.</strong> Not a line above because it is netted differently, but at 25–40% online
          return rates it is the single largest silent cost in apparel — one of the reasons the operating
          margin lands near 6.7% rather than the 55% the gross line suggests.
        </li>
      </ul>

      <h2>What this page does not, and cannot, tell you</h2>
      <p>
        It cannot tell you Seadon&apos;s actual profit, because Seadon publishes no accounts. The
        &quot;profit&quot; figures here are arithmetic on public benchmarks, and a single assumption — say,
        that Seadon&apos;s real gross margin is higher because it buys direct from a low-cost factory — moves
        every number. They are here to make the <em>structure</em> of a Seadon unit visible, not to assert an
        outcome.
      </p>
      <p>
        Nor should any of this be read as a claim that Seadon is or isn&apos;t profitable, well run, or in
        financial difficulty. This publication has no view on that and no data on it. What the model does is
        show how thin the operational margin is in this category for a brand of this size — which is the
        context for everything else in this file about stock, returns and support.
      </p>
      <p className="scf-src">
        Observed data: seadon.co product catalogue and product pages, and Kickstarter campaign statistics,
        both read {MODEL_DATE}. Benchmarks: Eightx apparel financial benchmark (8 public comps, FY25/26
        10-Ks); Statista/Columbia Sportswear gross margin; Eightx DTC marketing benchmark. Model:
        arithmetic in <code>lib/finance.ts</code>, visible in the repository. Limitations:{' '}
        <a href={canonical('/research/methodology/')}>Methodology</a>.
      </p>
    </main>
  )
}
