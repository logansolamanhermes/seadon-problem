import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon company responses, corrections and right of reply',
  description: 'Documented Seadon replies to customer complaints, the corrections process for this publication, and the standing invitation to Seadon LLC to respond to anything published here.',
  alternates: { canonical: canonical('/research/company-response/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('company-response') }} />
}
