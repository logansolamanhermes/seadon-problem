import { readFileSync } from 'node:fs'
import path from 'node:path'
import { md } from '@/lib/md'

/** Renders one authored content page at build time. No client JS, no runtime markdown. */
export function readPage(slug: string): string {
  const file = path.join(process.cwd(), 'content', `${slug}.mdx`)
  const raw = readFileSync(file, 'utf8')
  return md(raw.replace(/^[ \t]*import[^\n]*\n/gm, ''))
}
