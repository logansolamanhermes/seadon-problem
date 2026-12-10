import type { Metadata } from 'next'
import { readPage } from './_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon company profile: size, structure, trading history and public record',
  description:
    'What is publicly knowable about Seadon LLC — the company behind seadon.co — including its crowdfunding history, fulfilment model, published policies and review record.',
  alternates: { canonical: canonical('/research/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('profile') }} />
}
