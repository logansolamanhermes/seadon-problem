import type { Metadata } from 'next'
import { readPage } from '../_pages'
import { canonical } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corrections and updates to the Seadon Customer Files',
  description: 'The correction log for this publication: what has been changed, when, and on whose request — plus how to submit a correction.',
  alternates: { canonical: canonical('/research/corrections/') }
}

export default function Page() {
  return <main dangerouslySetInnerHTML={{ __html: readPage('corrections') }} />
}
