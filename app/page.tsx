import type { Metadata } from 'next'
import { KPI, Chart } from '@/lib/components'
import { STATS, CASES } from '@/lib/data'
import { SITE, EDITION, SOURCES } from '@/lib/site'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon reviews, returns and refunds: what the public record shows',
  description:
    'An independent reading of Seadon LLC customer reviews, published return and refund policies, and publicly documented complaints. Every claim links to its primary source.',
  alternates: { canonical: canonical('/') },
  openGraph: {
    title: 'Seadon reviews, returns and refunds: what the public record shows',
    description:
      'Independent, source-linked analysis of 198 Seadon Trustpilot reviews, Seadon’s own published policies and documented fulfilment complaints.',
    url: SITE
  }
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Seadon a legitimate company?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Seadon LLC is an operating outdoor-clothing company with a claimed Trustpilot profile since 2019 and a live store at seadon.co. The public record does not support describing it with words such as scam or fraud. It does show a consistent pattern of complaints about stock accuracy, return exclusions and slow support, alongside a large majority of five-star reviews.'
      }
    },
    {
      '@type': 'Question',
      name: 'What do Seadon’s negative reviews complain about?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The recurring themes in the low-rated reviews reviewed for this report are: products purchasable while out of stock, orders part-cancelled after payment, slow or unanswered support emails, refunds delayed after goods were returned, undisclosed sale-item return exclusions, and fulfilment delays on crowdfunding orders.'
      }
    },
    {
      '@type': 'Question',
      name: 'Can you return sale items to Seadon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Seadon’s published FAQ states that items labelled ‘Sale’ cannot be returned and that all sale items are final, with exchanges only where a fee is agreed. Reviewers report discovering this exclusion after purchase.'
      }
    },
    {
      '@type': 'Question',
      name: 'How long do Seadon refunds take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Seadon publishes approximately 72 hours of processing once a return is in transit, plus a few days for the bank. Some reviewers report waiting weeks or a month after returning goods.'
      }
    }
  ]
}

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Seadon Customer Files',
  url: SITE,
  description:
    'An independent, source-linked record of public customer complaints, published policies and company responses concerning Seadon LLC.',
  publisher: { '@type': 'Organization', name: 'Seadon Customer Files', url: SITE },
  about: { '@type': 'Organization', name: 'Seadon LLC', url: 'https://seadon.co' }
}

export default function Home() {
  const worst = CASES.filter((c) => c.issue === 'inventory').slice(0, 1)
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <h1 style={{ marginBottom: '.3rem' }}>Seadon: what the public customer record actually shows</h1>
      <p style={{ marginTop: 0, opacity: 0.75, fontSize: '.9rem' }}>
        Independent consumer research file · Edition {EDITION} · Not affiliated with Seadon LLC
      </p>

      <p className="scf-lede">
        If you are about to spend money with Seadon, you are probably looking for one thing: what happened
        to other people. This file collects the public answer. It reads all of Seadon’s published store
        policies, samples its Trustpilot reviews, and separates three things that are usually mixed
        together — <strong>what customers say happened</strong>, <strong>what the company publishes</strong>,
        and <strong>what can actually be verified</strong>.
      </p>

      <div className="scf-kpis">
        <KPI value={`${STATS.trustScore} / 5`} label={`Trustpilot TrustScore across ${STATS.reviewCount} reviews`} />
        <KPI value={`${STATS.distribution[0].pct}%`} label="of those ratings are five-star" />
        <KPI value={`${STATS.distribution[4].pct}%`} label="one-star — the most recent reviews skew here" />
        <KPI value={`${STATS.reviewsRead}`} label="individual reviews read and coded for this file" />
      </div>

      <div className="scf-note">
        <strong>Read this first.</strong> A 3.5 average alongside 80% five-star reviews does not fit the picture of a
        business that takes customers&apos; money and does not deliver. It fits a small company whose fulfilment
        and support process fails a minority of customers badly, and in a repeating pattern. The useful question is
        not whether Seadon is a “scam” — the record does not support that word — but which of
        Seadon&apos;s operational failures are predictable, and how a buyer avoids them.
      </div>

      <h2>What the ratings actually look like</h2>
      <Chart data={STATS.distribution} />
      <p className="scf-src">
        Source:{' '}
        <a href={SOURCES.trustpilot.url} rel="nofollow noopener" target="_blank">
          {SOURCES.trustpilot.label}
        </a>
        , read {EDITION}. Trustpilot states it does not fact-check reviews and that this company has not
        invited reviews recently, so the distribution is not a random sample of buyers.
      </p>

      <h2>The five complaints that keep coming back</h2>
      <ol>
        <li>
          <strong>Stock is advertised that does not exist.</strong> Orders are taken and paid for, then
          part-cancelled because an item was out of stock — sometimes while the item stays listed as
          available. This appears in reviews from 2023, 2025 and 2026.
        </li>
        <li>
          <strong>Sale items cannot be returned, and people find out late.</strong> The policy is published;
          the complaint is that it was not visible at the point of purchase.
        </li>
        <li>
          <strong>Support goes quiet.</strong> Repeated follow-ups, weeks-long gaps, and no channel other
          than email.
        </li>
        <li>
          <strong>Refunds lag returns.</strong> Seadon promises processing within ~72 hours of the parcel
          being in transit; reviewers report a month or more after the company had the goods.
        </li>
        <li>
          <strong>Crowdfunding fulfilment slips.</strong> Kickstarter backers report shipped-late and
          unshipped orders, including EU deliveries moved past a promised date.
        </li>
      </ol>

      <h2>One case that shows the pattern</h2>
      {worst.map((c) => (
        <div className="scf-case" key={c.id}>
          <p style={{ margin: 0, fontWeight: 600 }}>
            <span className="scf-score">{c.rating}★</span> {c.headline}
          </p>
          <p style={{ margin: '.45rem 0' }}>
            <q>{c.quote}</q>
          </p>
          <p className="scf-meta">
            {c.id} · {c.date} ·{' '}
            <a href={c.sourceUrl} rel="nofollow noopener" target="_blank">
              {c.sourceLabel}
            </a>
          </p>
        </div>
      ))}

      <h2>What the pattern actually is</h2>
      <p>
        Line up the two halves of Seadon's public footprint and they look like they came from different
        companies. The brand side is well resourced — named technical fabrics, a material story, a 1% for
        the Planet pledge, and a steady run of crowdfunding launches each with full campaign films and
        photography. The operating side is thin — email-only support, no published service metrics, a
        storefront that sells stock it does not have, and refunds that stall after the customer has
        already complied.
      </p>
      <p>
        Read plainly, that is a company whose spending is lopsided towards the visible and marketable, and
        away from the unglamorous systems that decide whether a buyer gets what they paid for. It is also
        the single most useful thing a buyer can know, because it predicts <em>where</em> things go wrong:
        not in the product, which is well reviewed, but in stock, returns, refunds and response time.
        The full analysis is in the <a href="/seadon-problem/research/">company profile</a>.
      </p>

      <h2>The other side of the file</h2>
      <p>
        Most Seadon customers who write publicly say they are satisfied. Positive reviews reviewed for this
        file describe technical fabrics that hold up over months of travel, merino that resists odour, and —
        importantly — support that resolves problems quickly when it engages, including replacements
        described as sent without argument and one account of the founder personally intervening to
        complete a stalled exchange.
      </p>

      <h2>Where to go next</h2>
      <ul>
        <li>
          <a href="/seadon-problem/research/methodology">Methodology</a> — how the reviews were sampled and what this file
          can and cannot prove.
        </li>
        <li>
          <a href="/seadon-problem/research/case-files">Case files</a> — {CASES.length} individual complaints, dated and
          linked to their source review.
        </li>
        <li>
          <a href="/seadon-problem/research/operations">Operations audit</a> — live stock flags, sale pricing and
          campaign totals, straight from Seadon&apos;s own published data.
        </li>
        <li>
          <a href="/seadon-problem/research/policies">Published policy vs reported experience</a> — the comparison table
          that does the real work.
        </li>
        <li>
          <a href="/seadon-problem/research/company-response">Company response and right of reply</a> — what Seadon has said,
          and the standing invitation to answer anything here.
        </li>
      </ul>

      <h2>Common questions</h2>
      <h3>Is Seadon a scam?</h3>
      <p>
        The public record does not support that description. Seadon is a real trading company with a live
        store, a claimed Trustpilot profile since 2019 and a large majority of positive reviews. The
        complaints reviewed for this file concern execution — stock, returns, support — and none of the
        reviewers quoted report paying and receiving nothing with no resolution.
      </p>
      <h3>Should I buy from Seadon?</h3>
      <p>
        That is your call and this file does not give advice. What it does give you: check stock status
        before relying on a delivery date, read the sale-item exclusion before checkout, keep every email,
        and pay with a method that gives you a chargeback route.
      </p>
      <h3>Are these complaints verified?</h3>
      <p>
        No. They are attributed customer accounts published on Trustpilot, quoted and linked. Trustpilot
        does not fact-check. Where a claim can be checked against Seadon’s own published policy, this file
        does that check explicitly instead of asserting it.
      </p>
    </main>
  )
}
