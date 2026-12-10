import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon return and refund policy, checked against reported experience',
  description: 'Seadon’s published 35-day return window, sale-item exclusions, refund timing and one-year warranty — quoted line by line and compared with what customers report.',
  alternates: { canonical: canonical('/research/policies/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('policies') }} />
}
