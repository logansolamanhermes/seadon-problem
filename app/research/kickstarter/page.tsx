import type { Metadata } from 'next'
import { canonical } from '@/lib/site'
import {
  GALE_V2,
  CREATOR_ADMISSION,
  BACKER_POSTS,
  POSITIVE_POSTS,
  TEE_DURABILITY,
  KS_TERMS
} from '@/lib/crowdfunding'

export const metadata: Metadata = {
  title: 'Seadon Kickstarter: the Gale V2 backers still waiting, in their own words',
  description:
    'The Gale V2 jacket campaign promised delivery before Christmas or a full refund. Months later, backers numbered in the comments thread were still waiting — and the creator has acknowledged that the campaign missed the mark.',
  alternates: { canonical: canonical('/research/kickstarter/') }
}

const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export default function Kickstarter() {
  return (
    <main>
      <h1>The Gale V2 campaign: what backers were promised, and what they got</h1>
      <p className="scf-lede">
        Seadon launched its products on Kickstarter and describes that as its favourite way to work. On the
        Gale V2 jacket campaign — {GALE_V2.backers} backers, {money(GALE_V2.pledged)} pledged — the promise
        was unusually specific: delivery before Christmas, or a full refund. This page collects what the
        backers themselves have posted on the public campaign thread, and what the creator has said in
        response.
      </p>

      <div className="scf-note scf-warning">
        <strong>What this page is.</strong> Every quoted sentence below is a public comment on Kickstarter,
        reproduced verbatim with the poster&apos;s public name and the thread link. These are backing
        customers describing their own orders. They are attributed testimony, not adjudicated findings, and
        this page draws no conclusion about any individual&apos;s honesty. Where a backer is satisfied, that
        is quoted too.
      </div>

      <h2>The campaign, in its own numbers</h2>
      <div className="scf-kpis">
        <div className="scf-kpi"><b>{GALE_V2.backers}</b><span>Backers</span></div>
        <div className="scf-kpi"><b>{money(GALE_V2.pledged)}</b><span>Pledged</span></div>
        <div className="scf-kpi"><b>{GALE_V2.comments}</b><span>Comments on the public thread</span></div>
        <div className="scf-kpi"><b>{GALE_V2.updates}</b><span>Campaign updates</span></div>
      </div>

      <h2>The promise that makes this campaign different</h2>
      <p>
        Most crowdfunding campaigns hedge. This one did not. The campaign FAQ answered &quot;When will I
        receive my Gale V2 Jacket?&quot; with:
      </p>
      <blockquote>
        <p>
          <q>{GALE_V2.faqPromise}</q>
        </p>
      </blockquote>
      <p className="scf-src">
        Source:{' '}
        <a href={`${GALE_V2.url}/faqs`} rel="nofollow noopener" target="_blank">
          campaign FAQ
        </a>
        , read 10 December 2026.
      </p>
      <p>
        That is a specific, self-imposed obligation: a delivery date, and a refund if it slipped. The
        &quot;Risks and challenges&quot; section of the same campaign reinforced it, stating that Seadon had
        &quot;successfully delivered on all of our previous campaigns&quot; and had &quot;a robust process in
        place for managing production, logistics, and customer service&quot;.
      </p>

      <h2>What the creator now says</h2>
      <p>
        The campaign&apos;s most recent public update — posted {CREATOR_ADMISSION.date}, months after
        fulfilment was due — contains this line, signed by the founder:
      </p>
      <blockquote>
        <p>
          <q>{CREATOR_ADMISSION.quote}</q>
        </p>
        <p className="scf-src">
          — {CREATOR_ADMISSION.signer}, {CREATOR_ADMISSION.update},{' '}
          <a href={CREATOR_ADMISSION.url} rel="nofollow noopener" target="_blank">
            read the update
          </a>
        </p>
      </blockquote>
      <p>
        That sentence does a lot of work. It confirms, in the creator&apos;s own words and on the campaign
        page, that the campaign did not fully deliver. It does not quantify how many backers were affected,
        and Seadon has published no figure for that.
      </p>
      <p>
        The same update then announces the next campaign: <q>{CREATOR_ADMISSION.nextCampaign}</q>
      </p>
      <div className="scf-note">
        <strong>This is the pattern the rest of this file argues, in one update.</strong> Acknowledging that
        the last campaign missed the mark, and launching the next paid campaign in the same post. Whatever
        one thinks of that as strategy, it is the clearest documented instance of the operating layer
        lagging the launch machine.
      </div>

      <h2>What backers were posting, by date</h2>
      <p>
        The thread is long — {GALE_V2.comments} comments — and it mixes praise with complaints. Below are
        the undelivered and unanswered posts, quoted verbatim, in the order they appear. Several identify
        themselves by backer number, which is checkable against the campaign&apos;s own count of{' '}
        {GALE_V2.backers}.
      </p>

      {BACKER_POSTS.map((p, i) => (
        <div className="scf-case" key={`${p.name}-${i}`}>
          <p style={{ margin: 0, fontWeight: 600 }}>
            {p.name} <span className="scf-meta">· {p.when}</span>
          </p>
          <p style={{ margin: '.35rem 0' }}>
            <q>{p.text}</q>
          </p>
        </div>
      ))}

      <p className="scf-src">
        All of the above:{' '}
        <a href={GALE_V2.commentsUrl} rel="nofollow noopener" target="_blank">
          Gale V2 public comments thread
        </a>
        , read 10 December 2026. Comment permalinks are on that page.
      </p>

      <h2>The same thread, from backers who were satisfied</h2>
      <p>
        Included because a thread quoted selectively is not evidence. These are public comments from the
        same page:
      </p>
      {POSITIVE_POSTS.map((p, i) => (
        <div className="scf-case" key={`pos-${i}`}>
          <p style={{ margin: 0, fontWeight: 600 }}>
            {p.name} <span className="scf-meta">· {p.when}</span>
          </p>
          <p style={{ margin: '.35rem 0' }}>
            <q>{p.text}</q>
          </p>
        </div>
      ))}
      <p>
        The picture that emerges is not &quot;nobody got a jacket&quot;. It is that delivery was uneven: most
        backers received theirs and many are enthusiastic, while a minority did not, and for those the
        refund promise in the FAQ did not resolve itself automatically.
      </p>

      <h2>The structural problem with the promise</h2>
      <p>
        Kickstarter&apos;s own accountability page is explicit about who owes what:
      </p>
      <ul>
        <li>
          <q>{KS_TERMS.creatorResponsible}</q> —{' '}
          <a href={KS_TERMS.url} rel="nofollow noopener" target="_blank">
            Kickstarter, Accountability
          </a>
        </li>
        <li>
          <q>{KS_TERMS.noScreening}</q>
        </li>
      </ul>
      <p>
        So a backer holding Seadon to &quot;Guaranteed Delivery Before Christmas — or You&apos;ll Get a Full
        Refund&quot; has no platform-side remedy. The obligation sits entirely with the creator, and the only
        enforcement route is the creator&apos;s goodwill, a card chargeback (which Kickstarter pledges often
        sit outside of by the time fulfilment is due), or a small-claims process across borders. That is the
        asymmetry a delivery guarantee is meant to answer — and it is why a missed one matters more than an
        ordinary late parcel.
      </p>

      <h2>A note on durability, from an earlier campaign</h2>
      <p>
        The Gale V2 thread also contains a defect report (stitching at the hood seam). That is one comment,
        and one comment proves nothing about a product. But Seadon&apos;s earliest campaign thread —{' '}
        <a href={TEE_DURABILITY.url} rel="nofollow noopener" target="_blank">
          {TEE_DURABILITY.campaign}
        </a>{' '}
        — carries a cluster of similar reports about the same fabric family:
      </p>
      <ul>
        {TEE_DURABILITY.quotes.map((q) => (
          <li key={q.name}>
            <q>{q.text}</q> <span className="scf-meta">— {q.name}, {q.when}</span>
          </li>
        ))}
      </ul>
      <p>
        Those comments are seven years old and concern a different product. They are not evidence about the
        Gale V2. They are here because they show the durability question is not new to this brand&apos;s
        backers, and because a reader weighing a technical-fabric purchase deserves to see it.
      </p>

      <h2>What is not claimed here</h2>
      <ul>
        <li>
          This page does not state how many Gale V2 backers are still owed a jacket. Seadon has published no
          such figure, and inventing one from a comment thread would be guesswork dressed as data.
        </li>
        <li>
          It does not characterise the campaign as fraudulent. Some backers use that word in their own
          comments; the word appears here only as part of a quotation attributed to them.
        </li>
        <li>
          It does not dispute that most rewards shipped. The creator says so, satisfied backers confirm
          receiving theirs, and this page quotes both.
        </li>
      </ul>

      <p className="scf-src">
        Sources: Gale V2 campaign page, FAQ, updates #14 and comments thread; Kickstarter accountability
        page; The Regenerative Tee 2.0 comments thread. All read 10 December 2026. Methodology:{' '}
        <a href={canonical('/research/methodology/')}>Methodology</a>. Company reply:{' '}
        <a href={canonical('/research/company-response/')}>right of reply</a>.
      </p>
    </main>
  )
}