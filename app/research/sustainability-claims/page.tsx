import type { Metadata } from 'next'
import { canonical } from '@/lib/site'
import { CLAIMS, OFFSET_MODEL, ABSOLUTE_CLAIMS } from '@/lib/greenwash'

export const metadata: Metadata = {
  title: 'Seadon sustainability claims, checked against the certifiers’ own registries',
  description:
    'Seadon markets itself as Climate Neutral, WRAP-compliant, Bluesign-certified and 1% for the Planet. This page checks each claim against the certifying body’s own public records — one is verified, one has expired, one is not a brand-level scheme.',
  alternates: { canonical: canonical('/research/sustainability-claims/') }
}

const STATUS: Record<string, { label: string; tone: string }> = {
  expired: { label: 'Expired', tone: 'scf-score' },
  present: { label: 'Verified', tone: 'scf-good' },
  'not-found': { label: 'Not found', tone: 'scf-score' },
  'not-brand-level': { label: 'Scheme mismatch', tone: 'scf-score' },
  note: { label: 'Unquantified', tone: 'scf-score' }
}

export default function SustainabilityClaims() {
  return (
    <main>
      <h1>What Seadon promises about the planet, and what the registries say</h1>
      <p className="scf-lede">
        Seadon sells an environmental identity. Its pages say it is an official Climate Neutral company,
        that all its fabrics are made from recycled resources, that it is WRAP-compliant, Bluesign-approved,
        an FSC partner, a 1% for the Planet member and partnered with SeaTrees. Those are strong claims, and
        most of them are checkable — not against opinion, but against the certifying bodies&apos; own public
        records. This page does exactly that, claim by claim.
      </p>

      <div className="scf-note scf-warning">
        <strong>The honest headline before you read further.</strong> This is not a page saying Seadon is a
        fraud. One of its environmental claims is fully verified, one has lapsed, and several are genuinely
        unknowable from outside. What the record does show is a company making sweeping, absolute
        environmental statements — including one its own product range contradicts — and leaving the
        verification to the shopper.
      </div>

      <h2>The claims, one by one</h2>
      <p>
        For each claim: the exact words on Seadon&apos;s page, then what the certifier&apos;s registry says on
        the same date, then what that actually means. Every registry is linked so you can repeat the check.
      </p>

      {CLAIMS.map((c) => {
        const s = STATUS[c.status] ?? { label: c.status, tone: '' }
        return (
          <section key={c.claim} className="scf-case">
            <p style={{ margin: 0, fontWeight: 600 }}>
              <span className={s.tone}>{s.label}</span> · {c.claim}
            </p>
            <p style={{ margin: '.5rem 0' }}>
              <strong>Seadon says:</strong> <q>{c.quote}</q>{' '}
              <span className="scf-src">
                (
                <a href={c.pageUrl} rel="nofollow noopener" target="_blank">
                  {c.page}
                </a>
                )
              </span>
            </p>
            <p style={{ margin: '.5rem 0' }}>
              <strong>The registry says:</strong> {c.finding}{' '}
              <span className="scf-src">
                (
                <a href={c.verifierUrl} rel="nofollow noopener" target="_blank">
                  {c.verifier}
                </a>
                )
              </span>
            </p>
            <p className="scf-meta" style={{ marginBottom: 0 }}>
              <strong>What it means:</strong> {c.caveat}
            </p>
          </section>
        )
      })}

      <h2>Why the certifications are weaker than they look</h2>
      <p>
        This is the part most shoppers never see, and it is not specific to Seadon — it is how the schemes
        work. Understanding it changes what a logo on a hangtag is worth.
      </p>
      <ul>
        <li>
          <strong>&quot;Climate Neutral&quot; never meant emissions fell.</strong> Under the model Seadon
          signed up to, a company measured its footprint, bought credits equal to it, and filed a reduction
          plan. The word &quot;certified&quot; described the completeness of that transaction, not a
          reduction achieved. Nothing in the old standard required emissions to go down — and the
          programme&apos;s own successor says so plainly, having replaced the neutrality framing with a
          climate-transition budget and a minimum spend per tonne.
        </li>
        <li>
          <strong>Offsets are a payment, not a fix.</strong> Buying credits does not change how a garment is
          made, how far it flies, or how long it lasts. The emissions from making and shipping a jacket
          happen whether or not a credit is bought afterwards.
        </li>
        <li>
          <strong>WRAP certifies factories, not brands.</strong> Its own documentation is clear that a
          facility applies, self-assesses, is audited by a monitoring firm, and is then certified against 12
          principles. A brand saying it has &quot;WRAP compliance&quot; is saying something about a supplier
          it does not name — checkable only if you know which factory.
        </li>
        <li>
          <strong>Bluesign approves materials and partners, not whole companies.</strong> A brand can use an
          approved fabric without appearing in the System Partner list itself. That makes a
          &quot;Bluesign approved&quot; line technically defensible and practically unverifiable.
        </li>
        <li>
          <strong>FSC certifies paper, not a promise.</strong> An FSC logo on a tag means that item&apos;s
          paper has chain-of-custody certification. It does not make the bag, the box, the tissue or the
          plastic mailer sustainable.
        </li>
      </ul>

      <h2>The claims that contain absolute words</h2>
      <p>
        The most checkable test of a marketing claim is whether it uses a word that admits no exceptions.
        These four do, and each is quoted from Seadon&apos;s own pages.
      </p>
      <table className="scf-table">
        <thead>
          <tr>
            <th>Seadon&apos;s words</th>
            <th>Where</th>
            <th>Why an absolute is risky</th>
          </tr>
        </thead>
        <tbody>
          {ABSOLUTE_CLAIMS.map((a) => (
            <tr key={a.text}>
              <td>
                <q>{a.text}</q>
              </td>
              <td>
                <a href={a.url} rel="nofollow noopener" target="_blank">
                  product page
                </a>
              </td>
              <td>{a.note}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>
        The &quot;all&quot; claim is the clearest example, and it does not need an outside expert to test.
        Seadon sells merino wool garments — a farmed animal fibre — and describes them as such on the same
        site that says all its fabrics are made from recycled resources. One of those two statements has to
        be loose. This file does not assert which; it points out that they cannot both be exact.
      </p>

      <h2>The structural issue: an offset model sold as a solution</h2>
      <p>
        Seadon&apos;s stated position is that its environmental footprint is limited by using recycled
        resources and by operating as a climate-neutral company. Set that against what the model actually
        does:
      </p>
      <div className="scf-note">
        <p style={{ marginTop: 0 }}>
          <strong>Seadon&apos;s own words:</strong> <q>{OFFSET_MODEL.seadonClaim}</q>
        </p>
        <ul style={{ marginBottom: 0 }}>
          {OFFSET_MODEL.problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
      <p>
        None of that is unique to Seadon, and none of it is illegal. It is the ordinary mechanics of
        sustainability marketing in apparel: a genuine improvement in feedstock, wrapped in an offset
        purchase, presented as though the garment&apos;s impact has been neutralised. The critique is
        structural, not personal — and it applies to most of the category, which is precisely why it is
        worth writing down.
      </p>

      <h2>What is fair to say, and what is not</h2>
      <p>
        It would be unfair to call Seadon&apos;s environmental programme a sham. It is a 1% for the Planet
        member in good standing, it does use recycled and Tencel fibres in real products, and it published a
        climate commitment that a third party once certified. Those are facts, and they are in this page
        above in its favour.
      </p>
      <p>
        What is fair to say, from documents alone: a brand page still calls Seadon an &quot;official Climate
        Neutral company&quot; while the certifier&apos;s own registry lists it as no longer certified; one of
        its central environmental claims is contradicted by its own catalogue; and the schemes it leans on
        certify facilities, materials and transactions rather than the environmental performance a shopper
        would reasonably assume from the language. Whether a shopper reads that as carelessness or as
        ordinary marketing is their call. This page only assembles the documents.
      </p>

      <h2>How to check any of this yourself in two minutes</h2>
      <ul>
        <li>
          Climate claim:{' '}
          <a href="https://www.climateneutral.org/brand/seadon" rel="nofollow noopener" target="_blank">
            the certifier&apos;s brand page
          </a>{' '}
          states certification status in one line.
        </li>
        <li>
          1% claim:{' '}
          <a
            href="https://directories.onepercentfortheplanet.org/profile/seadon"
            rel="nofollow noopener"
            target="_blank"
          >
            the member directory entry
          </a>{' '}
          shows membership level and certification date.
        </li>
        <li>
          Bluesign claim:{' '}
          <a href="https://bluesign.com/system-partners" rel="nofollow noopener" target="_blank">
            the System Partner list
          </a>{' '}
          is searchable by company name.
        </li>
        <li>
          &quot;All recycled&quot; claim: open any merino product on Seadon&apos;s own store and read the
          materials line.
        </li>
      </ul>

      <p className="scf-src">
        Sources: Seadon Materials, Social Impact, Packaging, Ocean Positive, Sustainability and About pages;
        The Change Climate Project brand registry; 1% for the Planet member directory; WRAP certification
        documentation; bluesign System Partner list; SeaTrees brand-partner page. All read 10 December 2026.
        Where a registry could not confirm a claim, this page says only that it could not confirm it.
        Methodology: <a href={canonical('/research/methodology/')}>Methodology</a>.
      </p>
    </main>
  )
}