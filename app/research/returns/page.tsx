import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon returns and refunds: why customers complain and what the policy allows',
  description: 'A walkthrough of Seadon’s return and refund process as published, where it breaks down according to customers, and how to keep a claim on track.',
  alternates: { canonical: canonical('/research/returns/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('returns') }} />
}
