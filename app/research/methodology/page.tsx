import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Methodology: how this Seadon review analysis was built and what it cannot prove',
  description: 'Sampling, sourcing and verification standards for the Seadon Customer Files: which reviews were read, how themes were coded, and the limits of the evidence.',
  alternates: { canonical: canonical('/research/methodology/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('methodology') }} />
}
