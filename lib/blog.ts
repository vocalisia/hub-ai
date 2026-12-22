import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import vercelConfig from '../vercel.json'

const BLOG_DIR = path.join(process.cwd(), 'content/blog')

const REDIRECTED_PATHS = new Set(vercelConfig.redirects.map(redirect => redirect.source))

/**
 * Language of the body of the root file content/blog/<file>.mdx (default 'fr').
 * Keep in sync with BLOG_SOURCE_LOCALE_OVERRIDES in app/sitemap.ts.
 */
export const BLOG_SOURCE_LOCALE_OVERRIDES: Record<string, string> = {
  'ia-uk-2025': 'en',
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  dateModified: string
  category: string
  tags: string[]
  geo: {
    city: string
    country: string
    lat: number
    lng: number
    continent: string
  }
  readTime: number
  excerpt: string
  coverImage?: string
  content: string
  /** false when this locale renders the source-language body (no locale file) */
  translated: boolean
  /** language of the root file body: canonical / x-default target for untranslated locales */
  sourceLocale: string
}

export function getAllPosts(locale: string = 'fr'): BlogPost[] {
  const rootFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.mdx') && !f.includes('/'))
  const localeDir = path.join(BLOG_DIR, locale)
  const localeFiles = fs.existsSync(localeDir)
    ? fs.readdirSync(localeDir).filter(f => f.endsWith('.mdx'))
    : []
  const files = Array.from(new Set([...rootFiles, ...localeFiles]))

  return files
    .map(filename => {
      // Check if translated version exists
      const localePath = path.join(BLOG_DIR, locale, filename)
      const frPath = path.join(BLOG_DIR, filename)

      let raw: string
      let isTranslated = false

      if (locale !== 'fr' && fs.existsSync(localePath)) {
        raw = fs.readFileSync(localePath, 'utf8')
        isTranslated = true
      } else {
        raw = fs.readFileSync(frPath, 'utf8')
      }

      const { data, content } = matter(raw)

      // Title: use translated file title, or fallback to frontmatter locale title, or FR
      let title = data.title
      if (!isTranslated) {
        title = locale === 'en' ? (data.titleEN || data.title) :
                locale === 'de' ? (data.titleDE || data.title) :
                locale === 'it' ? (data.titleIT || data.title) :
                data.title
      }

      // Excerpt: use translated file excerpt or fallback
      let excerpt = data.excerpt
      if (!isTranslated && locale !== 'fr') {
        excerpt = data[`excerpt${locale.toUpperCase()}`] || data.excerpt
      }

      return {
        slug: data.slug,
        title,
        date: data.date,
        dateModified: data.dateModified || data.date,
        category: data.category,
        tags: data.tags || [],
        geo: data.geo,
        readTime: data.readTime || 5,
        excerpt,
        coverImage: data.coverImage,
        content,
        // A frontmatter titleXX alone does not translate the body.
        translated: isTranslated || locale === (BLOG_SOURCE_LOCALE_OVERRIDES[data.slug] ?? 'fr'),
        sourceLocale: BLOG_SOURCE_LOCALE_OVERRIDES[data.slug] ?? 'fr',
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostsByGeo(continent?: string): BlogPost[] {
  if (!continent) return []
  return getAllPosts().filter(post => post.geo?.continent === continent)
}

/** Posts of one country that are written in `locale` and not redirected to another URL. */
export function getPostsByCountry(country?: string, locale: string = 'fr'): BlogPost[] {
  if (!country) return []
  return getAllPosts(locale).filter(post =>
    post.translated &&
    post.geo?.country === country &&
    !REDIRECTED_PATHS.has(`/${locale}/blog/${post.slug}`)
  )
}
