import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Seadon reviews, returns and refunds: the public customer record',
    template: '%s | Seadon Customer Files'
  },
  description:
    'An evidence-based reading of Seadon LLC customer reviews, published return and refund policies and publicly documented complaints. Every claim links to its primary source.',
  openGraph: { type: 'website', siteName: 'Seadon Customer Files', url: `${SITE}/` },
  robots: { index: true, follow: true }
}

const NAV = [
  { href: '/research', label: 'Company profile' },
  { href: '/research/reviews', label: 'Review analysis' },
  { href: '/research/returns', label: 'Returns & refunds' },
  { href: '/research/fulfilment', label: 'Shipping & stock' },
  { href: '/research/support', label: 'Customer service' },
  { href: '/research/policies', label: 'Policy vs practice' },
  { href: '/research/operations', label: 'Operations audit' },
  { href: '/research/unit-economics', label: 'Unit economics' },
  { href: '/research/sustainability-claims', label: 'Green claims' },
  { href: '/research/kickstarter', label: 'Kickstarter backers' },
  { href: '/research/case-files', label: 'Case files' },
  { href: '/research/company-response', label: 'Company response' },
  { href: '/research/methodology', label: 'Methodology' },
  { href: '/research/corrections', label: 'Corrections' }
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <header className="scf-header">
          <div className="scf-header-inner">
            <Link href="/" className="scf-brand">
              Seadon Customer Files
            </Link>
            <span className="scf-tag">independent · source-linked · non-commercial</span>
          </div>
          <nav className="scf-nav" aria-label="Sections">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <div className="scf-main">{children}</div>
        <footer className="scf-footer">
          <p>
            <strong>Seadon Customer Files</strong> is an independent, non-commercial research
            publication. It reports what is already public and links to the primary source for every
            claim. It is not affiliated with Seadon LLC, and nothing here is legal advice.
          </p>
          <p>
            <Link href="/research/methodology">Methodology</Link> ·{' '}
            <Link href="/research/corrections">Corrections & right of reply</Link> ·{' '}
            <Link href="/research/company-response">Company response</Link>
          </p>
        </footer>
      </body>
    </html>
  )
}
