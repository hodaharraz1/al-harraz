import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { siteConfig } from '@/lib/site-config'
import { getPayloadClient } from '@/lib/payload'
import { PACKAGES } from '@/data/packages'

const STATIC_PATHS = [
  '',
  '/about',
  '/about/history',
  '/team',
  '/practice-areas',
  '/industries',
  '/insights',
  '/packages',
  '/contact',
  '/consultation',
  '/privacy-policy',
  '/terms',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient()

  const [practiceAreas, industries, lawyers, articles] = await Promise.all([
    payload.find({ collection: 'practice-areas', where: { status: { equals: 'published' } }, limit: 500, depth: 0 }),
    payload.find({ collection: 'industries', where: { status: { equals: 'published' } }, limit: 500, depth: 0 }),
    payload.find({ collection: 'lawyers', where: { status: { equals: 'published' } }, limit: 500, depth: 0 }),
    payload.find({ collection: 'articles', where: { status: { equals: 'published' } }, limit: 1000, depth: 0 }),
  ])

  const dynamicPaths: string[] = [
    ...practiceAreas.docs.map((doc) => `/practice-areas/${doc['slug']}`),
    ...industries.docs.map((doc) => `/industries/${doc['slug']}`),
    ...lawyers.docs.map((doc) => `/team/${doc['slug']}`),
    ...articles.docs.map((doc) => `/insights/${doc['slug']}`),
    // Legal packages are static data, not CMS content — every package page
    // is generated from src/data/packages.ts.
    ...PACKAGES.map((pkg) => `/packages/${pkg.slug}`),
  ]

  const allPaths = [...STATIC_PATHS, ...dynamicPaths]

  // `lastmod` is only emitted where a true date exists: an article's own
  // review/publish date, the same one its page shows and puts in its Article
  // schema. Everything else has none — it used to be `new Date()`, i.e. "all
  // 214 URLs changed just now" on every build, and Google only uses
  // `lastmod` when it is consistently accurate. The CMS `updatedAt` is no
  // substitute: the seed that runs on each deploy re-saves unchanged docs.
  const lastModified = new Map<string, Date>(
    articles.docs.flatMap((doc) => {
      const date = doc['lastReviewedDate'] ?? doc['publishDate']
      return date ? [[`/insights/${doc['slug']}`, new Date(date)] as const] : []
    }),
  )

  return allPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.siteUrl}/${locale}${path}`,
      ...(lastModified.has(path) ? { lastModified: lastModified.get(path) } : {}),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteConfig.siteUrl}/${l}${path}`])),
      },
    })),
  )
}
