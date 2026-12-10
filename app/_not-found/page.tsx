import Link from 'next/link'

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>
        This file has no page at that address. Start with the <Link href="/">main report</Link>, or go
        to the <Link href="/research/case-files">case files</Link>.
      </p>
    </main>
  )
}
