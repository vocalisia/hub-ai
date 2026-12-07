import targets from './canonical-link-targets.json'

const origin = 'https://ai-due.com'
const destinations: Record<string, string> = targets

/** Follow only the exact, live-verified internal migrations in this inventory. */
export function canonicalHref(href: string): string {
  const absolute = href.startsWith(`${origin}/`)
  if (!absolute && (!href.startsWith('/') || href.startsWith('//'))) return href
  const url = new URL(href, origin)
  const destination = destinations[url.pathname]
  if (!destination) return href
  return `${absolute ? origin : ''}${destination}${url.search}${url.hash}`
}
