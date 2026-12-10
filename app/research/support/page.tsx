import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Seadon customer service: response times, channels and escalation that works',
  description: 'What Seadon customers report about support: email-only contact, weeks-long gaps, repeated follow-ups — and the escalation routes that actually produced resolutions.',
  alternates: { canonical: canonical('/research/support/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('support') }} />
}
