import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon shipping and stock problems: out-of-stock orders and Kickstarter delays',
  description: 'Seadon’s fulfilment complaints: products sold while out of stock, part-cancelled orders, delayed tracking, and crowdfunding deliveries that slipped past promised dates.',
  alternates: { canonical: canonical('/research/fulfilment/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('fulfilment') }} />
}
