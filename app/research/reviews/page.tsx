import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { Chart } from '@/lib/components'
import { STATS } from '@/lib/data'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon reviews analysis: 198 Trustpilot ratings read and coded',
  description: 'What Seadon’s Trustpilot reviews actually say. 40 reviews read and categorised by theme: stock accuracy, returns, refunds, support and fulfilment — with the positive reviews included.',
  alternates: { canonical: canonical('/research/reviews/') }
}

export default function Page() {
  return (
    <main>
      <div dangerouslySetInnerHTML={{ __html: readPage('reviews') }} />
      <Chart data={STATS.distribution} />
      <p className="scf-src">
        Source: <a href="https://www.trustpilot.com/review/seadon.co" rel="nofollow noopener" target="_blank">Trustpilot, Seadon LLC</a>, read 10 December 2026. Trustpilot states it does not fact-check reviews and that this company has not invited reviews recently.
      </p>
    </main>
  )
}
