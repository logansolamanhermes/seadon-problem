import type { Metadata } from 'next'
import { CaseCard } from '@/lib/components'
import { CASES, RESOLVED } from '@/lib/data'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon case files: dated, sourced customer complaints and resolved cases',
  description:
    'Individual Seadon customer cases reproduced from public reviews — dated, categorised, each linked to the original review so any reader can check the wording.',
  alternates: { canonical: canonical('/research/case-files/') }
}

const LABELS: Record<string, string> = {
  inventory: 'Stock accuracy',
  returns: 'Returns and refunds',
  shipping: 'Shipping and fulfilment',
  support: 'Customer support',
  warranty: 'Warranty',
  commercial: 'Commercial conduct'
}

export default function CaseFiles() {
  const issues = Object.keys(LABELS)
  return (
    <main>
      <h1>Case files</h1>
      <p className="scf-lede">
        {CASES.length} unresolved-pattern cases and {RESOLVED.length} resolved cases, all reproduced
        from public reviews. Each card carries the date, the rating given, the quoted text and a
        permalink. Where a quoted reviewer also describes something checkable — a campaign update
        number, a policy page, a tracking failure — the card says so.
      </p>
      <div className="scf-note">
        <strong>How to read these.</strong> A case file is not a finding. It is an attributed public
        account, recorded accurately and linked. The value is in the pattern across dates, not in any
        single card. The resolved cases are here because a record that only keeps the bad outcomes is
        not a record.
      </div>

      <h2>Cases by complaint type</h2>
      {issues.map((issue) => {
        const list = CASES.filter((c) => c.issue === issue)
        if (!list.length) return null
        return (
          <section key={issue}>
            <h3>{LABELS[issue]}</h3>
            {list.map((c) => (
              <CaseCard key={c.id} {...c} />
            ))}
          </section>
        )
      })}

      <h2>Cases that were resolved</h2>
      <p>
        Included deliberately. These show what the company does when the escalation reaches the right
        person, and they are the strongest argument against reading this file as a one-sided account.
      </p>
      {RESOLVED.map((c) => (
        <CaseCard key={c.id} {...c} />
      ))}

      <h2>What is not here</h2>
      <ul>
        <li>
          No review is quoted that the author could not read in full on the public Trustpilot profile —
          no snippets from aggregator sites, no paraphrases presented as quotes.
        </li>
        <li>
          No case is included on the basis of an anonymous forum post without a dated, attributable
          public source.
        </li>
        <li>
          No allegation of fraud, dishonesty or criminal conduct appears in this file, because the
          reviews read do not establish one. Accusatory language used by reviewers is not repeated as
          this publication&apos;s own claim.
        </li>
      </ul>
    </main>
  )
}
