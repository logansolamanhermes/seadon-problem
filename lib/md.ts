import { marked } from 'marked'

export const BASE_PATH = '/seadon-problem'

const CALLOUT_CALLOUT = /<Callout type="(\w+)">([\s\S]*?)<\/Callout>/g
const CALLOUT = /<div className="scf-note">\s*([\s\S]*?)\s*<\/div>/g

/** Prefixes root-relative hrefs so they work under the GitHub Pages basePath. */
function fixLinks(html: string): string {
  return html
    .replace(/href="\/(?!\/|seadon-problem)/g, `href="${BASE_PATH}/`)
    .replace(/href="(\/seadon-problem\/[^"#?]*[^\/"#?])"/g, 'href="$1/"')
}

export function md(src: string): string {
  let out = src
  out = out.replace(CALLOUT_CALLOUT, (_m, type, inner) => `<div class="scf-note scf-${type}">${inner}</div>`)
  out = out.replace(CALLOUT, (_m, inner) => `<div class="scf-note">${inner}</div>`)
  const html = marked.parse(out, { async: false, gfm: true }) as string
  return fixLinks(html)
}
